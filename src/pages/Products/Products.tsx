import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { fetchProducts, fetchCategories } from '@/redux/slices/productSlice';
import ProductCard from '@/components/ProductCard/ProductCard';
import { ProductCardSkeleton } from '@/components/Skeleton/Skeleton';
import Pagination from '@/components/Pagination/Pagination';
import type { ProductFilters } from '@/types';
import styles from './Products.module.scss';

const LIMIT = 8;

const Products: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, total, categories, isLoading } = useAppSelector((state) => state.products);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<ProductFilters>({
    category: searchParams.get('category') || undefined,
    search: searchParams.get('search') || undefined,
    sortBy: (searchParams.get('sortBy') as ProductFilters['sortBy']) || undefined,
    page: parseInt(searchParams.get('page') || '1', 10),
    limit: LIMIT,
  });

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchProducts(filters));
  }, [dispatch, filters]);

  useEffect(() => {
    const newFilters: ProductFilters = {
      category: searchParams.get('category') || undefined,
      search: searchParams.get('search') || undefined,
      sortBy: (searchParams.get('sortBy') as ProductFilters['sortBy']) || undefined,
      page: parseInt(searchParams.get('page') || '1', 10),
      limit: LIMIT,
    };
    setFilters(newFilters);
  }, [searchParams]);

  const updateFilter = useCallback((key: string, value: string | undefined) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete('page');
    setSearchParams(params);
  }, [searchParams, setSearchParams]);

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className={styles.products}>
      <div className="container">
        <div className={styles.products__layout}>
          {/* Sidebar Filters */}
          <aside className={styles.filters}>
            <h3 className={styles.filters__title}>Filters</h3>

            <div className={styles.filters__section}>
              <h4>Category</h4>
              <div className={styles.filters__options}>
                <label className={styles.filters__option}>
                  <input
                    type="radio"
                    name="category"
                    checked={!filters.category}
                    onChange={() => updateFilter('category', undefined)}
                  />
                  All Categories
                </label>
                {categories.map((cat) => (
                  <label key={cat} className={styles.filters__option}>
                    <input
                      type="radio"
                      name="category"
                      checked={filters.category === cat}
                      onChange={() => updateFilter('category', cat)}
                    />
                    {cat}
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.filters__section}>
              <h4>Sort By</h4>
              <select
                value={filters.sortBy || ''}
                onChange={(e) => updateFilter('sortBy', e.target.value || undefined)}
                className={styles.filters__select}
              >
                <option value="">Relevance</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </aside>

          {/* Products Grid */}
          <div className={styles.products__main}>
            <div className={styles.products__header}>
              <p className={styles.products__count}>
                {isLoading ? 'Loading...' : `${total} products found`}
                {filters.search && ` for "${filters.search}"`}
                {filters.category && ` in ${filters.category}`}
              </p>
            </div>

            <div className={styles.products__grid}>
              {isLoading
                ? Array.from({ length: LIMIT }).map((_, i) => <ProductCardSkeleton key={i} />)
                : items.length === 0
                  ? (
                    <div className={styles.products__empty}>
                      <p>😕 No products found</p>
                      <button onClick={() => setSearchParams({})}>Clear Filters</button>
                    </div>
                  )
                  : items.map((product) => <ProductCard key={product.id} product={product} />)
              }
            </div>

            <Pagination
              currentPage={filters.page || 1}
              totalPages={totalPages}
              onPageChange={(page) => {
                const params = new URLSearchParams(searchParams);
                params.set('page', String(page));
                setSearchParams(params);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
