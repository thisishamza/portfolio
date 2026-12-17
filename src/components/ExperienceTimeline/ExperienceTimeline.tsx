import { Check, GraduationCap } from 'lucide-react';
import { education, experience } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './ExperienceTimeline.module.css';

export function ExperienceTimeline() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">01 / experience</p>
          <h2 id="experience-title" className="section-title">
            Experience
          </h2>
          <p className="section-lead">
            Roles where I built test automation, backend services and the checks that keep them
            working.
          </p>
        </div>

        <ol className={styles.timeline}>
          {experience.map((job, index) => (
            <li key={job.id} className={styles.entry}>
              <Reveal delay={index * 0.06}>
                <article className={styles.card}>
                  <div className={styles.top}>
                    <span className="pass">PASS</span>
                    <span className={styles.suite}>{job.suite}</span>
                    <span className={styles.period}>{job.period}</span>
                  </div>
                  <h3 className={styles.role}>{job.role}</h3>
                  <p className={styles.company}>
                    {job.company} · {job.location}
                  </p>
                  <ul className={styles.details}>
                    {job.details.map((detail) => (
                      <li key={detail} className={styles.detail}>
                        <Check size={16} className={styles.check} aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className={styles.eduWrap}>
          <div className={styles.education}>
            <span className={styles.eduIcon} aria-hidden="true">
              <GraduationCap size={20} />
            </span>
            <div>
              <p className={styles.eduLabel}>Education</p>
              <p className={styles.degree}>{education.degree}</p>
              <p className={styles.school}>
                {education.institution}, {education.location}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
