import { skillGroups } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">05 / skills</p>
          <h2 id="skills-title" className="section-title">
            Skills
          </h2>
        </div>

        <Reveal>
          <div className={styles.groups}>
            {skillGroups.map((group) => (
              <div key={group.id} className={styles.group}>
                <h3 className={styles.title}>{group.title}</h3>
                <ul className={styles.items} aria-label={group.title}>
                  {group.items.map((item) => (
                    <li key={item} className={styles.chip}>
                      {item}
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
