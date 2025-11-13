import { cookies } from 'next/headers';
import connectDB from '@/lib/db';
import Admin, { AdminRole, AdminPermissions } from '@/lib/models/Admin';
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
 * Get current admin session
 */
export async function getAdminSession(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('admin_session');
    return sessionToken?.value || null;
  } catch (error) {
    return null;
  }
}

/**
 * Get admin from session
 */
export async function getAdminFromSession(): Promise<AdminLean | null> {
  try {
    await connectDB();
    const sessionToken = await getAdminSession();

    if (!sessionToken) {
      return null;
    }

    // In a real app, you'd validate the token against a session store
    // For now, we'll use a simple approach: decode token to get admin ID
    // This is a simplified version - in production, use JWT or session store
    
    // For now, we'll need to store admin_id in the session
    // Let's check if we can get it from a separate cookie
    const cookieStore = await cookies();
    const adminId = cookieStore.get('admin_id')?.value;

    if (!adminId || !mongoose.Types.ObjectId.isValid(adminId)) {
      return null;
    }

    const admin = await Admin.findById(adminId).lean().exec();

    if (!admin || !admin.is_active) {
      return null;
    }

    return {
      ...admin,
      _id: admin._id.toString(),
    } as AdminLean;
  } catch (error) {
    console.error('Error getting admin from session:', error);
    return null;
  }
}

/**
 * Check if admin is authenticated
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  const admin = await getAdminFromSession();
  return admin !== null;
}

/**
 * Check if admin has specific permission
 */
export async function hasPermission(
  resource: keyof AdminPermissions,
  action: string
): Promise<boolean> {
  const admin = await getAdminFromSession();
  
  if (!admin) {
    return false;
  }

  // Super admin has all permissions
  if (admin.role === AdminRole.SUPER_ADMIN) {
    return true;
  }

  const resourcePermissions = admin.permissions[resource];
  if (!resourcePermissions) {
    return false;
  }

  return (resourcePermissions as any)[action] === true;
}

/**
 * Check if admin is super admin
 */
export async function isSuperAdmin(): Promise<boolean> {
  const admin = await getAdminFromSession();
  return admin?.role === AdminRole.SUPER_ADMIN;
}
