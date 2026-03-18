import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import type { CartItem as CartItemType } from '@/types';
import { formatPrice } from '@/utils/helpers';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { removeFromCart, updateQuantity } from '@/redux/slices/cartSlice';
import styles from './CartItem.module.scss';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = memo(({ item }) => {
  const dispatch = useAppDispatch();

  return (
    <div className={styles.item}>
      <Link to={`/products/${item.productId}`} className={styles.item__image}>
        <img src={item.image} alt={item.name} />
      </Link>
      <div className={styles.item__details}>
        <Link to={`/products/${item.productId}`} className={styles.item__name}>{item.name}</Link>
        <p className={styles.item__price}>{formatPrice(item.price)}</p>
        <div className={styles.item__actions}>
          <div className={styles.item__qty}>
            <button
              onClick={() => dispatch(updateQuantity({ productId: item.productId, quantity: item.quantity - 1 }))}
              disabled={item.quantity <= 1}
            >−</button>
            <span>{item.quantity}</span>
            <button
              onClick={() => dispatch(updateQuantity({ productId: item.productId, quantity: item.quantity + 1 }))}
              disabled={item.quantity >= item.stock}
            >+</button>
          </div>
          <button
            className={styles.item__remove}
            onClick={() => dispatch(removeFromCart(item.productId))}
          >
            Remove
          </button>
        </div>
      </div>
      <p className={styles.item__total}>{formatPrice(item.price * item.quantity)}</p>
    </div>
  );
});

CartItem.displayName = 'CartItem';
export default CartItem;
