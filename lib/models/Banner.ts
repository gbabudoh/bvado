import mongoose, { Schema, Document, Model } from 'mongoose';
import { Region } from '@/config/constants';

export interface IBanner extends Document {
  title: string;
  subtitle?: string;
  description?: string;
  image_url: string; // MinIO object path
  link_url?: string; // Optional link when banner is clicked
  link_text?: string; // Text for the link button
  region: Region; // 'us' or 'eu'
  is_active: boolean;
  display_order: number; // Order in which banners appear
  start_date?: Date; // Optional start date for scheduled banners
  end_date?: Date; // Optional end date for scheduled banners
  created_at: Date;
  updated_at: Date;
}

const BannerSchema = new Schema<IBanner>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    subtitle: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    image_url: {
      type: String,
      required: true,
    },
    link_url: {
      type: String,
      trim: true,
    },
    link_text: {
      type: String,
      trim: true,
      default: 'Learn More',
    },
    region: {
      type: String,
      required: true,
      enum: ['us', 'eu'],
    },
    is_active: {
      type: Boolean,
      default: true,
    },
    display_order: {
      type: Number,
      default: 0,
    },
    start_date: {
      type: Date,
    },
    end_date: {
      type: Date,
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  }
);

// Index for efficient queries
BannerSchema.index({ region: 1, is_active: 1, display_order: 1 });

const Banner: Model<IBanner> =
  mongoose.models.Banner || mongoose.model<IBanner>('Banner', BannerSchema);

export default Banner;

