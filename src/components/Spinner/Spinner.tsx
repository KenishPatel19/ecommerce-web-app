import React from 'react';
import styles from './Spinner.module.scss';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  fullPage?: boolean;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', fullPage = false }) => {
  if (fullPage) {
    return (
      <div className={styles.spinner__overlay}>
        <div className={`${styles.spinner} ${styles[`spinner--${size}`]}`} />
      </div>
    );
  }
  return <div className={`${styles.spinner} ${styles[`spinner--${size}`]}`} />;
};

export default Spinner;
