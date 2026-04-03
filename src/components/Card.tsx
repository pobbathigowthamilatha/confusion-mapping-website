import React from 'react';
import styles from './Card.module.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function Card({ children, className = '', noPadding = false }: CardProps) {
  const paddingClass = noPadding ? styles.noPadding : '';
  return <div className={`${styles.card} ${paddingClass} ${className}`}>{children}</div>;
}
