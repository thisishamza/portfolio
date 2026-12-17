import { otherProjects } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './OtherProjects.module.css';

export function OtherProjects() {
  return (
    <section id="other-projects" className="section" aria-labelledby="other-projects-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">04 / more work</p>
          <h2 id="other-projects-title" className="section-title">
            Other projects
          </h2>
        </div>

        <Reveal>
          <div className={styles.wrap}>
            <table className={styles.table}>
              <caption className="sr-only">Other projects</caption>
              <thead>
                <tr>
                  <th scope="col" className={styles.num}>
                    #
                  </th>
                  <th scope="col">Project</th>
                  <th scope="col" className={styles.area}>
                    Area
                  </th>
                </tr>
              </thead>
              <tbody>
                {otherProjects.map((project, index) => (
                  <tr key={project.id}>
                    <td className={styles.num}>{String(index + 1).padStart(2, '0')}</td>
                    <td className={styles.project}>{project.name}</td>
                    <td className={styles.area}>{project.area}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
