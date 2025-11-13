import Link from 'next/link';

export default function AdminOrdersPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Order Management</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Select a region to manage orders
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {/* US/Canada Orders */}
        <Link
          href="/admin/orders/us"
          className="group p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg border-2 border-transparent hover:border-primary transition-all hover:shadow-xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl">🇺🇸🇨🇦</div>
            <div>
              <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">
                US & Canada Orders
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage USD & CAD orders
              </p>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            View, manage, and process orders from the United States and Canada markets.
            Track order status, process refunds, and manage customer service.
          </p>
          <div className="flex items-center gap-2 text-primary font-medium">
            Manage Orders
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </Link>

        {/* EU/UK Orders */}
        <Link
          href="/admin/orders/eu"
          className="group p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg border-2 border-transparent hover:border-primary transition-all hover:shadow-xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl">🇪🇺🇬🇧</div>
            <div>
              <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">
                EU & UK Orders
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage EUR & GBP orders
              </p>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            View, manage, and process orders from the European Union and United Kingdom markets.
            Track order status, process refunds, and ensure GDPR compliance.
          </p>
          <div className="flex items-center gap-2 text-primary font-medium">
            Manage Orders
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </Link>
      </div>
    </div>
  );
}

