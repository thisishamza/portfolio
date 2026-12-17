import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/portfolio';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {year} {profile.name}
        </p>
        <a className={styles.top} href="#top">
          <ArrowUp size={16} aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  );
}
