import { testingPipeline } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './HowITest.module.css';

export function HowITest() {
  return (
    <section id="how-i-test" className="section section-alt" aria-labelledby="how-i-test-title">
      <div className="container">
        <div className="section-head">
          <h2 id="how-i-test-title" className="section-title">
            How I test
          </h2>
        </div>

        <Reveal>
          <ol className={styles.pipeline} aria-label="Testing pipeline">
            {testingPipeline.map((step, index) => (
              <li key={step.id} className={styles.step}>
                <div className={styles.node}>
                  <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                  <h3 className={styles.title}>{step.title}</h3>
                  <p className={styles.caption}>{step.caption}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <a className={styles.codeLink} href="#github">
          See it in code: On GitHub <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
