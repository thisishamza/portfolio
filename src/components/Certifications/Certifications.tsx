import { Award } from 'lucide-react';
import { certifications } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './Certifications.module.css';

export function Certifications() {
  return (
    <section id="certifications" className="section" aria-labelledby="certifications-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">06 / certifications</p>
          <h2 id="certifications-title" className="section-title">
            Certifications
          </h2>
        </div>

        <Reveal>
          <ul className={styles.list} aria-label="Certifications">
            {certifications.map((cert) => (
              <li key={cert.id} className={styles.row}>
                <span className={styles.icon} aria-hidden="true">
                  <Award size={18} />
                </span>
                <span className={styles.name}>{cert.name}</span>
                <span className={styles.issuer}>{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
