import mongoose, { Schema, Document, Model } from 'mongoose';
import crypto from 'crypto';

export enum AdminRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  MANAGER = 'manager',
  VIEWER = 'viewer',
}

export interface AdminPermissions {
  // Product management
  products: {
    create: boolean;
    read: boolean;
    update: boolean;
    delete: boolean;
  };
  // Order management
  orders: {
    read: boolean;
    update: boolean;
    cancel: boolean;
  };
  // Banner management
  banners: {
    create: boolean;
    read: boolean;
    update: boolean;
    delete: boolean;
  };
  // Analytics
  analytics: {
    read: boolean;
  };
  // Settings
  settings: {
    read: boolean;
    update: boolean;
  };
  // User management (only for super admin)
  users: {
    create: boolean;
    read: boolean;
    update: boolean;
    delete: boolean;
  };
}

export interface IAdmin extends Document {
  username: string;
  email: string;
  password_hash: string;
  role: AdminRole;
  permissions: AdminPermissions;
  is_active: boolean;
  last_login?: Date;
  created_by?: mongoose.Types.ObjectId; // Reference to admin who created this account
  created_at: Date;
  updated_at: Date;
}

// Default permissions for each role
const DEFAULT_PERMISSIONS: Record<AdminRole, AdminPermissions> = {
  [AdminRole.SUPER_ADMIN]: {
    products: { create: true, read: true, update: true, delete: true },
    orders: { read: true, update: true, cancel: true },
    banners: { create: true, read: true, update: true, delete: true },
    analytics: { read: true },
    settings: { read: true, update: true },
    users: { create: true, read: true, update: true, delete: true },
  },
  [AdminRole.ADMIN]: {
    products: { create: true, read: true, update: true, delete: true },
    orders: { read: true, update: true, cancel: true },
    banners: { create: true, read: true, update: true, delete: true },
    analytics: { read: true },
    settings: { read: true, update: false },
    users: { create: false, read: false, update: false, delete: false },
  },
  [AdminRole.MANAGER]: {
    products: { create: true, read: true, update: true, delete: false },
    orders: { read: true, update: true, cancel: false },
    banners: { create: true, read: true, update: true, delete: false },
    analytics: { read: true },
    settings: { read: true, update: false },
    users: { create: false, read: false, update: false, delete: false },
  },
  [AdminRole.VIEWER]: {
    products: { create: false, read: true, update: false, delete: false },
    orders: { read: true, update: false, cancel: false },
    banners: { create: false, read: true, update: false, delete: false },
    analytics: { read: true },
    settings: { read: true, update: false },
    users: { create: false, read: false, update: false, delete: false },
  },
};

const AdminSchema = new Schema<IAdmin>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 30,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    password_hash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
      enum: Object.values(AdminRole),
      default: AdminRole.VIEWER,
    },
    permissions: {
      type: Schema.Types.Mixed,
      required: true,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
    last_login: {
      type: Date,
    },
    created_by: {
      type: Schema.Types.ObjectId,
      ref: 'Admin',
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  }
);

// Compound index for efficient queries
// Note: username and email already have unique indexes from field definitions (unique: true)
AdminSchema.index({ role: 1, is_active: 1 });

// Static method to hash password
AdminSchema.statics.hashPassword = function (password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
};

// Instance method to verify password
AdminSchema.methods.verifyPassword = function (password: string): boolean {
  const hash = crypto.createHash('sha256').update(password).digest('hex');
  return hash === this.password_hash;
};

// Pre-save hook to set default permissions based on role
AdminSchema.pre('save', function (next) {
  if (this.isNew && !this.permissions) {
    this.permissions = DEFAULT_PERMISSIONS[this.role];
  }
  next();
});

const Admin: Model<IAdmin> =
  mongoose.models.Admin || mongoose.model<IAdmin>('Admin', AdminSchema);

export default Admin;

