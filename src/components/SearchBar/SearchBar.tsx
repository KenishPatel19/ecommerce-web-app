import React, { useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { debounce } from '@/utils/helpers';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { setSearchOpen } from '@/redux/slices/uiSlice';
import styles from './SearchBar.module.scss';

interface SearchBarProps {
  initialValue?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ initialValue = '' }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const inputRef = useRef<HTMLInputElement>(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    debounce((value: string) => {
      if (value.trim()) {
        navigate(`/products?search=${encodeURIComponent(value.trim())}`);
        dispatch(setSearchOpen(false));
      }
    }, 400),
    [navigate, dispatch]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = inputRef.current?.value || '';
    if (value.trim()) {
      navigate(`/products?search=${encodeURIComponent(value.trim())}`);
      dispatch(setSearchOpen(false));
    }
  };

  return (
    <form className={styles.search} onSubmit={handleSubmit}>
      <span className={styles.search__icon}>🔍</span>
      <input
        ref={inputRef}
        type="text"
        placeholder="Search products, brands and more..."
        className={styles.search__input}
        defaultValue={initialValue}
        onChange={(e) => debouncedSearch(e.target.value)}
        autoFocus
      />
      <button type="submit" className={styles.search__btn}>Search</button>
    </form>
  );
};

export default SearchBar;
