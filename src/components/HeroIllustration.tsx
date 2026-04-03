import React from 'react';
import styles from './HeroIllustration.module.css';

export function HeroIllustration() {
  return (
    <div className={styles.container}>
      {/* Background Blobs for the modern look */}
      <div className={styles.blob1}></div>
      <div className={styles.blob2}></div>
      <div className={styles.blob3}></div>

      {/* Main Glassmorphism Presentation */}
      <div className={styles.glassCard}>
        {/* Thinking/Confused Floating bubble */}
        <div className={`${styles.floatBubble} ${styles.bubbleConfused}`}>
          <span className={styles.icon}>🤔</span>
        </div>

        {/* Student Section (Top) */}
        <div className={styles.studentSection}>
          <div className={styles.avatar}>🧑‍🎓</div>
          <div className={styles.info}>
             <div className={styles.line}></div>
             <div className={styles.lineShort}></div>
          </div>
        </div>

        {/* Connecting visual element */}
        <div className={styles.connection}>
          <svg width="100%" height="40" viewBox="0 0 100 40" preserveAspectRatio="none">
             <path d="M0,20 Q50,0 100,20" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="4 4" />
          </svg>
          <div className={styles.targetIcon}>🎯</div>
        </div>

        {/* Working Professional Section (Bottom) */}
        <div className={styles.professionalSection}>
          <div className={styles.infoRight}>
             <div className={styles.line}></div>
             <div className={styles.lineShort}></div>
          </div>
          <div className={styles.avatarPro}>👩‍💻</div>
        </div>
      </div>
    </div>
  );
}
