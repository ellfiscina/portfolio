import { faGithub } from '@fortawesome/free-brands-svg-icons';
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faFlask,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import Link from 'next/link';

import { earlierProjects, featuredProjects, prototypes } from '@/lib/data';

import styles from './projects.module.css';

function host(url: string) {
  return new URL(url).host;
}

export default function Projects() {
  return (
    <section id='projects' className='section'>
      <div className='container'>
        <span className='eyebrow'>Projects</span>
        <h2 className='section-title'>Things I&apos;ve built</h2>
        <p className='section-lead'>
          Live apps you can open and use, and some earlier work along the way.
        </p>

        <div className={styles.featured}>
          {featuredProjects.map((project) => (
            <article key={project.title} className={styles.card}>
              <a
                href={project.url}
                target='_blank'
                rel='noopener noreferrer'
                className={styles.preview}
                aria-label={`Open ${project.title} (${host(project.url)})`}
              >
                <div className={styles.browserBar} aria-hidden='true'>
                  <span />
                  <span />
                  <span />
                  <div className={styles.address}>{host(project.url)}</div>
                </div>
                <div className={styles.previewBody}>
                  <FontAwesomeIcon
                    icon={project.icon}
                    className={styles.previewIcon}
                  />
                  <span className={styles.previewTitle}>{project.title}</span>
                  <span className={styles.previewTagline}>
                    {project.tagline}
                  </span>
                </div>
              </a>
              <div className={styles.body}>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                <ul className='tags'>
                  {project.tags.map((tag) => (
                    <li key={tag} className='tag'>
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className={styles.actions}>
                  <a
                    href={project.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='btn btn-primary'
                  >
                    Visit site
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                  </a>
                  <a
                    href={project.repo}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='btn btn-ghost'
                  >
                    <FontAwesomeIcon icon={faGithub} />
                    Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <h3 className={styles.subheading}>Earlier work</h3>
        <div className={styles.earlier}>
          {earlierProjects.map((project) => (
            <article key={project.title} className={styles.smallCard}>
              <div className={styles.thumb}>
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  sizes='(min-width: 900px) 360px, (min-width: 600px) 50vw, 100vw'
                />
              </div>
              <div className={styles.smallBody}>
                <h4 className={styles.smallTitle}>{project.title}</h4>
                <p className={styles.description}>{project.description}</p>
                <ul className='tags'>
                  {project.tags.map((tag) => (
                    <li key={tag} className='tag'>
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <Link href='/prototypes' className={styles.callout}>
          <span className={styles.calloutIcon} aria-hidden='true'>
            <FontAwesomeIcon icon={faFlask} />
          </span>
          <span className={styles.calloutText}>
            <strong>Prototypes</strong>
            <span>
              Small experiments and ideas I&apos;m trying out (
              {prototypes.length} so far).
            </span>
          </span>
          <FontAwesomeIcon
            icon={faArrowRight}
            className={styles.calloutArrow}
          />
        </Link>
      </div>
    </section>
  );
}
