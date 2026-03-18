import React from 'react';
import styles from './Skeleton.module.scss';

interface SkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '16px',
  borderRadius = '8px',
  className = '',
}) => (
  <div
    className={`${styles.skeleton} ${className}`}
    style={{ width, height, borderRadius }}
  />
);

export const ProductCardSkeleton: React.FC = () => (
  <div className={styles['skeleton-card']}>
    <Skeleton height="220px" borderRadius="12px 12px 0 0" />
    <div className={styles['skeleton-card__body']}>
      <Skeleton height="14px" width="60%" />
      <Skeleton height="18px" />
      <Skeleton height="14px" width="40%" />
      <Skeleton height="36px" />
    </div>
  </div>
);

export default Skeleton;
