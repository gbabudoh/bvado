import connectDB from '@/lib/db';
import Admin, { AdminRole, AdminPermissions, IAdmin } from '@/lib/models/Admin';
import mongoose from 'mongoose';

export type AdminLean = {
  _id: string;
  username: string;
  email: string;
  role: AdminRole;
  permissions: AdminPermissions;
  is_active: boolean;
  last_login?: Date;
  created_at?: Date;
  updated_at?: Date;
};

/**
 * Get all admins (for super admin use)
 */
export async function getAllAdmins(): Promise<AdminLean[]> {
  await connectDB();

  const admins = await Admin.find()
    .select('-password_hash')
    .sort({ created_at: -1 })
    .lean()
    .exec();

  return admins.map((admin) => ({
    ...admin,
    _id: admin._id.toString(),
  })) as AdminLean[];
}

/**
 * Get admin by username
 */
export async function getAdminByUsername(username: string): Promise<AdminLean | null> {
  await connectDB();

  const admin = await Admin.findOne({ username: username.toLowerCase() }).lean().exec();

  if (!admin) {
    return null;
  }

  return {
    ...admin,
    _id: admin._id.toString(),
  } as AdminLean;
}

/**
 * Get admin by ID
 */
export async function getAdminById(id: string): Promise<AdminLean | null> {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const admin = await Admin.findById(id).select('-password_hash').lean().exec();

  if (!admin) {
    return null;
  }

  return {
    ...admin,
    _id: admin._id.toString(),
  } as AdminLean;
}

/**
 * Create a new admin
 */
export async function createAdmin(data: {
  username: string;
  email: string;
  password: string;
  role: AdminRole;
  permissions?: AdminPermissions;
  created_by?: string;
}): Promise<AdminLean> {
  await connectDB();

  const passwordHash = Admin.hashPassword(data.password);

  const adminData: any = {
    username: data.username.toLowerCase(),
    email: data.email.toLowerCase(),
    password_hash: passwordHash,
    role: data.role,
    permissions: data.permissions,
  };

  if (data.created_by && mongoose.Types.ObjectId.isValid(data.created_by)) {
    adminData.created_by = new mongoose.Types.ObjectId(data.created_by);
  }

  const admin = await Admin.create(adminData);
  const adminObj = admin.toObject();

  return {
    ...adminObj,
    _id: adminObj._id.toString(),
    password_hash: undefined,
  } as AdminLean;
}

/**
 * Update admin
 */
export async function updateAdmin(
  id: string,
  data: Partial<{
    username: string;
    email: string;
    password: string;
    role: AdminRole;
    permissions: AdminPermissions;
    is_active: boolean;
  }>
): Promise<AdminLean | null> {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const updateData: any = { ...data };

  if (data.password) {
    updateData.password_hash = Admin.hashPassword(data.password);
    delete updateData.password;
  }

  if (data.username) {
    updateData.username = data.username.toLowerCase();
  }

  if (data.email) {
    updateData.email = data.email.toLowerCase();
  }

  const admin = await Admin.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  })
    .select('-password_hash')
    .lean()
    .exec();

  if (!admin) {
    return null;
  }

  return {
    ...admin,
    _id: admin._id.toString(),
  } as AdminLean;
}

/**
 * Delete admin
 */
export async function deleteAdmin(id: string): Promise<boolean> {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return false;
  }

  const result = await Admin.findByIdAndDelete(id);
  return !!result;
}

/**
 * Update last login
 */
export async function updateLastLogin(id: string): Promise<void> {
  await connectDB();

  if (mongoose.Types.ObjectId.isValid(id)) {
    await Admin.findByIdAndUpdate(id, { last_login: new Date() });
  }
}

/**
 * Verify admin credentials
 */
export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<AdminLean | null> {
  await connectDB();

  const admin = await Admin.findOne({ username: username.toLowerCase() }).exec();

  if (!admin || !admin.is_active) {
    return null;
  }

  if (!admin.verifyPassword(password)) {
    return null;
  }

  // Update last login
  await updateLastLogin(admin._id.toString());

  const adminObj = admin.toObject();

  return {
    ...adminObj,
    _id: adminObj._id.toString(),
    password_hash: undefined,
  } as AdminLean;
}

