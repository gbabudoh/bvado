import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { REGIONS, REGION_COUNTRIES, COOKIE_REGION } from '@/config/constants';

/**
 * Middleware for geo-detection and regional routing
 * Detects user location and routes to appropriate region (/us or /eu)
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Admin authentication check
  if (pathname.startsWith('/admin')) {
    // Allow login page and auth API routes
    if (
      pathname === '/admin/login' ||
      pathname.startsWith('/api/admin/auth')
    ) {
      // If already logged in and trying to access login, redirect to dashboard
      const adminSession = request.cookies.get('admin_session');
      if (adminSession && pathname === '/admin/login') {
        return NextResponse.redirect(new URL('/admin/dashboard', request.url));
      }
      // Allow login page through without auth check
      const response = NextResponse.next();
      response.headers.set('x-pathname', pathname);
      return response;
    }

    // Check for admin session cookie
    const adminSession = request.cookies.get('admin_session');
    
    if (!adminSession) {
      // Redirect to login if not authenticated
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    // User is authenticated, allow access
    const response = NextResponse.next();
    response.headers.set('x-pathname', pathname);
    return response;
  }
  
  // Skip middleware for static files and API routes (except our regional APIs)
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api/webhook') ||
    pathname.match(/\.(ico|png|jpg|jpeg|svg|gif|webp)$/)
  ) {
    return NextResponse.next();
  }

  // Check if user has manually selected a region (cookie override)
  const cookieRegion = request.cookies.get(COOKIE_REGION)?.value as 'us' | 'eu' | undefined;
  
  // Detect region from geo-location (Vercel provides req.geo, other platforms may differ)
  const country = request.geo?.country || request.headers.get('x-vercel-ip-country') || '';
  const detectedRegion = REGION_COUNTRIES[country] || REGIONS.US; // Default to US
  
  // Use cookie preference if exists, otherwise use detected region
  const targetRegion = cookieRegion || detectedRegion;
  
  // If user is on root path, redirect to their region
  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = `/${targetRegion}`;
    const response = NextResponse.redirect(url);
    
    // Set region cookie if not already set
    if (!cookieRegion) {
      response.cookies.set(COOKIE_REGION, targetRegion, {
        path: '/',
        maxAge: 60 * 60 * 24 * 365, // 1 year
        sameSite: 'lax',
      });
    }
    
    return response;
  }
  
  // If user is accessing a regional path (/us or /eu), ensure cookie is set
  if (pathname.startsWith('/us') || pathname.startsWith('/eu')) {
    const pathRegion = pathname.startsWith('/us') ? REGIONS.US : REGIONS.EU;
    const response = NextResponse.next();
    
    // Update cookie if different from current
    if (cookieRegion !== pathRegion) {
      response.cookies.set(COOKIE_REGION, pathRegion, {
        path: '/',
        maxAge: 60 * 60 * 24 * 365,
        sameSite: 'lax',
      });
    }
    
    // Add region header for API routes to use
    response.headers.set('x-bvado-region', pathRegion);
    
    return response;
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

