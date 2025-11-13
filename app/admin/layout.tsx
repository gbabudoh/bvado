import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import Link from 'next/link';
import LogoutButton from '@/components/admin/LogoutButton';
import { isAdminAuthenticated, getAdminFromSession } from '@/lib/auth/admin';
import { AdminRole } from '@/lib/models/Admin';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Try to get pathname from headers (set by middleware)
  const headersList = await headers();
  const pathname = headersList.get('x-pathname') || '';
  
  // If we're on the login page, skip admin layout entirely
  // The login page has its own layout that will handle it
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }
  
  // Only check authentication if we have a pathname and it's not login
  // If pathname is empty (not set by middleware), skip auth check to avoid loops
  if (pathname && pathname !== '/admin/login') {
    const isAuthenticated = await isAdminAuthenticated();
    
    if (!isAuthenticated) {
      redirect('/admin/login');
    }
  }
  
  // Get admin info for conditional rendering
  const admin = await getAdminFromSession();
  const isSuperAdmin = admin?.role === AdminRole.SUPER_ADMIN;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Admin Header */}
      <header className="bg-white dark:bg-gray-800 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/admin" className="text-2xl font-bold">
              Bvado Admin
            </Link>
            <nav className="flex items-center gap-4">
              <Link href="/admin/dashboard" className="hover:text-primary transition-colors">
                Dashboard
              </Link>
              <div className="relative group">
                <Link href="/admin/products" className="hover:text-primary transition-colors">
                  Products
                </Link>
                <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <Link
                    href="/admin/products/us"
                    className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-t-lg"
                  >
                    🇺🇸🇨🇦 US & Canada
                  </Link>
                  <Link
                    href="/admin/products/eu"
                    className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-b-lg"
                  >
                    🇪🇺🇬🇧 EU & UK
                  </Link>
                </div>
              </div>
              <Link href="/admin/orders" className="hover:text-primary transition-colors">
                Orders
              </Link>
              <Link href="/admin/analytics" className="hover:text-primary transition-colors">
                Analytics
              </Link>
              <Link href="/admin/banners" className="hover:text-primary transition-colors">
                Banners
              </Link>
              <LogoutButton />
            </nav>
          </div>
        </div>
      </header>

      {/* Sidebar + Content */}
      <div className="flex">
        <aside className="w-64 bg-white dark:bg-gray-800 border-r min-h-[calc(100vh-73px)] p-4">
          <nav className="space-y-2">
            <Link
              href="/admin/dashboard"
              className="block px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Dashboard
            </Link>
            <div>
              <Link
                href="/admin/products"
                className="block px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors font-medium"
              >
                Products
              </Link>
              <div className="ml-4 mt-1 space-y-1">
                <Link
                  href="/admin/products/us"
                  className="block px-4 py-2 rounded text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  🇺🇸🇨🇦 US & Canada
                </Link>
                <Link
                  href="/admin/products/eu"
                  className="block px-4 py-2 rounded text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  🇪🇺🇬🇧 EU & UK
                </Link>
              </div>
            </div>
            <Link
              href="/admin/orders"
              className="block px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Orders
            </Link>
            <Link
              href="/admin/analytics"
              className="block px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Analytics
            </Link>
            <Link
              href="/admin/banners"
              className="block px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Banners
            </Link>
            {isSuperAdmin && (
              <Link
                href="/admin/users"
                className="block px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                Users
              </Link>
            )}
            <Link
              href="/admin/settings"
              className="block px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Settings
            </Link>
          </nav>
        </aside>

        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}

