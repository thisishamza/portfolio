import { otherProjects } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './OtherProjects.module.css';

export function OtherProjects() {
  return (
    <section
      id="other-projects"
      className="section section-alt"
      aria-labelledby="other-projects-title"
    >
      <div className="container">
        <div className="section-head">
          <h2 id="other-projects-title" className="section-title">
            Other projects
          </h2>
        </div>

        <Reveal>
          <ul className={styles.list} aria-label="Other projects">
            {otherProjects.map((project) => (
              <li key={project.id} className={styles.row}>
                <h3 className={styles.name}>{project.name}</h3>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
