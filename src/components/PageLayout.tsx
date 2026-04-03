import React from 'react';
import styles from './PageLayout.module.css';
import Link from 'next/link';

interface PageLayoutProps {
  children: React.ReactNode;
  heading?: string;
  subheading?: string;
  fullWidth?: boolean;
}

export function PageLayout({ children, heading, subheading, fullWidth = false }: PageLayoutProps) {
  return (
    <div className={styles.pageWrapper}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link href="/" className={styles.logo}>
            Confusion<span>Map</span>
          </Link>
          <nav className={styles.nav}>
             <Link href="/dashboard" className={styles.loginLink} style={{ marginRight: '10px' }}>Dashboard</Link>
             <Link href="/history" className={styles.loginLink} style={{ marginRight: '10px' }}>History</Link>
             <Link href="/login" className={styles.loginLink}>Login</Link>
          </nav>
        </div>
      </header>
      
      <main className={`${styles.mainContainer} ${fullWidth ? styles.fullWidthMain : ''}`}>
        {(heading || subheading) && (
          <div className={styles.pageHeader}>
            {heading && <h1 className={styles.heading}>{heading}</h1>}
            {subheading && <p className={styles.subheading}>{subheading}</p>}
          </div>
        )}
        <div className={fullWidth ? '' : styles.contentWrapper}>
          {children}
        </div>
      </main>
    </div>
  );
}
