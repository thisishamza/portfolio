import { useCallback, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { featuredProjects } from '../../data/portfolio';
import type { Project } from '../../types';
import { Reveal } from '../Reveal/Reveal';
import { CaseStudyModal } from './CaseStudyModal';
import styles from './FeaturedProjects.module.css';

export function FeaturedProjects() {
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="section section-alt" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <h2 id="projects-title" className="section-title">
            Featured projects
          </h2>
        </div>

        <div className={styles.grid}>
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 0.08} className={styles.cell}>
              <motion.article
                className={styles.card}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <p className={styles.context}>{project.context}</p>
                <h3 className={styles.name}>{project.name}</h3>
                <p className={styles.summary}>{project.summary}</p>
                <p className={styles.metric}>{project.metric}</p>

                <ul className={styles.stack} aria-label={`Stack used for ${project.name}`}>
                  {project.stack.map((item) => (
                    <li key={item} className={styles.tag}>
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={styles.caseButton}
                  onClick={() => setSelected(project)}
                  aria-haspopup="dialog"
                >
                  Read case study
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <CaseStudyModal project={selected} onClose={closeModal} />}
    </section>
  );
}
