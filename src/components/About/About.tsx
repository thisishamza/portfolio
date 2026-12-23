import { about } from '../../data/portfolio';
import styles from './About.module.css';

export function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className="container">
        <div className={styles.block}>
          <h2 id="about-title" className={styles.heading}>
            About
          </h2>
          <p className={styles.text}>{about.paragraph}</p>
        </div>
      </div>
    </section>
  );
}
