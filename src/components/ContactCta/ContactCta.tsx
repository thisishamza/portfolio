import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { GithubIcon, LinkedinIcon, MediumIcon } from '../BrandIcons/BrandIcons';
import { Reveal } from '../Reveal/Reveal';
import styles from './ContactCta.module.css';

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* Fall through to the older copy method. */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function ContactCta() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  const onCopy = async () => {
    const ok = await writeToClipboard(profile.email);
    if (!ok) return;
    setCopied(true);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <div className={styles.panel}>
            <h2 id="contact-title" className={styles.title}>
              Let&rsquo;s talk testing.
            </h2>
            <p className={styles.lead}>
              Based in {profile.location}. {profile.availability}. Send a message and I will reply.
            </p>

            <div className={styles.emailRow}>
              <a className={styles.email} href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <button
                type="button"
                className={styles.copyButton}
                onClick={onCopy}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                {copied ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>

            <div className={styles.actions}>
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" />
                Email me
              </a>
              <a className="btn btn-outline" href={profile.resumeUrl} download>
                <Download size={18} aria-hidden="true" />
                Download résumé
              </a>
              <a
                className={`btn btn-outline ${styles.profileLink}`}
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
              >
                <GithubIcon size={18} />
                GitHub
              </a>
              <a
                className={`btn btn-outline ${styles.profileLink}`}
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
              >
                <LinkedinIcon size={18} />
                LinkedIn
              </a>
              <a
                className={`btn btn-outline ${styles.profileLink}`}
                href={profile.medium}
                target="_blank"
                rel="noreferrer noopener"
              >
                <MediumIcon size={18} />
                Medium
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
