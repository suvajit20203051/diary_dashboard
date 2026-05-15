import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/auth/Login';
import Signup from '../pages/auth/Signup';
import Home from '../pages/Home';
import AdminLayout from '../layouts/AdminLayout';
import CustomerLayout from '../layouts/CustomerLayout';
import AdminDashboard from '../pages/admin/Dashboard';
import Customers from '../pages/admin/Customers';
import AddCustomer from '../pages/admin/AddCustomer';
import DailyEntries from '../pages/admin/DailyEntries';
import Reports from '../pages/admin/Reports';
import CustomerDashboard from '../pages/customer/Dashboard';
import DailyEntry from '../pages/customer/DailyEntry';
import Bills from '../pages/customer/Bills';
import Profile from '../pages/customer/Profile';
import ProtectedRoute from '../components/ProtectedRoute';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="customers" element={<Customers />} />
        <Route path="add-customer" element={<AddCustomer />} />
        <Route path="daily-entry" element={<DailyEntries />} />
        <Route path="reports" element={<Reports />} />
      </Route>
      <Route path="/customer" element={<ProtectedRoute role="customer"><CustomerLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<CustomerDashboard />} />
        <Route path="daily-entry" element={<DailyEntry />} />
        <Route path="bills" element={<Bills />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;