import { ArrowUpRight } from 'lucide-react';
import { repos } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';
import styles from './GitHub.module.css';

export function GitHub() {
  const visibleRepos = repos.filter(
    (repo) => repo.description.trim() !== '' && repo.description.trim().toUpperCase() !== 'TODO',
  );

  if (visibleRepos.length === 0) return null;

  return (
    <section id="github" className="section" aria-labelledby="github-title">
      <div className="container">
        <div className="section-head">
          <h2 id="github-title" className="section-title">
            On GitHub
          </h2>
          <p className="section-lead">
            Public frameworks you can read, since my Reuters code is private.
          </p>
        </div>

        <Reveal>
          <ul className={styles.grid} aria-label="GitHub repositories">
            {visibleRepos.map((repo) => (
              <li key={repo.url} className={styles.card}>
                <h3 className={styles.name}>{repo.name}</h3>
                <p className={styles.description}>{repo.description}</p>
                {repo.tags.length > 0 && (
                  <ul className={styles.tags} aria-label={`Tags for ${repo.name}`}>
                    {repo.tags.map((tag) => (
                      <li key={tag} className={styles.tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
                <a
                  className={styles.link}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View repo
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
