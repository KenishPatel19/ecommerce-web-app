import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types';
import { formatPrice, calculateDiscount } from '@/utils/helpers';
import WishlistButton from '@/components/WishlistButton/WishlistButton';
import Button from '@/components/Button/Button';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { addToCart } from '@/redux/slices/cartSlice';
import toast from 'react-hot-toast';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = memo(({ product }) => {
  const dispatch = useAppDispatch();
  const discount = calculateDiscount(product.originalPrice, product.price);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0],
      stock: product.stock,
    }));
    toast.success('Added to cart!');
  };

  return (
    <Link to={`/products/${product.id}`} className={styles.card}>
      <div className={styles.card__image}>
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        {discount > 0 && (
          <span className={styles.card__badge}>{discount}% OFF</span>
        )}
        <div className={styles.card__wishlist}>
          <WishlistButton product={product} />
        </div>
      </div>
      <div className={styles.card__body}>
        <p className={styles.card__brand}>{product.brand}</p>
        <h3 className={styles.card__name}>{product.name}</h3>
        <div className={styles.card__rating}>
          <span className={styles['card__rating-stars']}>★ {product.rating}</span>
          <span className={styles['card__rating-count']}>({product.reviewCount.toLocaleString()})</span>
        </div>
        <div className={styles.card__pricing}>
          <span className={styles.card__price}>{formatPrice(product.price)}</span>
          {discount > 0 && (
            <span className={styles.card__original}>{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <Button
          size="sm"
          fullWidth
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </div>
    </Link>
  );
});

ProductCard.displayName = 'ProductCard';
export default ProductCard;
