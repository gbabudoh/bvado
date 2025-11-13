import Link from 'next/link';
import connectDB from '@/lib/db';
import OrderEU from '@/lib/models/OrderEU';
import { formatCurrency } from '@/lib/utils/currency';

export default async function AdminEUOrdersPage() {
  await connectDB();

  const orders = await OrderEU.find()
    .sort({ order_date: -1 })
    .limit(100)
    .lean();

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'processing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'refunded':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                href="/admin/orders"
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                ← Back to Regions
              </Link>
            </div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              🇪🇺🇬🇧 EU & UK Orders
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage orders from European Union and United Kingdom markets
            </p>
          </div>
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

      {/* Orders Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Total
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
              {orders.length > 0 ? (
                orders.map((order: any) => {
                  const orderId = order._id 
                    ? (typeof order._id === 'string' ? order._id : String(order._id))
                    : '';
                  
                  const orderDate = order.order_date 
                    ? new Date(order.order_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })
                    : 'N/A';

                  const totalAmount = order.total_amount ? order.total_amount / 100 : 0;
                  const itemsCount = order.items ? order.items.length : 0;

                  return (
                    <tr key={orderId} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          #{order.order_number || orderId.slice(-8)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 dark:text-gray-100">
                          {order.shipping_address?.full_name || 'N/A'}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {order.shipping_address?.city || ''}, {order.shipping_address?.country || ''}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {orderDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {itemsCount} {itemsCount === 1 ? 'item' : 'items'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        {formatCurrency(totalAmount, 'EUR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(order.status || 'pending')}`}>
                          {order.status || 'Pending'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <Link
                          href={`/admin/orders/eu/${orderId}`}
                          className="text-primary hover:text-primary-700 dark:hover:text-primary-400 font-medium"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <div className="text-gray-500 dark:text-gray-400">
                      <p className="text-lg mb-2">No orders found</p>
                      <p className="text-sm">Orders will appear here once customers start placing orders</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Orders</h3>
          <p className="text-2xl font-bold">{orders.length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Pending</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {orders.filter((o: any) => o.status === 'pending').length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Completed</h3>
          <p className="text-2xl font-bold text-green-600">
            {orders.filter((o: any) => o.status === 'completed').length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Revenue</h3>
          <p className="text-2xl font-bold">
            {formatCurrency(
              orders.reduce((sum: number, o: any) => sum + (o.total_amount || 0) / 100, 0),
              'EUR'
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

