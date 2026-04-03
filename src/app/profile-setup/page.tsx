import { PageLayout } from '@/components/PageLayout';
import { Card } from '@/components/Card';
import { Input, Textarea } from '@/components/Input';
import { Button } from '@/components/Button';
import Link from 'next/link';
import styles from './profile.module.css';

export default function ProfileSetupPage() {
  return (
    <PageLayout heading="Set Up Your Profile" subheading="Tell us a little about yourself so we can personalize your experience.">
      <div className={styles.container}>
        <Card className={styles.profileCard}>
          <form className={styles.form}>
            <div className={styles.formSection}>
              <h3 className={styles.sectionTitle}>What is your current status?</h3>
              <div className={styles.statusChips}>
                <div className={styles.chip}>High School Student</div>
                <div className={`${styles.chip} ${styles.chipSelected}`}>College Student</div>
                <div className={styles.chip}>Working Professional</div>
                <div className={styles.chip}>Job Seeker</div>
              </div>
            </div>

            <Input 
              label="Major / Profession" 
              type="text" 
              placeholder="e.g. Computer Science, Marketing Manager" 
            />
            
            <Textarea 
              label="What are your primary goals or hobbies?" 
              placeholder="I want to learn web development, travel, and balance my studies..." 
            />
            
            <div className={styles.actions}>
              <Link href="/dashboard">
                <Button type="button" variant="primary" className={styles.continueBtn}>
                  Complete Setup
                </Button>
              </Link>
              <Link href="/dashboard" className={styles.skipLink}>
                Skip for now
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </PageLayout>
  );
}
