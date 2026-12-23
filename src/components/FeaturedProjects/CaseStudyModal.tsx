import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { Project } from '../../types';
import styles from './CaseStudyModal.module.css';

interface CaseStudyModalProps {
  project: Project;
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `case-study-title-${project.id}`;

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const items = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => el.offsetParent !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      className={styles.backdrop}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className={styles.head}>
          <p className={styles.context}>{project.context}</p>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <h2 id={titleId} className={styles.title}>
          {project.name}
        </h2>
        <p className={styles.summary}>{project.summary}</p>

        <div className={styles.sections}>
          <section className={styles.block}>
            <h3 className={styles.label}>Metric</h3>
            <p className={styles.metric}>{project.metric}</p>
          </section>
          <section className={styles.block}>
            <h3 className={styles.label}>What I did</h3>
            <p className={styles.body}>{project.details}</p>
          </section>
          <section className={styles.block}>
            <h3 className={styles.label}>Stack</h3>
            <ul className={styles.stack} aria-label={`Stack used for ${project.name}`}>
              {project.stack.map((item) => (
                <li key={item} className={styles.tag}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
          {project.url && (
            <a
              className={styles.link}
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Visit ${project.name} live site (opens in a new tab)`}
            >
              Visit live site
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
