import Link from 'next/link';
import { REGIONS } from '@/config/constants';
import { getAllProducts } from '@/lib/data/product';
import { formatCurrency } from '@/lib/utils/currency';

export default async function AdminEUProductsPage() {
  const { products } = await getAllProducts(REGIONS.EU, { limit: 100 });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                href="/admin/products"
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                ← Back to Regions
              </Link>
            </div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              🇪🇺🇬🇧 EU & UK Products
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage products for European Union and United Kingdom markets (EUR & GBP)
            </p>
          </div>
          <Link
            href="/admin/products/eu/new"
            className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors font-medium"
          >
            + Add New Product
          </Link>
        </div>

        {/* Region Info Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-yellow-50 dark:from-blue-900/20 dark:to-yellow-900/20 border-l-4 border-primary p-4 rounded-lg mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-semibold">Region:</span>
            <span>European Union & United Kingdom</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">Currencies:</span>
            <span className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-sm">EUR</span>
            <span className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-sm">GBP</span>
          </div>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold">Compliance:</span> GDPR, UK GDPR
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Product Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  SKU
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  EUR Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  GBP Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {products.length > 0 ? (
                products.map((product) => {
                  const euData = product.regional_data.find((rd) => rd.region_code === REGIONS.EU);
                  
                  const productId = product._id 
                    ? (typeof product._id === 'string' ? product._id : String(product._id))
                    : '';
                  
                  if (!euData) return null;

                  // Calculate GBP price (approximate conversion)
                  const gbpPrice = euData.price * 0.85;

                  return (
                    <tr key={productId} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {product.name}
                        </div>
                        {product.description && (
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
                            {product.description}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {product.supplier_sku}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {product.category ? (
                          <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded">
                            {product.category}
                          </span>
                        ) : (
                          <span className="text-gray-400 text-sm">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        {formatCurrency(euData.price, 'EUR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-600 dark:text-gray-400">
                        {formatCurrency(gbpPrice, 'GBP')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-sm font-medium ${
                          euData.stock_level > 10 
                            ? 'text-green-600 dark:text-green-400' 
                            : euData.stock_level > 0 
                            ? 'text-yellow-600 dark:text-yellow-400' 
                            : 'text-red-600 dark:text-red-400'
                        }`}>
                          {euData.stock_level}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          euData.is_active 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
                        }`}>
                          {euData.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <Link
                          href={`/admin/products/eu/${productId}`}
                          className="text-primary hover:text-primary-700 dark:hover:text-primary-400 font-medium mr-4"
                        >
                          Edit
                        </Link>
                        <Link
                          href={`/eu/products/${productId}`}
                          className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                          target="_blank"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center">
                    <div className="text-gray-500 dark:text-gray-400">
                      <p className="text-lg mb-2">No products found</p>
                      <p className="text-sm mb-4">Get started by adding your first product for EU & UK</p>
                      <Link
                        href="/admin/products/eu/new"
                        className="inline-block bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
                      >
                        Add Product
                      </Link>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/admin/products/eu/new"
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          + Add Product
        </Link>
        <Link
          href="/admin/products/eu/bulk"
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Bulk Import
        </Link>
        <Link
          href="/admin/products/eu/export"
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Export Products
        </Link>
      </div>
    </div>
  );
}

