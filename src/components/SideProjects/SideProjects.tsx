import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { sideProjects } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './SideProjects.module.css';

export function SideProjects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="side-projects" className="section" aria-labelledby="side-projects-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">03 / ai-built projects</p>
          <h2 id="side-projects-title" className="section-title">
            AI-built projects
          </h2>
          <p className="section-lead">
            Live products I designed and shipped with AI-assisted development.
          </p>
        </div>

        <div className={styles.grid}>
          {sideProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06} className={styles.cell}>
              <motion.article
                className={styles.card}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <div className={styles.top}>
                  <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                  <span className={styles.context}>AI-built · live</span>
                </div>
                <h3 className={styles.name}>{project.name}</h3>
                <p className={styles.description}>{project.description}</p>
                <ul className={styles.stack} aria-label={`Stack used for ${project.name}`}>
                  {project.stack.map((item) => (
                    <li key={item} className={styles.tag}>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  className={styles.link}
                  href={project.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open ${project.name} in a new tab`}
                >
                  Visit live site
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
