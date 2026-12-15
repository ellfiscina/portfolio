import './footer.css';

import {
  faGithub,
  faGoodreads,
  faInstagram,
  faLinkedinIn,
} from '@fortawesome/free-brands-svg-icons';
import { faCode } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const links = [
  {
    href: 'https://www.linkedin.com/in/ellen-fiscina-43043a162/',
    icon: faLinkedinIn,
    label: 'LinkedIn',
  },
  { href: 'https://github.com/ellfiscina', icon: faGithub, label: 'GitHub' },
  {
    href: 'https://profile.codersrank.io/user/ellfiscina',
    icon: faCode,
    label: 'CodersRank',
  },
  {
    href: 'https://www.instagram.com/ellfiscina/',
    icon: faInstagram,
    label: 'Instagram',
  },
  {
    href: 'https://www.goodreads.com/user/show/72451233-ellen-fiscina',
    icon: faGoodreads,
    label: 'Goodreads',
  },
];

export default function Footer() {
  return (
    <div className='HomePage-footer'>
      <div className='Footer'>
        <div className='Footer-flaticon'>
          Icons made by{' '}
          <a
            href='https://www.flaticon.com/authors/smashicons'
            title='Smashicons'
          >
            Smashicons
          </a>
        </div>
        <div className='Footer-links'>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={link.label}
            >
              <FontAwesomeIcon widthAuto icon={link.icon} size='lg' />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
