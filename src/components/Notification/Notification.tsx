import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useAuth } from '@/hooks/useAuth';
import { fetchNotifications, markNotificationRead, markAllNotificationsRead } from '@/redux/slices/notificationSlice';
import { formatDate } from '@/utils/helpers';
import styles from './Notification.module.scss';

const Notification: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useAppDispatch();
  const { user } = useAuth();
  const { items } = useAppSelector((state) => state.notifications);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const unreadCount = items.filter((n) => !n.read).length;

  useEffect(() => {
    if (user) dispatch(fetchNotifications(user.id));
  }, [user, dispatch]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className={styles.notification} ref={dropdownRef}>
      <button
        className={styles.notification__trigger}
        onClick={() => setIsOpen((p) => !p)}
        aria-label="Notifications"
      >
        🔔
        {unreadCount > 0 && (
          <span className={styles.notification__badge}>{unreadCount > 9 ? '9+' : unreadCount}</span>
        )}
      </button>

      {isOpen && (
        <div className={styles.notification__dropdown}>
          <div className={styles.notification__header}>
            <h3>Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={() => user && dispatch(markAllNotificationsRead(user.id))}
                className={styles.notification__mark}
              >
                Mark all read
              </button>
            )}
          </div>
          <div className={styles.notification__list}>
            {items.length === 0 ? (
              <p className={styles.notification__empty}>No notifications</p>
            ) : (
              items.map((n) => (
                <div
                  key={n.id}
                  className={`${styles.notification__item} ${!n.read ? styles['notification__item--unread'] : ''}`}
                  onClick={() => dispatch(markNotificationRead(n.id))}
                >
                  <div className={styles.notification__dot} />
                  <div className={styles.notification__content}>
                    <p className={styles.notification__title}>{n.title}</p>
                    <p className={styles.notification__msg}>{n.message}</p>
                    <p className={styles.notification__time}>{formatDate(n.createdAt)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          <Link to="/profile" className={styles.notification__footer} onClick={() => setIsOpen(false)}>
            View all notifications
          </Link>
        </div>
      )}
    </div>
  );
};

export default Notification;
