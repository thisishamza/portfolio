import { ArrowUpRight } from 'lucide-react';
import { articles } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './Writing.module.css';

export function Writing() {
  if (articles.length === 0) return null;

  return (
    <section id="writing" className={styles.section} aria-labelledby="writing-title">
      <div className="container">
        <Reveal>
          <div className={styles.wrap}>
            <h2 id="writing-title" className={styles.title}>
              Writing
            </h2>
            <ul className={styles.list} aria-label="Writing">
              {articles.map((article) => (
                <li key={article.url} className={styles.row}>
                  <a
                    className={styles.link}
                    href={article.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <span className={styles.articleTitle}>{article.title}</span>
                    <span className={styles.source}>{article.source}</span>
                    <ArrowUpRight className={styles.icon} size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
