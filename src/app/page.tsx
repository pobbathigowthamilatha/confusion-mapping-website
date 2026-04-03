import { PageLayout } from '@/components/PageLayout';
import { Button } from '@/components/Button';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <PageLayout fullWidth={true}>
      <div className={styles.landingWrapper}>
        {/* Full width Hero with Background Image */}
        <section className={styles.heroSection}>
          <div className={styles.heroOverlay}></div>
          <div className={styles.heroContent}>
            <div className={styles.badge}>Next Generation Mapping</div>
            <h1 className={styles.title}>Find Clarity in Your Journey</h1>
            <p className={styles.subtitle}>
              The Personalized Confusion Mapping System helps students and professionals 
              navigate career choices, education paths, and hobbies with cinematic clarity.
            </p>
            <div className={styles.ctaGroup}>
              <Link href="/signup">
                <Button variant="primary" className={`${styles.ctaButton} ${styles.btnPrimary}`}>Get Started</Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" className={`${styles.ctaButton} ${styles.btnOutline}`}>Log In</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Split Layout Sections */}
        <section className={styles.splitSection}>
          <div className={styles.splitContent}>
            <h2>Gain Focus</h2>
            <p>
              As a student, the sheer number of paths can be overwhelming. We help you identify what needs your immediate attention and what you should let go, so you can study with purpose.
            </p>
          </div>
          <div className={styles.splitImage}>
            <img 
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80" 
              alt="Student studying with notebook" 
            />
          </div>
        </section>

        <section className={`${styles.splitSection} ${styles.reverse}`}>
          <div className={styles.splitImage}>
            <img 
              src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1000&q=80" 
              alt="Professional working at desk" 
            />
          </div>
          <div className={styles.splitContent}>
            <h2>Find Balance</h2>
            <p>
              For working professionals, balancing career growth, side hustles, and personal life is an art. Discover actionable tips to manage your time and energy efficiently without burning out.
            </p>
          </div>
        </section>

        <section className={styles.splitSection}>
          <div className={styles.splitContent}>
            <h2>Take Action</h2>
            <p>
              Stop merely thinking and start doing. Transform your overthinking and confusion into concrete next steps that propel you forward in your career, education, and hobbies.
            </p>
          </div>
          <div className={styles.splitImage}>
            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80" 
              alt="Person thinking deeply" 
            />
          </div>
        </section>
        
        {/* Footer CTA */}
        <section className={styles.footerCta}>
           <h2>Ready to map your future?</h2>
           <Link href="/signup">
              <Button variant="primary" className={styles.ctaButton}>Start Now for Free</Button>
           </Link>
        </section>
      </div>
    </PageLayout>
  );
}
