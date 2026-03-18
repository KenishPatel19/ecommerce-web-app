import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { fetchFeaturedProducts } from '@/redux/slices/productSlice';
import ProductCard from '@/components/ProductCard/ProductCard';
import { ProductCardSkeleton } from '@/components/Skeleton/Skeleton';
import Button from '@/components/Button/Button';
import styles from './Home.module.scss';

const categories = [
  { name: 'Electronics', icon: '📱', color: '#4299e1' },
  { name: 'Fashion', icon: '👗', color: '#ed64a6' },
  { name: 'Home & Kitchen', icon: '🏠', color: '#48bb78' },
  { name: 'Books', icon: '📚', color: '#ed8936' },
  { name: 'Sports', icon: '⚽', color: '#9f7aea' },
];

const Home: React.FC = () => {
  const dispatch = useAppDispatch();
  const { featured, isLoading } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchFeaturedProducts());
  }, [dispatch]);

  return (
    <div className={styles.home}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.hero__content}>
            <div className={styles.hero__text}>
              <span className={styles.hero__badge}>🔥 Mega Sale — Up to 70% Off</span>
              <h1 className={styles.hero__title}>
                Shop Smarter,<br />
                <span>Live Better</span>
              </h1>
              <p className={styles.hero__subtitle}>
                Discover millions of products from top brands. Fast delivery, easy returns, and unbeatable prices.
              </p>
              <div className={styles.hero__actions}>
                <Link to="/products">
                  <Button size="lg">Shop Now →</Button>
                </Link>
                <Link to="/products?category=Electronics" className={styles.hero__link}>
                  Explore Electronics
                </Link>
              </div>
              <div className={styles.hero__stats}>
                <div><strong>10M+</strong><span>Products</span></div>
                <div><strong>5M+</strong><span>Customers</span></div>
                <div><strong>99%</strong><span>Satisfaction</span></div>
              </div>
            </div>
            <div className={styles.hero__image}>
              <img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600"
                alt="Shopping"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.categories}>
        <div className="container">
          <h2 className={styles.section__title}>Shop by Category</h2>
          <div className={styles.categories__grid}>
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className={styles.category__card}
                style={{ '--cat-color': cat.color } as React.CSSProperties}
              >
                <span className={styles.category__icon}>{cat.icon}</span>
                <span className={styles.category__name}>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.featured}>
        <div className="container">
          <div className={styles.section__header}>
            <h2 className={styles.section__title}>Featured Products</h2>
            <Link to="/products" className={styles.section__link}>View All →</Link>
          </div>
          <div className={styles.products__grid}>
            {isLoading
              ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : featured.map((product) => <ProductCard key={product.id} product={product} />)
            }
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className={styles.banner}>
        <div className="container">
          <div className={styles.banner__content}>
            <div>
              <h2>Free Delivery on Orders Over ₹499</h2>
              <p>Shop more, save more. No hidden charges.</p>
            </div>
            <Button size="lg" variant="secondary" onClick={() => window.location.href = '/products'}>
              Start Shopping
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
