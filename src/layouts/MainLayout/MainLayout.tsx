import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '@/components/Navbar/Navbar';
import ChatWidget from '@/components/ChatWidget/ChatWidget';
import Spinner from '@/components/Spinner/Spinner';
import { useAuth } from '@/hooks/useAuth';
import styles from './MainLayout.module.scss';

const MainLayout: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={styles.layout__main}>
        <Suspense fallback={<Spinner fullPage />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className={styles.layout__footer}>
        <div className="container">
          <div className={styles.layout__footer_grid}>
            <div>
              <h3>🛒 Web Application</h3>
              <p>Your one-stop shop for everything you need.</p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul>
                <li><a href="/products">Products</a></li>
                <li><a href="/cart">Cart</a></li>
                <li><a href="/orders">Orders</a></li>
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Returns</a></li>
                <li><a href="#">Track Order</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <p>support@webapplication.com</p>
              <p>1800-123-4567</p>
            </div>
          </div>
          <div className={styles.layout__footer_bottom}>
            <p>© 2024 Web Application. All rights reserved.</p>
          </div>
        </div>
      </footer>
      {isAuthenticated && <ChatWidget />}
    </div>
  );
};

export default MainLayout;
