import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { EMAIL, socialLinks } from '@/lib/data';

import styles from './contact.module.css';

export default function Contact() {
  return (
    <footer id='contact' className={styles.footer}>
      <div className='container'>
        <div className={styles.cta}>
          <span className='eyebrow'>Contact</span>
          <h2 className={styles.title}>Let&apos;s build something together.</h2>
          <p className={styles.lead}>
            Have a project in mind or just want to say hi? My inbox is open.
          </p>
          <a href={`mailto:${EMAIL}`} className='btn btn-primary'>
            <FontAwesomeIcon icon={faEnvelope} />
            {EMAIL}
          </a>
        </div>
        <div className={styles.bottom}>
          <ul className={styles.social}>
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={link.label}
                  title={link.label}
                >
                  <FontAwesomeIcon icon={link.icon} />
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.credits}>
            Icons by{' '}
            <a
              href='https://www.flaticon.com/authors/smashicons'
              target='_blank'
              rel='noopener noreferrer'
            >
              Smashicons
            </a>{' '}
            and{' '}
            <a
              href='https://www.freepik.com/'
              target='_blank'
              rel='noopener noreferrer'
            >
              Freepik
            </a>{' '}
            from Flaticon.
          </p>
        </div>
      </div>
    </footer>
  );
}
