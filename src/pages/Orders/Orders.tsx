import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useAuth } from '@/hooks/useAuth';
import { fetchUserOrders } from '@/redux/slices/orderSlice';
import OrderCard from '@/components/OrderCard/OrderCard';
import Spinner from '@/components/Spinner/Spinner';
import Button from '@/components/Button/Button';
import styles from './Orders.module.scss';

const Orders: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items: orders, isLoading } = useAppSelector((state) => state.orders);

  useEffect(() => {
    if (user) dispatch(fetchUserOrders(user.id));
  }, [user, dispatch]);

  if (isLoading) return <Spinner fullPage />;

  return (
    <div className={styles.orders}>
      <div className="container">
        <h1 className={styles.orders__title}>My Orders</h1>
        {orders.length === 0 ? (
          <div className={styles.orders__empty}>
            <span>📦</span>
            <h2>No orders yet</h2>
            <p>Start shopping to see your orders here</p>
            <Button onClick={() => navigate('/products')}>Shop Now</Button>
          </div>
        ) : (
          <div className={styles.orders__list}>
            {orders.map((order) => <OrderCard key={order.id} order={order} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
