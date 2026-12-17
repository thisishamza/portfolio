import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { sideProjects } from '../../data/portfolio';
import type { SideProject, SideProjectPreview } from '../../types';
import { Reveal } from '../Reveal/Reveal';
import styles from './SideProjects.module.css';

const previewClass: Record<SideProjectPreview, string> = {
  vocab: styles.previewVocab,
  lab: styles.previewLab,
  clinic: styles.previewClinic,
  khata: styles.previewKhata,
  zamanat: styles.previewZamanat,
};

const isApp = (project: SideProject) =>
  project.preview === 'khata' || project.preview === 'zamanat';

const apps = sideProjects.filter(isApp);
const web = sideProjects.filter((project) => !isApp(project));

function ProjectCard({ project, index }: { project: SideProject; index: number }) {
  const reduceMotion = useReducedMotion();
  const app = isApp(project);

  return (
    <Reveal delay={index * 0.06} className={styles.cell}>
      <motion.article
        className={styles.card}
        whileHover={reduceMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <div className={`${styles.preview} ${previewClass[project.preview]}`}>
          {app ? (
            <div className={styles.phone}>
              <span className={styles.phoneNotch} aria-hidden="true" />
              {project.previewImage ? (
                <img
                  className={styles.screenshot}
                  src={project.previewImage}
                  alt={`Screenshot of the ${project.name} app`}
                  loading="lazy"
                  width={800}
                  height={500}
                />
              ) : (
                <div className={styles.canvas} aria-hidden="true">
                  <span className={styles.mockA} />
                  <span className={styles.mockB} />
                  <span className={styles.mockC} />
                  <span className={styles.mockD} />
                </div>
              )}
            </div>
          ) : (
            <>
              <div className={styles.bar}>
                <span className={styles.barDots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.url} aria-hidden="true">
                  {project.url && new URL(project.url).hostname}
                </span>
              </div>
              {project.previewImage ? (
                <img
                  className={styles.screenshot}
                  src={project.previewImage}
                  alt={`Screenshot of the ${project.name} homepage`}
                  loading="lazy"
                  width={800}
                  height={500}
                />
              ) : (
                <div className={styles.canvas} aria-hidden="true">
                  <span className={styles.mockA} />
                  <span className={styles.mockB} />
                  <span className={styles.mockC} />
                  <span className={styles.mockD} />
                </div>
              )}
            </>
          )}
        </div>

        <div className={styles.titleRow}>
          <h3 className={styles.name}>{project.name}</h3>
          <span className={styles.aiTag}>AI-built</span>
        </div>
        <p className={styles.description}>{project.description}</p>

        {project.highlights && (
          <ul className={styles.highlights}>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <ul className={styles.stack} aria-label={`Stack used for ${project.name}`}>
          {project.stack.map((item) => (
            <li key={item} className={styles.tag}>
              {item}
            </li>
          ))}
        </ul>

        {!app && project.url && (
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
    <section id="side-projects" className="section" aria-labelledby="side-projects-title">
      <div className="container">
        <div className="section-head">
          <h2 id="side-projects-title" className="section-title">
            Apps I built
          </h2>
          <p className="section-lead">
            Android apps and websites designed, built and shipped by me with AI-assisted development.
          </p>
        </div>

        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Android apps</h3>
          <div className={`${styles.grid} ${styles.gridApps}`}>
            {apps.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Websites</h3>
          <div className={styles.grid}>
            {web.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
