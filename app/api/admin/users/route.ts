import { NextRequest, NextResponse } from 'next/server';
import { getAllAdmins, createAdmin } from '@/lib/data/admin';
import { isSuperAdmin, getAdminFromSession } from '@/lib/auth/admin';
import { AdminRole } from '@/lib/models/Admin';

// GET - Get all admins (super admin only)
export async function GET(request: NextRequest) {
  try {
    const admin = await getAdminFromSession();
    
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (admin.role !== AdminRole.SUPER_ADMIN) {
      return NextResponse.json({ error: 'Forbidden - Super admin only' }, { status: 403 });
    }

    const admins = await getAllAdmins();
    return NextResponse.json({ admins });
  } catch (error: any) {
    console.error('Error fetching admins:', error);
    return NextResponse.json(
      { error: 'Failed to fetch admins' },
      { status: 500 }
    );
  }
}

// POST - Create a new admin (super admin only)
export async function POST(request: NextRequest) {
  try {
    const admin = await getAdminFromSession();
    
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (admin.role !== AdminRole.SUPER_ADMIN) {
      return NextResponse.json({ error: 'Forbidden - Super admin only' }, { status: 403 });
    }

    const body = await request.json();
    const { username, email, password, role } = body;

    // Validation
    if (!username || !email || !password || !role) {
      return NextResponse.json(
        { error: 'Username, email, password, and role are required' },
        { status: 400 }
      );
    }

    if (!Object.values(AdminRole).includes(role)) {
      return NextResponse.json({ error: 'Invalid role' }, { status: 400 });
    }

    const newAdmin = await createAdmin({
      username,
      email,
      password,
      role,
      created_by: admin._id,
    });

    return NextResponse.json({ admin: newAdmin }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating admin:', error);
    
    if (error.code === 11000) {
      // Duplicate key error
      const field = Object.keys(error.keyPattern)[0];
      return NextResponse.json(
        { error: `${field} already exists` },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create admin', details: error.message },
      { status: 500 }
    );
  }
}

