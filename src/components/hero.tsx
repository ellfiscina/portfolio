'use client';

import {
  faBookOpen,
  faGamepad,
  faLaptopCode,
  faMitten,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { TypeAnimation } from 'react-type-animation';

import { socialLinks } from '@/lib/data';

import styles from './hero.module.css';

const heroLinks = socialLinks.filter((link) =>
  ['GitHub', 'LinkedIn'].includes(link.label),
);

const tiles = [
  { icon: faLaptopCode, label: 'Code', className: styles.plum },
  { icon: faBookOpen, label: 'Books', className: styles.lilac },
  { icon: faGamepad, label: 'Games', className: styles.sage },
  { icon: faMitten, label: 'Knitting', className: styles.cream },
];

export default function Hero() {
  return (
    <section id='home' className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <span className='eyebrow'>Full stack developer</span>
          <h1 className={styles.title}>
            Hi, I&apos;m Ellen.
            <br />
            <span className={styles.rotating}>
              I&apos;m a{' '}
              <TypeAnimation
                sequence={[
                  'developer.',
                  2000,
                  'crafter.',
                  2000,
                  'reader.',
                  2000,
                  'baker.',
                  2000,
                ]}
                wrapper='span'
                speed={40}
                repeat={Infinity}
                className={styles.typed}
              />
            </span>
          </h1>
          <p className={styles.lead}>
            I build web apps end to end, from the database to the interface. I
            like to try new things and experiment with different technologies.
          </p>
          <div className={styles.actions}>
            <a href='#projects' className='btn btn-primary'>
              See my work
            </a>
            {heroLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target='_blank'
                rel='noopener noreferrer'
                className='btn btn-ghost'
              >
                <FontAwesomeIcon icon={link.icon} />
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className={styles.mosaic} aria-hidden='true'>
          {tiles.map((tile) => (
            <div
              key={tile.label}
              className={`${styles.tile} ${tile.className}`}
            >
              <FontAwesomeIcon icon={tile.icon} className={styles.tileIcon} />
              <span className={styles.tileLabel}>{tile.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
