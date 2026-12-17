import { motion, useReducedMotion } from 'framer-motion';
import { featuredProjects } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './FeaturedProjects.module.css';

export function FeaturedProjects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">02 / featured projects</p>
          <h2 id="projects-title" className="section-title">
            Featured projects
          </h2>
          <p className="section-lead">
            Selected work in test automation, accessibility and backend engineering.
          </p>
        </div>

        <div className={styles.grid}>
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 0.08} className={styles.cell}>
              <motion.article
                className={styles.card}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <div className={styles.top}>
                  <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                  <span className={styles.context}>{project.context}</span>
                </div>
                <h3 className={styles.name}>{project.name}</h3>
                <ul className={styles.stack} aria-label={`Stack used for ${project.name}`}>
                  {project.stack.map((item) => (
                    <li key={item} className={styles.tag}>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
