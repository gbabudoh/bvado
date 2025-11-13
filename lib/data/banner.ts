import connectDB from '@/lib/db';
import Banner, { IBanner } from '@/lib/models/Banner';
import { Region } from '@/config/constants';
import mongoose from 'mongoose';

export type BannerLean = Omit<IBanner, keyof mongoose.Document> & {
  _id: string; // Always a string for client components
  created_at?: Date;
  updated_at?: Date;
};

/**
 * Get active banners for a region
 * Filters by active status and date range if specified
 */
export async function getActiveBanners(region: Region): Promise<BannerLean[]> {
  await connectDB();

  const now = new Date();

  const banners = await Banner.find({
    region,
    is_active: true,
    $and: [
      {
        $or: [
          { start_date: { $exists: false } },
          { start_date: { $lte: now } },
        ],
      },
      {
        $or: [
          { end_date: { $exists: false } },
          { end_date: { $gte: now } },
        ],
      },
    ],
  })
    .sort({ display_order: 1, created_at: -1 })
    .lean()
    .exec();

  // Convert _id to string for client components
  return banners.map((banner) => ({
    ...banner,
    _id: banner._id.toString(),
  })) as unknown as BannerLean[];
}

/**
 * Get all banners for a region (admin use)
 */
export async function getAllBanners(region: Region): Promise<BannerLean[]> {
  await connectDB();

  const banners = await Banner.find({ region })
    .sort({ display_order: 1, created_at: -1 })
    .lean()
    .exec();

  // Convert _id to string for client components
  return banners.map((banner) => ({
    ...banner,
    _id: banner._id.toString(),
  })) as unknown as BannerLean[];
}

/**
 * Get a single banner by ID
 */
export async function getBannerById(id: string): Promise<BannerLean | null> {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const banner = await Banner.findById(id).lean().exec();
  if (!banner) return null;
  
  // Convert _id to string for client components
  return {
    ...banner,
    _id: banner._id.toString(),
  } as unknown as BannerLean;
}

/**
 * Create a new banner
 */
export async function createBanner(data: {
  title: string;
  subtitle?: string;
  description?: string;
  image_url: string;
  link_url?: string;
  link_text?: string;
  region: Region;
  is_active?: boolean;
  display_order?: number;
  start_date?: Date;
  end_date?: Date;
}): Promise<BannerLean> {
  await connectDB();

  const banner = await Banner.create(data);
  const bannerObj = banner.toObject();
  
  // Convert _id to string for client components
  return {
    ...bannerObj,
    _id: bannerObj._id.toString(),
  } as unknown as BannerLean;
}

/**
 * Update a banner
 */
export async function updateBanner(
  id: string,
  data: Partial<{
    title: string;
    subtitle: string;
    description: string;
    image_url: string;
    link_url: string;
    link_text: string;
    region: Region;
    is_active: boolean;
    display_order: number;
    start_date: Date;
    end_date: Date;
  }>
): Promise<BannerLean | null> {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const banner = await Banner.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  })
    .lean()
    .exec();

  if (!banner) return null;
  
  // Convert _id to string for client components
  return {
    ...banner,
    _id: banner._id.toString(),
  } as unknown as BannerLean;
}

/**
 * Delete a banner
 */
export async function deleteBanner(id: string): Promise<boolean> {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return false;
  }

  const result = await Banner.findByIdAndDelete(id);
  return !!result;
}

