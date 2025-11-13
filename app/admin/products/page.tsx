import Link from 'next/link';
import { REGIONS } from '@/config/constants';

export default function AdminProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Product Management</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Select a region to manage products
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {/* US/Canada Product Management */}
        <Link
          href="/admin/products/us"
          className="group p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg border-2 border-transparent hover:border-primary transition-all hover:shadow-xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl">🇺🇸🇨🇦</div>
            <div>
              <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">
                US & Canada Products
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage USD & CAD pricing
              </p>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Create, edit, and manage products for the United States and Canada markets.
            Set prices in USD and CAD, manage inventory, and control product availability.
          </p>
          <div className="flex items-center gap-2 text-primary font-medium">
            Manage Products
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </Link>

        {/* EU/UK Product Management */}
        <Link
          href="/admin/products/eu"
          className="group p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg border-2 border-transparent hover:border-primary transition-all hover:shadow-xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl">🇪🇺🇬🇧</div>
            <div>
              <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">
                EU & UK Products
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage EUR & GBP pricing
              </p>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Create, edit, and manage products for the European Union and United Kingdom markets.
            Set prices in EUR and GBP, manage inventory, and ensure GDPR compliance.
          </p>
          <div className="flex items-center gap-2 text-primary font-medium">
            Manage Products
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Products</h3>
          <p className="text-2xl font-bold">View in region</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Active Products</h3>
          <p className="text-2xl font-bold">View in region</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Low Stock</h3>
          <p className="text-2xl font-bold">View in region</p>
        </div>
      </div>
    </div>
  );
}
