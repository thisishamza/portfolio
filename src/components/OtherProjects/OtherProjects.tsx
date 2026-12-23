import { otherProjects } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './OtherProjects.module.css';

export function OtherProjects() {
  return (
    <section
      id="more-test-automation"
      className="section"
      aria-labelledby="more-test-automation-title"
    >
      <div className="container">
        <div className="section-head">
          <h2 id="more-test-automation-title" className="section-title">
            More test automation
          </h2>
        </div>

        <Reveal>
          <ul className={styles.list} aria-label="More test automation">
            {otherProjects.map((project) => (
              <li key={project.id} className={styles.row}>
                <div className={styles.head}>
                  <h3 className={styles.name}>{project.name}</h3>
                  {project.context && (
                    <span className={styles.context}>{project.context}</span>
                  )}
                </div>
                <p className={styles.summary}>{project.summary}</p>
                <ul
                  className={styles.stack}
                  aria-label={`Stack used for ${project.name}`}
                >
                  {project.stack.map((item) => (
                    <li key={item} className={styles.tag}>
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
