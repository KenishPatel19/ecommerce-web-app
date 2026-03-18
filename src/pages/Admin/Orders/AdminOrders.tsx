import React, { useEffect } from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { fetchAllOrders, updateOrderStatus } from '@/redux/slices/orderSlice';
import { formatPrice, formatDate, getOrderStatusColor } from '@/utils/helpers';
import toast from 'react-hot-toast';
import styles from './AdminOrders.module.scss';

const ORDER_STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

const AdminOrders: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: orders } = useAppSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleStatusChange = async (id: string, status: string) => {
    await dispatch(updateOrderStatus({ id, status }));
    toast.success('Order status updated!');
  };

  return (
    <div className={styles.admin_orders}>
      <h1 className={styles.admin_orders__title}>Orders Management</h1>
      <div className={styles.admin_orders__table}>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className={styles.order__id}>{order.id}</td>
                <td>{order.userId}</td>
                <td>{order.items.length} items</td>
                <td>{formatPrice(order.total)}</td>
                <td>
                  <span className={`${styles.payment} ${styles[`payment--${order.paymentStatus}`]}`}>
                    {order.paymentStatus}
                  </span>
                </td>
                <td>
                  <span
                    className={styles.status}
                    style={{ background: `${getOrderStatusColor(order.status)}20`, color: getOrderStatusColor(order.status) }}
                  >
                    {order.status}
                  </span>
                </td>
                <td>{formatDate(order.createdAt)}</td>
                <td>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className={styles.status__select}
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
