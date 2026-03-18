import React, { useEffect, useState } from 'react';
import { userService } from '@/services/userService';
import type { User } from '@/types';
import { formatDate } from '@/utils/helpers';
import Spinner from '@/components/Spinner/Spinner';
import styles from './AdminUsers.module.scss';

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    userService.getAll().then((data) => {
      setUsers(data);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) return <Spinner fullPage />;

  return (
    <div className={styles.admin_users}>
      <h1 className={styles.admin_users__title}>Users Management</h1>
      <div className={styles.admin_users__table}>
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className={styles.user__cell}>
                    <img src={user.avatar} alt={user.name} />
                    <span>{user.name}</span>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>{user.phone || '—'}</td>
                <td>
                  <span className={`${styles.role} ${styles[`role--${user.role}`]}`}>{user.role}</span>
                </td>
                <td>{formatDate(user.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
