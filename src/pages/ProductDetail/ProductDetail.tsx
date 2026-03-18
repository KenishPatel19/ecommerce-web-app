import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { fetchProductById } from '@/redux/slices/productSlice';
import { addToCart } from '@/redux/slices/cartSlice';
import WishlistButton from '@/components/WishlistButton/WishlistButton';
import Button from '@/components/Button/Button';
import Spinner from '@/components/Spinner/Spinner';
import { formatPrice, calculateDiscount } from '@/utils/helpers';
import toast from 'react-hot-toast';
import styles from './ProductDetail.module.scss';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { selected: product, isLoading } = useAppSelector((state) => state.products);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) dispatch(fetchProductById(id));
  }, [id, dispatch]);

  if (isLoading) return <Spinner fullPage />;
  if (!product) return <div className={styles.error}>Product not found</div>;

  const discount = calculateDiscount(product.originalPrice, product.price);

  const handleAddToCart = () => {
    dispatch(addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.images[0],
      stock: product.stock,
    }));
    toast.success('Added to cart!');
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  return (
    <div className={styles.detail}>
      <div className="container">
        <div className={styles.detail__grid}>
          {/* Images */}
          <div className={styles.detail__images}>
            <div className={styles.detail__main_img}>
              <img src={product.images[selectedImage]} alt={product.name} />
              {discount > 0 && <span className={styles.detail__badge}>{discount}% OFF</span>}
            </div>
            <div className={styles.detail__thumbnails}>
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  className={`${styles.detail__thumb} ${selectedImage === idx ? styles['detail__thumb--active'] : ''}`}
                  onClick={() => setSelectedImage(idx)}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className={styles.detail__info}>
            <p className={styles.detail__brand}>{product.brand}</p>
            <h1 className={styles.detail__name}>{product.name}</h1>

            <div className={styles.detail__rating}>
              <span className={styles.detail__stars}>★ {product.rating}</span>
              <span className={styles.detail__reviews}>{product.reviewCount.toLocaleString()} ratings</span>
            </div>

            <div className={styles.detail__pricing}>
              <span className={styles.detail__price}>{formatPrice(product.price)}</span>
              {discount > 0 && (
                <>
                  <span className={styles.detail__original}>{formatPrice(product.originalPrice)}</span>
                  <span className={styles.detail__discount}>{discount}% off</span>
                </>
              )}
            </div>

            <p className={styles.detail__description}>{product.description}</p>

            <div className={styles.detail__stock}>
              {product.stock > 0 ? (
                <span className={styles['detail__stock--in']}>✓ In Stock ({product.stock} available)</span>
              ) : (
                <span className={styles['detail__stock--out']}>✗ Out of Stock</span>
              )}
            </div>

            <div className={styles.detail__qty}>
              <label>Quantity:</label>
              <div className={styles.detail__qty_ctrl}>
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}>+</button>
              </div>
            </div>

            <div className={styles.detail__actions}>
              <Button size="lg" onClick={handleAddToCart} disabled={product.stock === 0}>
                🛒 Add to Cart
              </Button>
              <Button size="lg" variant="secondary" onClick={handleBuyNow} disabled={product.stock === 0}>
                ⚡ Buy Now
              </Button>
              <WishlistButton product={product} />
            </div>

            <div className={styles.detail__tags}>
              {product.tags.map((tag) => (
                <span key={tag} className={styles.detail__tag}>#{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
