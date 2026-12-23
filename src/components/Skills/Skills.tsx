import { skillGroups } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <section id="skills" className="section section-alt" aria-labelledby="skills-title">
      <div className="container">
        <div className={`section-head ${styles.head}`}>
          <h2 id="skills-title" className="section-title">
            Skills
          </h2>
          <p className={styles.legend}>
            <span className={styles.legendChip} aria-hidden="true" />
            Daily driver
          </p>
        </div>

        <Reveal>
          <div className={styles.groups}>
            {skillGroups.map((group) => (
              <div key={group.id} className={styles.group}>
                <h3 className={styles.title}>{group.title}</h3>
                <ul className={styles.items} aria-label={group.title}>
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={item.daily ? `${styles.chip} ${styles.daily}` : styles.chip}
                    >
                      {item.name}
                      {item.daily && <span className="sr-only"> (daily driver)</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
