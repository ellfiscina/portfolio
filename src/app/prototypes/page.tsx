import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { Metadata } from 'next';
import Image from 'next/image';

import Contact from '@/components/contact';
import Nav from '@/components/nav';
import { prototypes } from '@/lib/data';

import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Prototypes | Ellen Fiscina',
  description: 'Small experiments and prototypes by Ellen Fiscina.',
};

function host(url: string) {
  return new URL(url).host;
}

export default function PrototypesPage() {
  return (
    <>
      <Nav />
      <main className='section'>
        <div className='container'>
          <span className='eyebrow'>Prototypes</span>
          <h1 className={styles.title}>Experiments in progress</h1>
          <p className='section-lead'>
            Small tools and ideas I build to try something out. They&apos;re
            rough on purpose: quick to make, useful to me, and a place to learn.
          </p>

          <ul className={styles.grid}>
            {prototypes.map((prototype) => (
              <li key={prototype.url} className={styles.card}>
                <a
                  href={prototype.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className={styles.preview}
                  aria-label={`Open ${prototype.title} (${host(prototype.url)})`}
                >
                  {prototype.image ? (
                    <Image
                      src={prototype.image}
                      alt={`Screen from ${prototype.title}`}
                      className={styles.screenshot}
                      sizes='(min-width: 760px) 50vw, 100vw'
                    />
                  ) : (
                    <>
                      <FontAwesomeIcon
                        icon={prototype.icon}
                        className={styles.previewIcon}
                      />
                      <span className={styles.previewTitle}>
                        {prototype.title}
                      </span>
                      <span className={styles.previewTagline}>
                        {prototype.tagline}
                      </span>
                    </>
                  )}
                </a>
                <div className={styles.body}>
                  <div className={styles.meta}>
                    <h2 className={styles.cardTitle}>{prototype.title}</h2>
                    {prototype.date && (
                      <time className={styles.date}>{prototype.date}</time>
                    )}
                  </div>
                  <p className={styles.tagline}>{prototype.tagline}</p>
                  <p className={styles.description}>{prototype.description}</p>
                  <ul className='tags'>
                    {prototype.tags.map((tag) => (
                      <li key={tag} className='tag'>
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={prototype.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={`btn btn-primary ${styles.open}`}
                  >
                    {prototype.linkLabel}
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Contact />
    </>
  );
}
