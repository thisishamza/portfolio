import { Download, Mail } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../BrandIcons/BrandIcons';
import { Reveal } from '../Reveal/Reveal';
import styles from './ContactCta.module.css';

export function ContactCta() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <div className={styles.panel}>
            <p className={`eyebrow ${styles.eyebrow}`}>07 / contact</p>
            <h2 id="contact-title" className={styles.title}>
              Let&rsquo;s talk testing.
            </h2>
            <p className={styles.lead}>
              Based in {profile.location}, {profile.availability}. Send a message and I will reply.
            </p>

            <a className={styles.email} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>

            <div className={styles.actions}>
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" />
                Email me
              </a>
              <a className="btn btn-outline" href={profile.resumeUrl} download>
                <Download size={18} aria-hidden="true" />
                Download résumé
              </a>
              <div className={styles.socials}>
                <span className={styles.divider} aria-hidden="true" />
                <a
                  className={styles.iconLink}
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                >
                  <GithubIcon />
                </a>
                <a
                  className={styles.iconLink}
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                >
                  <LinkedinIcon />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
