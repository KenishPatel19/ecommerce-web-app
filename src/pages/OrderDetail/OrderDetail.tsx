import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { fetchOrderById } from '@/redux/slices/orderSlice';
import Spinner from '@/components/Spinner/Spinner';
import { formatPrice, formatDate, getOrderStatusColor } from '@/utils/helpers';
import styles from './OrderDetail.module.scss';

const TRACKING_STEPS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];

const OrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selected: order, isLoading } = useAppSelector((state) => state.orders);

  useEffect(() => {
    if (id) dispatch(fetchOrderById(id));
  }, [id, dispatch]);

  if (isLoading) return <Spinner fullPage />;
  if (!order) return <div className={styles.error}>Order not found</div>;

  const currentStep = TRACKING_STEPS.indexOf(order.status);

  return (
    <div className={styles.detail}>
      <div className="container">
        <div className={styles.detail__header}>
          <div>
            <Link to="/orders" className={styles.detail__back}>← Back to Orders</Link>
            <h1 className={styles.detail__title}>Order {order.id}</h1>
            <p className={styles.detail__date}>Placed on {formatDate(order.createdAt)}</p>
          </div>
          <span
            className={styles.detail__status}
            style={{ background: `${getOrderStatusColor(order.status)}20`, color: getOrderStatusColor(order.status) }}
          >
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
        </div>

        {/* Tracking */}
        {order.status !== 'cancelled' && (
          <div className={styles.tracking}>
            <h2>Order Tracking</h2>
            <div className={styles.tracking__steps}>
              {TRACKING_STEPS.map((step, idx) => (
                <div
                  key={step}
                  className={`${styles.tracking__step} ${idx <= currentStep ? styles['tracking__step--done'] : ''} ${idx === currentStep ? styles['tracking__step--current'] : ''}`}
                >
                  <div className={styles.tracking__dot}>
                    {idx <= currentStep ? '✓' : idx + 1}
                  </div>
                  <p>{step.charAt(0).toUpperCase() + step.slice(1)}</p>
                  {idx < TRACKING_STEPS.length - 1 && (
                    <div className={`${styles.tracking__line} ${idx < currentStep ? styles['tracking__line--done'] : ''}`} />
                  )}
                </div>
              ))}
            </div>
            {order.trackingNumber && (
              <p className={styles.tracking__number}>
                Tracking Number: <strong>{order.trackingNumber}</strong>
              </p>
            )}
          </div>
        )}

        <div className={styles.detail__grid}>
          {/* Items */}
          <div className={styles.detail__items}>
            <h2>Order Items</h2>
            {order.items.map((item) => (
              <div key={item.productId} className={styles.detail__item}>
                <img src={item.image} alt={item.name} />
                <div className={styles.detail__item_info}>
                  <Link to={`/products/${item.productId}`}>{item.name}</Link>
                  <p>Qty: {item.quantity} × {formatPrice(item.price)}</p>
                </div>
                <p className={styles.detail__item_total}>{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className={styles.detail__summary}>
            <div className={styles.detail__summary_section}>
              <h3>Delivery Address</h3>
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state}</p>
              <p>PIN: {order.shippingAddress.zip}</p>
            </div>
            <div className={styles.detail__summary_section}>
              <h3>Payment</h3>
              <p>Method: {order.paymentMethod.toUpperCase()}</p>
              <p>Status: <span style={{ color: order.paymentStatus === 'paid' ? '#48bb78' : '#fc8181' }}>
                {order.paymentStatus.toUpperCase()}
              </span></p>
            </div>
            <div className={styles.detail__summary_section}>
              <h3>Order Total</h3>
              <div className={styles.detail__total_row}>
                <span>Total Amount</span>
                <strong>{formatPrice(order.total)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
