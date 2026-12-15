'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';

import splash from '@/assets/bg-1.png';
import portrait from '@/assets/me2.jpg';
import { socialLinks } from '@/lib/data';

import styles from './hero.module.css';

const heroLinks = socialLinks.filter((link) =>
  ['GitHub', 'LinkedIn'].includes(link.label),
);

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
        <div className={styles.visual}>
          <Image
            src={splash}
            alt=''
            aria-hidden='true'
            className={styles.splash}
            priority
          />
          <div className={styles.portrait}>
            <Image
              src={portrait}
              alt='Ellen Fiscina'
              priority
              sizes='(min-width: 900px) 440px, 80vw'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
