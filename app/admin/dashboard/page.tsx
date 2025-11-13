import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import OrderUS from '@/lib/models/OrderUS';
import OrderEU from '@/lib/models/OrderEU';
import { isAdminAuthenticated } from '@/lib/auth/admin';

export default async function AdminDashboard() {
  // Check authentication
  const isAuthenticated = await isAdminAuthenticated();
  
  if (!isAuthenticated) {
    redirect('/admin/login');
  }

  await connectDB();

  // Get recent orders from both regions
  const recentOrdersUS = await OrderUS.find()
    .sort({ order_date: -1 })
    .limit(5)
    .lean();
  
  const recentOrdersEU = await OrderEU.find()
    .sort({ order_date: -1 })
    .limit(5)
    .lean();

  // Calculate stats
  const totalOrdersUS = await OrderUS.countDocuments();
  const totalOrdersEU = await OrderEU.countDocuments();
  
  const totalRevenueUS = await OrderUS.aggregate([
    { $group: { _id: null, total: { $sum: '$total_amount' } } },
  ]);
  
  const totalRevenueEU = await OrderEU.aggregate([
    { $group: { _id: null, total: { $sum: '$total_amount' } } },
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">US Orders</h3>
          <p className="text-3xl font-bold">{totalOrdersUS}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">EU Orders</h3>
          <p className="text-3xl font-bold">{totalOrdersEU}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">US Revenue</h3>
          <p className="text-3xl font-bold">
            ${totalRevenueUS[0]?.total ? (Number(totalRevenueUS[0].total) / 100).toFixed(2) : '0.00'}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">EU Revenue</h3>
          <p className="text-3xl font-bold">
            €{totalRevenueEU[0]?.total ? (Number(totalRevenueEU[0].total) / 100).toFixed(2) : '0.00'}
          </p>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Recent US Orders</h2>
          <div className="space-y-2">
            {recentOrdersUS.length > 0 ? (
              recentOrdersUS.map((order) => (
                <div key={order._id.toString()} className="border-b pb-2">
                  <p className="font-medium">Order #{order._id.toString().slice(-8)}</p>
                  <p className="text-sm text-gray-600">
                    ${Number(order.total_amount) / 100} - {order.fulfillment.status}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No orders yet</p>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Recent EU Orders</h2>
          <div className="space-y-2">
            {recentOrdersEU.length > 0 ? (
              recentOrdersEU.map((order) => (
                <div key={order._id.toString()} className="border-b pb-2">
                  <p className="font-medium">Order #{order._id.toString().slice(-8)}</p>
                  <p className="text-sm text-gray-600">
                    €{Number(order.total_amount) / 100} - {order.fulfillment.status}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No orders yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

