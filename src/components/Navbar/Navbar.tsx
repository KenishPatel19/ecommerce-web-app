import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { logout } from '@/redux/slices/authSlice';
import { toggleMobileMenu } from '@/redux/slices/uiSlice';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';
import Notification from '@/components/Notification/Notification';
import SearchBar from '@/components/SearchBar/SearchBar';
import toast from 'react-hot-toast';
import styles from './Navbar.module.scss';

const Navbar: React.FC = () => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
  );
  const wishlistCount = useAppSelector((state) => state.wishlist.items.length);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/');
    setUserMenuOpen(false);
  };

  return (
    <header className={styles.navbar}>
      <div className={`${styles.navbar__container} container`}>
        {/* Logo */}
        <Link to="/" className={styles.navbar__logo}>
          <span className={styles.navbar__logo_icon}>🛒</span>
          <span className={styles.navbar__logo_text}>Web Application</span>
        </Link>

        {/* Search */}
        <div className={styles.navbar__search}>
          <SearchBar />
        </div>

        {/* Actions */}
        <div className={styles.navbar__actions}>
          <ThemeToggle />

          {isAuthenticated && <Notification />}

          <Link to="/wishlist" className={styles.navbar__icon_btn} aria-label="Wishlist">
            ♥
            {wishlistCount > 0 && <span className={styles.navbar__count}>{wishlistCount}</span>}
          </Link>

          <Link to="/cart" className={styles.navbar__icon_btn} aria-label="Cart">
            🛒
            {cartCount > 0 && <span className={styles.navbar__count}>{cartCount}</span>}
          </Link>

          {isAuthenticated ? (
            <div className={styles.navbar__user} ref={userMenuRef}>
              <button
                className={styles.navbar__avatar}
                onClick={() => setUserMenuOpen((p) => !p)}
              >
                <img src={user?.avatar} alt={user?.name} />
              </button>
              {userMenuOpen && (
                <div className={styles.navbar__dropdown}>
                  <div className={styles.navbar__dropdown_header}>
                    <p className={styles.navbar__dropdown_name}>{user?.name}</p>
                    <p className={styles.navbar__dropdown_email}>{user?.email}</p>
                  </div>
                  <Link to="/profile" onClick={() => setUserMenuOpen(false)}>👤 My Profile</Link>
                  <Link to="/orders" onClick={() => setUserMenuOpen(false)}>📦 My Orders</Link>
                  <Link to="/wishlist" onClick={() => setUserMenuOpen(false)}>♥ Wishlist</Link>
                  {isAdmin && <Link to="/admin" onClick={() => setUserMenuOpen(false)}>⚙️ Admin Panel</Link>}
                  <hr />
                  <button onClick={handleLogout}>🚪 Logout</button>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.navbar__auth}>
              <Link to="/login" className={styles.navbar__login}>Login</Link>
              <Link to="/register" className={styles.navbar__register}>Sign Up</Link>
            </div>
          )}

          <button
            className={styles.navbar__hamburger}
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label="Menu"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Category Nav */}
      <nav className={styles.navbar__categories}>
        <div className="container">
          <div className={styles.navbar__cat_list}>
            {['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Sports'].map((cat) => (
              <Link
                key={cat}
                to={`/products?category=${encodeURIComponent(cat)}`}
                className={styles.navbar__cat_item}
              >
                {cat}
              </Link>
            ))}
            <Link to="/products" className={styles.navbar__cat_item}>All Products</Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
