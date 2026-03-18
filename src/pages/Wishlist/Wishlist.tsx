import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { removeFromWishlist } from '@/redux/slices/wishlistSlice';
import { addToCart } from '@/redux/slices/cartSlice';
import { formatPrice, calculateDiscount } from '@/utils/helpers';
import Button from '@/components/Button/Button';
import toast from 'react-hot-toast';
import styles from './Wishlist.module.scss';

const Wishlist: React.FC = () => {
  const { items } = useAppSelector((state) => state.wishlist);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleMoveToCart = (product: typeof items[0]) => {
    dispatch(addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0],
      stock: product.stock,
    }));
    dispatch(removeFromWishlist(product.id));
    toast.success('Moved to cart!');
  };

  return (
    <div className={styles.wishlist}>
      <div className="container">
        <h1 className={styles.wishlist__title}>My Wishlist ({items.length})</h1>
        {items.length === 0 ? (
          <div className={styles.wishlist__empty}>
            <span>♥</span>
            <h2>Your wishlist is empty</h2>
            <p>Save items you love to your wishlist</p>
            <Button onClick={() => navigate('/products')}>Explore Products</Button>
          </div>
        ) : (
          <div className={styles.wishlist__grid}>
            {items.map((product) => {
              const discount = calculateDiscount(product.originalPrice, product.price);
              return (
                <div key={product.id} className={styles.wishlist__card}>
                  <Link to={`/products/${product.id}`} className={styles.wishlist__image}>
                    <img src={product.images[0]} alt={product.name} />
                    {discount > 0 && <span className={styles.wishlist__badge}>{discount}% OFF</span>}
                  </Link>
                  <div className={styles.wishlist__body}>
                    <p className={styles.wishlist__brand}>{product.brand}</p>
                    <Link to={`/products/${product.id}`} className={styles.wishlist__name}>{product.name}</Link>
                    <div className={styles.wishlist__pricing}>
                      <span className={styles.wishlist__price}>{formatPrice(product.price)}</span>
                      {discount > 0 && <span className={styles.wishlist__original}>{formatPrice(product.originalPrice)}</span>}
                    </div>
                    <div className={styles.wishlist__actions}>
                      <Button size="sm" fullWidth onClick={() => handleMoveToCart(product)} disabled={product.stock === 0}>
                        Move to Cart
                      </Button>
                      <button
                        className={styles.wishlist__remove}
                        onClick={() => { dispatch(removeFromWishlist(product.id)); toast.success('Removed from wishlist'); }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
