import { useState } from 'react';
import { Award, ChevronDown, GraduationCap } from 'lucide-react';
import { certifications, education } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './Certifications.module.css';

const TOP_CERTIFICATIONS = 3;

export function Certifications() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? certifications : certifications.slice(0, TOP_CERTIFICATIONS);
  const hasMore = certifications.length > TOP_CERTIFICATIONS;

  return (
    <section
      id="education"
      className="section section-alt"
      aria-labelledby="education-title"
    >
      <div className="container">
        <div className="section-head">
          <h2 id="education-title" className="section-title">
            Education &amp; certifications
          </h2>
        </div>

        <Reveal>
          <div className={styles.eduWrap}>
            <h3 className={styles.subheading}>Education</h3>
            <div className={styles.education}>
              <span className={styles.eduIcon} aria-hidden="true">
                <GraduationCap size={20} />
              </span>
              <div>
                <p className={styles.degree}>{education.degree}</p>
                <p className={styles.school}>
                  {education.institution}, {education.location}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <h3 className={styles.subheading}>Certifications</h3>
          <ul id="certifications-list" className={styles.list} aria-label="Certifications">
            {visible.map((cert) => (
              <li key={cert.id} className={styles.row}>
                <span className={styles.icon} aria-hidden="true">
                  <Award size={18} />
                </span>
                <span className={styles.name}>{cert.name}</span>
                <span className={styles.issuer}>{cert.issuer}</span>
              </li>
            ))}
          </ul>

          {hasMore && (
            <button
              type="button"
              className={styles.toggle}
              aria-expanded={showAll}
              aria-controls="certifications-list"
              onClick={() => setShowAll((value) => !value)}
            >
              {showAll ? 'Show less' : 'View all'}
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={showAll ? `${styles.toggleIcon} ${styles.toggleIconOpen}` : styles.toggleIcon}
              />
            </button>
          )}
        </Reveal>
      </div>
    </section>
  );
}
