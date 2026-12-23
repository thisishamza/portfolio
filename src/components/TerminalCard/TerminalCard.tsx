import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import styles from './TerminalCard.module.css';

const RUN_LINES = [
  '$ pytest tests/ -q',
  'test_geolocation.py  ..   [ 25%]',
  'test_regression.py  ....  [ 50%]',
  'test_accessibility.py .   [ 75%]',
  'test_tasdeeq.py  ......   [100%]',
  '',
  '4 passed in 2.41s',
  'all checks passed',
];

const FULL_TEXT = RUN_LINES.join('\n');

export function TerminalCard() {
  const reduceMotion = useReducedMotion() ?? false;
  const [count, setCount] = useState(0);
  const complete = reduceMotion || count >= FULL_TEXT.length;

  useEffect(() => {
    if (reduceMotion || count >= FULL_TEXT.length) return;
    const char = FULL_TEXT.charAt(count);
    const delay = count === 0 ? 550 : char === '\n' ? 150 : 13;
    const timer = window.setTimeout(() => setCount((value) => value + 1), delay);
    return () => window.clearTimeout(timer);
  }, [count, reduceMotion]);

  const visible = reduceMotion ? FULL_TEXT : FULL_TEXT.slice(0, count);

  return (
    <div
      className={styles.card}
      role="img"
      aria-label="Terminal showing a pytest run: 4 passed in 2.41 seconds. All checks passed."
    >
      <div className={styles.header} aria-hidden="true">
        <span className={styles.title}>pytest -q · qa-suite</span>
        {complete && <span className={`pass ${styles.badge}`}>PASS</span>}
      </div>
      <pre className={styles.output} aria-hidden="true">
        {visible}
        <span className={styles.cursor} />
      </pre>
      <p className={complete ? `${styles.foot} ${styles.footVisible}` : styles.foot} aria-hidden="true">
        exit code 0
      </p>
    </div>
  );
}
