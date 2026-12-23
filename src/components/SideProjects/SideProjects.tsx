import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { earlierProjects, sideProjects } from '../../data/portfolio';
import type { SideProject } from '../../types';
import { Reveal } from '../Reveal/Reveal';
import styles from './SideProjects.module.css';

const isApp = (project: SideProject): project is SideProject & { preview: 'khata' | 'zamanat' } =>
  project.preview === 'khata' || project.preview === 'zamanat';

// Only the first two products marked featured: true render larger.
const featuredIds = new Set(
  sideProjects
    .filter((project) => project.featured)
    .slice(0, 2)
    .map((project) => project.id),
);

function ProjectCard({ project, index }: { project: SideProject; index: number }) {
  const reduceMotion = useReducedMotion();
  const featured = featuredIds.has(project.id);
  const app = isApp(project);
  const screenshot = project.screenshots?.[0];

  return (
    <Reveal
      delay={index * 0.06}
      className={featured ? `${styles.cell} ${styles.cellFeatured}` : styles.cell}
    >
      <motion.article
        className={featured ? `${styles.card} ${styles.cardFeatured}` : styles.card}
        whileHover={reduceMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {app && screenshot && (
          <div
            className={`${styles.preview} ${
              project.preview === 'khata' ? styles.previewKhata : styles.previewZamanat
            }`}
          >
            <div className={styles.phone}>
              <span className={styles.phoneNotch} aria-hidden="true" />
              <img
                className={styles.screenshot}
                src={screenshot}
                alt={`Screenshot of the ${project.name} app`}
                loading="lazy"
                width={800}
                height={500}
              />
            </div>
          </div>
        )}

        <div className={styles.titleRow}>
          <h3 className={featured ? `${styles.name} ${styles.nameFeatured}` : styles.name}>
            {project.name}
          </h3>
          <span className={styles.aiTag}>AI-built</span>
        </div>
        <p
          className={
            featured ? `${styles.description} ${styles.descriptionFeatured}` : styles.description
          }
        >
          {project.description}
        </p>

        <ul className={styles.stack} aria-label={`Stack used for ${project.name}`}>
          {project.stack.map((item) => (
            <li key={item} className={styles.tag}>
              {item}
            </li>
          ))}
        </ul>

        {project.url && (
          <a
            className={styles.link}
            href={project.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Visit ${project.name} live site (opens in a new tab)`}
          >
            Visit live site
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        )}
      </motion.article>
    </Reveal>
  );
}

export function SideProjects() {
  return (
    <section id="software" className="section" aria-labelledby="software-title">
      <div className="container">
        <div className="section-head">
          <h2 id="software-title" className="section-title">
            Software I&rsquo;ve built
          </h2>
          <p className="section-lead">
            I also build and ship my own products, which is why I test like a developer.
          </p>
        </div>

        <div className={styles.grid}>
          {sideProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {earlierProjects.length > 0 && (
          <div className={styles.earlier}>
            <h3 className={styles.groupTitle}>Earlier web development</h3>
            <ul className={styles.earlierList} aria-label="Earlier web development">
              {earlierProjects.map((project) => (
                <li key={project.id} className={styles.earlierRow}>
                  <span className={styles.earlierName}>{project.name}</span>
                  <span className={styles.earlierSummary}>{project.summary}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
