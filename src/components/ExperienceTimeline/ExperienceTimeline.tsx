import { Check, GraduationCap } from 'lucide-react';
import { education, experience } from '../../data/portfolio';
import type { Experience } from '../../types';
import { Reveal } from '../Reveal/Reveal';
import styles from './ExperienceTimeline.module.css';

function ExperienceCard({ job }: { job: Experience }) {
  return (
    <article className={styles.card}>
      <div className={styles.layout}>
        <div className={styles.head}>
          <p className={styles.suite}>
            <span className={styles.pass}>PASS</span> {job.suite}
          </p>
          <h3 className={styles.role}>{job.role}</h3>
          <p className={styles.company}>{job.company}</p>
          <p className={styles.meta}>
            {job.location} · {job.period}
          </p>
        </div>

        <ul className={styles.details}>
          {job.outcomes.map((outcome) => (
            <li key={outcome} className={styles.detail}>
              <Check size={16} className={styles.check} aria-hidden="true" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="section section-alt"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <div className="section-head">
          <h2 id="experience-title" className="section-title">
            Experience
          </h2>
        </div>

        <ol className={styles.list}>
          {experience.map((job, index) => (
            <li key={job.id}>
              <Reveal delay={index * 0.05}>
                <ExperienceCard job={job} />
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className={styles.eduWrap}>
          <h3 className={styles.eduHeading}>Education</h3>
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
        </Reveal>
      </div>
    </section>
  );
}
