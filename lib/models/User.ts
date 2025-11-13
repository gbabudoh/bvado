import mongoose, { Schema, Document, Model } from 'mongoose';
import { Region } from '@/config/constants';

export interface IUser extends Document {
  email: string;
  password_hash?: string;
  primary_region: Region;
  created_at: Date;
  auth_provider: 'email' | 'google' | 'github';
  regional_compliance: {
    gdpr_consent?: boolean;
    gdpr_consent_date?: Date;
    ccpa_opt_out?: boolean;
    ccpa_opt_out_date?: Date;
  };
  shipping_addresses: Array<{
    label: string;
    full_name: string;
    address_line1: string;
    address_line2?: string;
    city: string;
    state?: string;
    postal_code: string;
    country: string;
    phone?: string;
    is_default: boolean;
  }>;
  marketing_prefs: {
    newsletter: boolean;
    promotional_emails: boolean;
  };
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    password_hash: {
      type: String,
      required: false, // Not required for OAuth providers
    },
    primary_region: {
      type: String,
      required: true,
      enum: ['us', 'eu'],
      index: true,
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
    auth_provider: {
      type: String,
      enum: ['email', 'google', 'github'],
      default: 'email',
    },
    regional_compliance: {
      gdpr_consent: Boolean,
      gdpr_consent_date: Date,
      ccpa_opt_out: Boolean,
      ccpa_opt_out_date: Date,
    },
    shipping_addresses: [
      {
        label: String,
        full_name: String,
        address_line1: String,
        address_line2: String,
        city: String,
        state: String,
        postal_code: String,
        country: String,
        phone: String,
        is_default: Boolean,
      },
    ],
    marketing_prefs: {
      newsletter: { type: Boolean, default: false },
      promotional_emails: { type: Boolean, default: false },
    },
  },
  {
    timestamps: true,
  }
);

// Text search index for email
UserSchema.index({ email: 'text' });

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;

