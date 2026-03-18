import React, { memo } from 'react';
import type { Product } from '@/types';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { toggleWishlist } from '@/redux/slices/wishlistSlice';
import toast from 'react-hot-toast';
import styles from './WishlistButton.module.scss';

interface WishlistButtonProps {
  product: Product;
}

const WishlistButton: React.FC<WishlistButtonProps> = memo(({ product }) => {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector((state) =>
    state.wishlist.items.some((i) => i.id === product.id)
  );

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  return (
    <button
      className={`${styles.wishlist} ${isWishlisted ? styles['wishlist--active'] : ''}`}
      onClick={handleClick}
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      {isWishlisted ? '♥' : '♡'}
    </button>
  );
});

WishlistButton.displayName = 'WishlistButton';
export default WishlistButton;
