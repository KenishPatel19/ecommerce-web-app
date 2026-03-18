import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { clearCart } from '@/redux/slices/cartSlice';
import CartItem from '@/components/CartItem/CartItem';
import Button from '@/components/Button/Button';
import { formatPrice } from '@/utils/helpers';
import styles from './Cart.module.scss';

const Cart: React.FC = () => {
  const { items } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 499 ? 0 : 49;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className={styles.cart__empty}>
        <div className="container">
          <div className={styles.cart__empty_content}>
            <span>🛒</span>
            <h2>Your cart is empty</h2>
            <p>Add items to your cart to get started</p>
            <Button onClick={() => navigate('/products')}>Start Shopping</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cart}>
      <div className="container">
        <h1 className={styles.cart__title}>Shopping Cart ({items.length} items)</h1>
        <div className={styles.cart__layout}>
          <div className={styles.cart__items}>
            <div className={styles.cart__items_header}>
              <button
                className={styles.cart__clear}
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>
            </div>
            {items.map((item) => <CartItem key={item.productId} item={item} />)}
          </div>

          <div className={styles.cart__summary}>
            <h3>Order Summary</h3>
            <div className={styles.cart__summary_row}>
              <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className={styles.cart__summary_row}>
              <span>Shipping</span>
              <span>{shipping === 0 ? <span className={styles.cart__free}>FREE</span> : formatPrice(shipping)}</span>
            </div>
            {shipping > 0 && (
              <p className={styles.cart__shipping_note}>
                Add {formatPrice(499 - subtotal)} more for free shipping
              </p>
            )}
            <div className={`${styles.cart__summary_row} ${styles['cart__summary_row--total']}`}>
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Button fullWidth size="lg" onClick={() => navigate('/checkout')}>
              Proceed to Checkout →
            </Button>
            <Link to="/products" className={styles.cart__continue}>← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
