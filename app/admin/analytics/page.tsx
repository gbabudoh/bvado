import connectDB from '@/lib/db';
import OrderUS from '@/lib/models/OrderUS';
import OrderEU from '@/lib/models/OrderEU';
import Product from '@/lib/models/Product';
import { REGIONS } from '@/config/constants';
import { formatCurrency } from '@/lib/utils/currency';

export default async function AdminAnalyticsPage() {
  await connectDB();

  // Get US orders stats
  const usOrders = await OrderUS.find().lean();
  const totalUSOrders = usOrders.length;
  const usRevenue = usOrders.reduce((sum, order: any) => {
    const amount = order.total_amount ? Number(order.total_amount) / 100 : 0;
    return sum + amount;
  }, 0);
  const usPendingOrders = usOrders.filter((o: any) => o.status === 'pending').length;
  const usCompletedOrders = usOrders.filter((o: any) => o.status === 'completed').length;

  // Get EU orders stats
  const euOrders = await OrderEU.find().lean();
  const totalEUOrders = euOrders.length;
  const euRevenue = euOrders.reduce((sum, order: any) => {
    const amount = order.total_amount ? Number(order.total_amount) / 100 : 0;
    return sum + amount;
  }, 0);
  const euPendingOrders = euOrders.filter((o: any) => o.status === 'pending').length;
  const euCompletedOrders = euOrders.filter((o: any) => o.status === 'completed').length;

  // Get product stats
  const allProducts = await Product.find().lean();
  const usProducts = allProducts.filter((p: any) => 
    p.regional_data?.some((rd: any) => rd.region_code === REGIONS.US && rd.is_active)
  );
  const euProducts = allProducts.filter((p: any) => 
    p.regional_data?.some((rd: any) => rd.region_code === REGIONS.EU && rd.is_active)
  );

  // Calculate low stock products
  const usLowStock = usProducts.filter((p: any) => {
    const usData = p.regional_data?.find((rd: any) => rd.region_code === REGIONS.US);
    return usData && usData.stock_level > 0 && usData.stock_level <= 10;
  }).length;

  const euLowStock = euProducts.filter((p: any) => {
    const euData = p.regional_data?.find((rd: any) => rd.region_code === REGIONS.EU);
    return euData && euData.stock_level > 0 && euData.stock_level <= 10;
  }).length;

  // Recent orders (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const recentUSOrders = usOrders.filter((o: any) => {
    const orderDate = new Date(o.order_date);
    return orderDate >= sevenDaysAgo;
  }).length;

  const recentEUOrders = euOrders.filter((o: any) => {
    const orderDate = new Date(o.order_date);
    return orderDate >= sevenDaysAgo;
  }).length;

  // Total stats
  const totalOrders = totalUSOrders + totalEUOrders;
  const totalRevenue = usRevenue + euRevenue;
  const totalProducts = allProducts.length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Overview of your e-commerce performance across all regions
        </p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Orders</h3>
          <p className="text-3xl font-bold">{totalOrders}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            US: {totalUSOrders} • EU: {totalEUOrders}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold">{formatCurrency(totalRevenue, 'USD')}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Combined across regions
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Products</h3>
          <p className="text-3xl font-bold">{totalProducts}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            US: {usProducts.length} • EU: {euProducts.length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">Low Stock Alerts</h3>
          <p className="text-3xl font-bold text-yellow-600">{usLowStock + euLowStock}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Products needing restock
          </p>
        </div>
      </div>

      {/* Regional Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* US & Canada Stats */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">🇺🇸🇨🇦</span>
            <div>
              <h2 className="text-2xl font-bold">US & Canada</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">USD & CAD Markets</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Total Orders</span>
              <span className="text-xl font-bold">{totalUSOrders}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Revenue</span>
              <span className="text-xl font-bold">{formatCurrency(usRevenue, 'USD')}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Pending Orders</span>
              <span className="text-xl font-bold text-yellow-600">{usPendingOrders}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Completed Orders</span>
              <span className="text-xl font-bold text-green-600">{usCompletedOrders}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Active Products</span>
              <span className="text-xl font-bold">{usProducts.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Orders (Last 7 Days)</span>
              <span className="text-xl font-bold">{recentUSOrders}</span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Average Order Value: {totalUSOrders > 0 ? formatCurrency(usRevenue / totalUSOrders, 'USD') : '$0.00'}
            </div>
          </div>
        </div>

        {/* EU & UK Stats */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">🇪🇺🇬🇧</span>
            <div>
              <h2 className="text-2xl font-bold">EU & UK</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">EUR & GBP Markets</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Total Orders</span>
              <span className="text-xl font-bold">{totalEUOrders}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Revenue</span>
              <span className="text-xl font-bold">{formatCurrency(euRevenue, 'EUR')}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Pending Orders</span>
              <span className="text-xl font-bold text-yellow-600">{euPendingOrders}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Completed Orders</span>
              <span className="text-xl font-bold text-green-600">{euCompletedOrders}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Active Products</span>
              <span className="text-xl font-bold">{euProducts.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Orders (Last 7 Days)</span>
              <span className="text-xl font-bold">{recentEUOrders}</span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Average Order Value: {totalEUOrders > 0 ? formatCurrency(euRevenue / totalEUOrders, 'EUR') : '€0.00'}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-6">Performance Metrics</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Order Completion Rate</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>US & Canada</span>
                <span className="font-medium">
                  {totalUSOrders > 0 
                    ? ((usCompletedOrders / totalUSOrders) * 100).toFixed(1) 
                    : '0'}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-green-600 h-2 rounded-full" 
                  style={{ width: `${totalUSOrders > 0 ? (usCompletedOrders / totalUSOrders) * 100 : 0}%` }}
                />
              </div>
            </div>
            <div className="space-y-2 mt-4">
              <div className="flex justify-between text-sm">
                <span>EU & UK</span>
                <span className="font-medium">
                  {totalEUOrders > 0 
                    ? ((euCompletedOrders / totalEUOrders) * 100).toFixed(1) 
                    : '0'}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-green-600 h-2 rounded-full" 
                  style={{ width: `${totalEUOrders > 0 ? (euCompletedOrders / totalEUOrders) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Revenue Distribution</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>US & Canada</span>
                  <span className="font-medium">
                    {totalRevenue > 0 
                      ? ((usRevenue / totalRevenue) * 100).toFixed(1) 
                      : '0'}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${totalRevenue > 0 ? (usRevenue / totalRevenue) * 100 : 0}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>EU & UK</span>
                  <span className="font-medium">
                    {totalRevenue > 0 
                      ? ((euRevenue / totalRevenue) * 100).toFixed(1) 
                      : '0'}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-yellow-600 h-2 rounded-full" 
                    style={{ width: `${totalRevenue > 0 ? (euRevenue / totalRevenue) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Recent Activity (7 Days)</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">US & Canada Orders</span>
                <span className="text-lg font-bold">{recentUSOrders}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">EU & UK Orders</span>
                <span className="text-lg font-bold">{recentEUOrders}</span>
              </div>
              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">Total</span>
                  <span className="text-xl font-bold text-primary">{recentUSOrders + recentEUOrders}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="/admin/orders/us"
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          View US Orders
        </a>
        <a
          href="/admin/orders/eu"
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          View EU Orders
        </a>
        <a
          href="/admin/products/us"
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Manage US Products
        </a>
        <a
          href="/admin/products/eu"
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Manage EU Products
        </a>
      </div>
    </div>
  );
}

