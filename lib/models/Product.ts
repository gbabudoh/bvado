import mongoose, { Schema, Document, Model } from 'mongoose';
import { Region } from '@/config/constants';

export interface IRegionalData {
  region_code: Region;
  currency: 'USD' | 'EUR' | 'GBP' | 'CAD';
  price: number;
  shipping_profile_id?: string;
  stock_level: number;
  is_active: boolean;
}

export interface IProduct extends Document {
  supplier_sku: string;
  name: string;
  description: string;
  images: string[]; // MinIO object paths (e.g., "products/image.jpg")
  regional_data: IRegionalData[];
  category?: string;
  tags?: string[];
  created_at: Date;
  updated_at: Date;
}

// Type for lean products (plain objects from .lean() queries)
export type ProductLean = Omit<IProduct, keyof Document> & {
  _id: string | mongoose.Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
};

const RegionalDataSchema = new Schema<IRegionalData>(
  {
    region_code: {
      type: String,
      required: true,
      enum: ['us', 'eu'],
    },
    currency: {
      type: String,
      required: true,
      enum: ['USD', 'EUR', 'GBP', 'CAD'],
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    shipping_profile_id: String,
    stock_level: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

const ProductSchema = new Schema<IProduct>(
  {
    supplier_sku: {
      type: String,
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    images: [String],
    regional_data: {
      type: [RegionalDataSchema],
      required: true,
    },
    category: String,
    tags: [String],
    created_at: {
      type: Date,
      default: Date.now,
    },
    updated_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient regional queries
ProductSchema.index({ 'regional_data.region_code': 1 });
ProductSchema.index({ 'regional_data.is_active': 1 });

// Text search index for product name and description
ProductSchema.index({ name: 'text', description: 'text' });

const Product: Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;

