import Link from 'next/link';
import { REGIONS } from '@/config/constants';

export default function AdminBannersPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Banner Management</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Select a region to manage banners
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* US/Canada Banners */}
        <Link
          href="/admin/banners/us"
          className="block p-8 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-shadow border-2 border-transparent hover:border-primary"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">🇺🇸🇨🇦</div>
            <h2 className="text-2xl font-semibold mb-2">US & Canada Banners</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Manage banners for the US and Canada region
            </p>
          </div>
        </Link>

        {/* EU/UK Banners */}
        <Link
          href="/admin/banners/eu"
          className="block p-8 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-shadow border-2 border-transparent hover:border-primary"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">🇪🇺🇬🇧</div>
            <h2 className="text-2xl font-semibold mb-2">EU & UK Banners</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Manage banners for the EU and UK region
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}

