import { Download, Mail } from 'lucide-react';
import { about, profile } from '../../data/portfolio';
import { TerminalCard } from '../TerminalCard/TerminalCard';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.name}>{profile.name}</p>
          <p className={styles.who}>{profile.title}</p>
          <h1 id="hero-title" className={styles.headline}>
            {profile.headline}
          </h1>
          <p className={styles.subline}>{profile.subline}</p>
          <p className={`${styles.subline} ${styles.bio}`}>{about.paragraph}</p>
          <p className={styles.pill}>
            <span className={styles.dot} aria-hidden="true" />
            {profile.availability}
          </p>
          <div className={styles.actions}>
            <a className="btn btn-primary" href={profile.resumeUrl} download>
              <Download size={18} aria-hidden="true" />
              Download résumé
            </a>
            <a className="btn btn-outline" href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" />
              Email me
            </a>
          </div>
        </div>

        <TerminalCard />
      </div>
    </section>
  );
}
