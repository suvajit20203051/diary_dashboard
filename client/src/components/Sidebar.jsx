import { Link, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaUsers, FaPlus, FaCalendarAlt, FaChartBar, FaSignOutAlt } from 'react-icons/fa';

const Sidebar = ({ role, isOpen, onClose }) => {
  const location = useLocation();

  const adminMenuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: FaTachometerAlt },
    { path: '/admin/customers', label: 'Customers', icon: FaUsers },
    { path: '/admin/add-customer', label: 'Add Customer', icon: FaPlus },
    { path: '/admin/daily-entry', label: 'Daily Entry', icon: FaCalendarAlt },
    { path: '/admin/reports', label: 'Reports', icon: FaChartBar },
  ];

  const customerMenuItems = [
    { path: '/customer/dashboard', label: 'Dashboard', icon: FaTachometerAlt },
    { path: '/customer/daily-entry', label: 'Daily Entry', icon: FaCalendarAlt },
    { path: '/customer/bills', label: 'Bills', icon: FaChartBar },
    { path: '/customer/profile', label: 'Profile', icon: FaUsers },
  ];

  const menuItems = role === 'admin' ? adminMenuItems : customerMenuItems;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.location.href = '/login';
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black bg-opacity-30 transition-opacity md:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={onClose}
      />
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-300 ease-in-out bg-gradient-to-b from-indigo-600 to-indigo-800 text-white shadow-xl md:static md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="p-6">
          <h2 className="text-xl font-bold">{role === 'admin' ? 'Admin Panel' : 'Customer Panel'}</h2>
          <p className="text-indigo-200 text-sm mt-1">Dairy Management System</p>
        </div>
        <nav className="mt-6">
          <ul className="space-y-2 px-4 pb-20">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-indigo-700 text-white shadow-md'
                        : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="absolute bottom-0 left-0 w-full p-4">
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-3 text-indigo-100 hover:bg-indigo-700 hover:text-white rounded-lg transition-all duration-200"
          >
            <FaSignOutAlt className="w-5 h-5 mr-3" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
