import { stats } from '../../data/portfolio';
import { useCountUp } from '../../hooks/useCountUp';
import { useInView } from '../../hooks/useInView';
import type { Stat } from '../../types';
import styles from './StatsStrip.module.css';

interface StatItemProps {
  stat: Stat;
  start: boolean;
}

function StatItem({ stat, start }: StatItemProps) {
  const count = useCountUp(stat.value, start);
  const value = stat.display ?? count.toLocaleString('en-US');

  return (
    <div className={styles.item}>
      <p className={styles.value}>
        {value}
        {stat.suffix && <span className={styles.suffix}>{stat.suffix}</span>}
      </p>
      <p className={styles.label}>{stat.label}</p>
    </div>
  );
}

export function StatsStrip() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });

  return (
    <section className={styles.section} aria-label="Key numbers">
      <div className="container">
        <div ref={ref} className={styles.strip}>
          {stats.map((stat) => (
            <StatItem key={stat.id} stat={stat} start={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
