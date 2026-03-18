import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import type { Order } from '@/types';
import { formatPrice, formatDate, getOrderStatusColor } from '@/utils/helpers';
import styles from './OrderCard.module.scss';

interface OrderCardProps {
  order: Order;
}

const OrderCard: React.FC<OrderCardProps> = memo(({ order }) => {
  return (
    <div className={styles.order}>
      <div className={styles.order__header}>
        <div>
          <p className={styles.order__id}>{order.id}</p>
          <p className={styles.order__date}>Placed on {formatDate(order.createdAt)}</p>
        </div>
        <span
          className={styles.order__status}
          style={{ background: `${getOrderStatusColor(order.status)}20`, color: getOrderStatusColor(order.status) }}
        >
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
      </div>
      <div className={styles.order__items}>
        {order.items.slice(0, 2).map((item) => (
          <div key={item.productId} className={styles.order__item}>
            <img src={item.image} alt={item.name} />
            <div>
              <p className={styles.order__item_name}>{item.name}</p>
              <p className={styles.order__item_qty}>Qty: {item.quantity} × {formatPrice(item.price)}</p>
            </div>
          </div>
        ))}
        {order.items.length > 2 && (
          <p className={styles.order__more}>+{order.items.length - 2} more items</p>
        )}
      </div>
      <div className={styles.order__footer}>
        <p className={styles.order__total}>Total: <strong>{formatPrice(order.total)}</strong></p>
        <Link to={`/orders/${order.id}`} className={styles.order__link}>View Details →</Link>
      </div>
    </div>
  );
});

OrderCard.displayName = 'OrderCard';
export default OrderCard;
