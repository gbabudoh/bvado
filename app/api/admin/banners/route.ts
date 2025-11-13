import { NextRequest, NextResponse } from 'next/server';
import { REGIONS } from '@/config/constants';
import { getAllBanners, createBanner } from '@/lib/data/banner';
import { isAdminAuthenticated } from '@/lib/auth/admin';

// GET - Get all banners for a region
export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const region = searchParams.get('region') as 'us' | 'eu' | null;

    if (!region || !Object.values(REGIONS).includes(region)) {
      return NextResponse.json(
        { error: 'Invalid or missing region parameter' },
        { status: 400 }
      );
    }

    const banners = await getAllBanners(region);
    return NextResponse.json({ banners });
  } catch (error: any) {
    console.error('Error fetching banners:', error);
    return NextResponse.json(
      { error: 'Failed to fetch banners' },
      { status: 500 }
    );
  }
}

// POST - Create a new banner
export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      title,
      subtitle,
      description,
      image_url,
      link_url,
      link_text,
      region,
      is_active,
      display_order,
      start_date,
      end_date,
    } = body;

    // Validation
    if (!title || !image_url || !region) {
      return NextResponse.json(
        { error: 'Title, image_url, and region are required' },
        { status: 400 }
      );
    }

    if (!Object.values(REGIONS).includes(region)) {
      return NextResponse.json({ error: 'Invalid region' }, { status: 400 });
    }

    const banner = await createBanner({
      title,
      subtitle,
      description,
      image_url,
      link_url,
      link_text,
      region,
      is_active: is_active !== undefined ? is_active : true,
      display_order: display_order || 0,
      start_date: start_date ? new Date(start_date) : undefined,
      end_date: end_date ? new Date(end_date) : undefined,
    });

    return NextResponse.json({ banner }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating banner:', error);
    return NextResponse.json(
      { error: 'Failed to create banner', details: error.message },
      { status: 500 }
    );
  }
}

