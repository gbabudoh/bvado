#!/usr/bin/env node

/**
 * Seed script to create initial super admin
 * Usage: node scripts/seed-admin.js
 */

require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true, lowercase: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  password_hash: { type: String, required: true },
  role: { type: String, required: true, enum: ['super_admin', 'admin', 'manager', 'viewer'] },
  permissions: { type: mongoose.Schema.Types.Mixed, required: true },
  is_active: { type: Boolean, default: true },
  last_login: { type: Date },
  created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
});

// Static method to hash password
AdminSchema.statics.hashPassword = function (password) {
  const crypto = require('crypto');
  return crypto.createHash('sha256').update(password).digest('hex');
};

const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bvado';

const DEFAULT_PERMISSIONS = {
  super_admin: {
    products: { create: true, read: true, update: true, delete: true },
    orders: { read: true, update: true, cancel: true },
    banners: { create: true, read: true, update: true, delete: true },
    analytics: { read: true },
    settings: { read: true, update: true },
    users: { create: true, read: true, update: true, delete: true },
  },
};

async function seedAdmin() {
  try {
    console.log('🌱 Seeding admin user...\n');

    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const username = process.env.ADMIN_USERNAME || 'admin';
    const email = process.env.ADMIN_EMAIL || 'admin@bvado.com';
    const password = process.env.ADMIN_PASSWORD || 'admin123';

    // Check if admin already exists
    const existing = await Admin.findOne({ username: username.toLowerCase() });

    if (existing) {
      console.log(`⚠️  Admin with username "${username}" already exists`);
      console.log('   To create a new admin, use a different username or delete the existing one.\n');
      await mongoose.disconnect();
      process.exit(0);
    }

    // Create super admin
    const passwordHash = Admin.hashPassword(password);
    const admin = await Admin.create({
      username: username.toLowerCase(),
      email: email.toLowerCase(),
      password_hash: passwordHash,
      role: 'super_admin',
      permissions: DEFAULT_PERMISSIONS.super_admin,
      is_active: true,
    });

    console.log('✅ Super admin created successfully!\n');
    console.log('📋 Login Credentials:');
    console.log(`   Username: ${username}`);
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password}`);
    console.log(`   Role: super_admin\n`);
    console.log('⚠️  IMPORTANT: Change the default password in production!\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedAdmin();

