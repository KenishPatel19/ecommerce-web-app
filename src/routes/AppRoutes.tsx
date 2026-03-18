import React, { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout/MainLayout';
import AdminLayout from '@/layouts/AdminLayout/AdminLayout';
import ProtectedRoute from '@/components/ProtectedRoute/ProtectedRoute';

// Lazy loaded pages
const Home = lazy(() => import('@/pages/Home/Home'));
const Login = lazy(() => import('@/pages/Login/Login'));
const Register = lazy(() => import('@/pages/Register/Register'));
const Products = lazy(() => import('@/pages/Products/Products'));
const ProductDetail = lazy(() => import('@/pages/ProductDetail/ProductDetail'));
const Cart = lazy(() => import('@/pages/Cart/Cart'));
const Checkout = lazy(() => import('@/pages/Checkout/Checkout'));
const Orders = lazy(() => import('@/pages/Orders/Orders'));
const OrderDetail = lazy(() => import('@/pages/OrderDetail/OrderDetail'));
const Profile = lazy(() => import('@/pages/Profile/Profile'));
const Wishlist = lazy(() => import('@/pages/Wishlist/Wishlist'));
const Dashboard = lazy(() => import('@/pages/Admin/Dashboard/Dashboard'));
const AdminProducts = lazy(() => import('@/pages/Admin/Products/AdminProducts'));
const AdminOrders = lazy(() => import('@/pages/Admin/Orders/AdminOrders'));
const AdminUsers = lazy(() => import('@/pages/Admin/Users/AdminUsers'));

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />

        {/* Protected User Routes */}
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
        <Route path="/orders/:id" element={<ProtectedRoute><OrderDetail /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminLayout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="users" element={<AdminUsers />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
