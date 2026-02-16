import React from 'react';

import styles from './style.module.scss';

interface SlideButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export const SlideButton = ({ children, onClick }: SlideButtonProps) => {
  return (
    <button type="button" onClick={onClick} className={styles.button}>
      <span className={styles.bg} />
      <span className={styles.slide} />
      <span className={styles.border} />
      <span className={styles.content}>{children}</span>
    </button>
  );
};
