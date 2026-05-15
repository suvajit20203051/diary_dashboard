import { useEffect, useState } from 'react';
import DashboardCard from '../../components/DashboardCard';
import api from '../../api/axios';
import { FaUsers, FaDollarSign, FaExclamationTriangle, FaCalendarAlt } from 'react-icons/fa';

const Dashboard = () => {
  const [stats, setStats] = useState({ customers: 0, revenue: 0, pending: 0, entries: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const customersRes = await api.get('/customers');
        const entriesRes = await api.get('/entries');
        const customers = customersRes.data || [];
        const entries = entriesRes.data || [];

        setStats({
          customers: customers.length,
          revenue: entries.reduce((sum, e) => sum + (e.totalAmount || 0), 0),
          pending: 0, // Calculate from payments
          entries: entries.length
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
        setStats({
          customers: 0,
          revenue: 0,
          pending: 0,
          entries: 0
        });
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your dairy management system.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Customers"
          value={stats.customers}
          icon={<FaUsers />}
          color="blue"
        />
        <DashboardCard
          title="Monthly Revenue"
          value={`$${stats.revenue.toLocaleString()}`}
          icon={<FaDollarSign />}
          color="green"
        />
        <DashboardCard
          title="Pending Payments"
          value={stats.pending}
          icon={<FaExclamationTriangle />}
          color="yellow"
        />
        <DashboardCard
          title="Daily Entries"
          value={stats.entries}
          icon={<FaCalendarAlt />}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white shadow-sm rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <FaUsers className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">New customer registered</p>
                <p className="text-sm text-gray-500">John Doe joined the system</p>
              </div>
              <div className="text-sm text-gray-500">2h ago</div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <FaDollarSign className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">Payment received</p>
                <p className="text-sm text-gray-500">$250.00 from Customer #123</p>
              </div>
              <div className="text-sm text-gray-500">4h ago</div>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <FaUsers className="w-6 h-6 text-blue-500 mb-2" />
              <span className="text-sm font-medium">Add Customer</span>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <FaCalendarAlt className="w-6 h-6 text-green-500 mb-2" />
              <span className="text-sm font-medium">New Entry</span>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <FaDollarSign className="w-6 h-6 text-purple-500 mb-2" />
              <span className="text-sm font-medium">View Reports</span>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <FaExclamationTriangle className="w-6 h-6 text-yellow-500 mb-2" />
              <span className="text-sm font-medium">Pending Tasks</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;