import React, { Suspense, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { logout } from '@/redux/slices/authSlice';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';
import Spinner from '@/components/Spinner/Spinner';
import toast from 'react-hot-toast';
import styles from './AdminLayout.module.scss';

const navItems = [
  { path: '/admin', label: 'Dashboard', icon: '📊' },
  { path: '/admin/products', label: 'Products', icon: '📦' },
  { path: '/admin/orders', label: 'Orders', icon: '🛒' },
  { path: '/admin/users', label: 'Users', icon: '👥' },
];

const AdminLayout: React.FC = () => {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out');
    navigate('/');
  };

  return (
    <div className={styles.admin}>
      <aside className={`${styles.admin__sidebar} ${sidebarOpen ? '' : styles['admin__sidebar--collapsed']}`}>
        <div className={styles.admin__brand}>
          <span>🛒</span>
          {sidebarOpen && <span>Web Application</span>}
        </div>
        <nav className={styles.admin__nav}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`${styles.admin__nav_item} ${location.pathname === item.path ? styles['admin__nav_item--active'] : ''}`}
            >
              <span>{item.icon}</span>
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
        <div className={styles.admin__sidebar_footer}>
          <Link to="/" className={styles.admin__nav_item}>
            <span>🏠</span>
            {sidebarOpen && <span>Back to Store</span>}
          </Link>
          <button className={styles.admin__nav_item} onClick={handleLogout}>
            <span>🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <div className={styles.admin__main}>
        <header className={styles.admin__header}>
          <button
            className={styles.admin__toggle}
            onClick={() => setSidebarOpen((p) => !p)}
          >
            ☰
          </button>
          <h1 className={styles.admin__title}>Admin Panel</h1>
          <div className={styles.admin__header_actions}>
            <ThemeToggle />
            <div className={styles.admin__user}>
              <img src={user?.avatar} alt={user?.name} />
              <span>{user?.name}</span>
            </div>
          </div>
        </header>
        <div className={styles.admin__content}>
          <Suspense fallback={<Spinner fullPage />}>
            <Outlet />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
