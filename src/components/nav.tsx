import Link from 'next/link';

import styles from './nav.module.css';

const links = [
  { href: '/#projects', label: 'Projects' },
  { href: '/prototypes', label: 'Prototypes' },
  { href: '/#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  return (
    <header className={styles.header}>
      <nav className={`container ${styles.nav}`} aria-label='Main'>
        <Link href='/' className={styles.brand}>
          <span className={styles.dot} aria-hidden='true' />
          Ellen Fiscina
        </Link>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
