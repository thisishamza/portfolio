import { Download, Mail } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { TerminalCard } from '../TerminalCard/TerminalCard';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.role}`}>{profile.title}</p>
          <h1 id="hero-title" className={styles.name}>
            {profile.name}
          </h1>
          <p className={styles.summary}>{profile.summary}</p>
          <p className={styles.meta}>
            <span className={styles.dot} aria-hidden="true" />
            Based in {profile.location}, {profile.availability}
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
