import styles from './nav.module.css';

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  return (
    <header className={styles.header}>
      <nav className={`container ${styles.nav}`} aria-label='Main'>
        <a href='#home' className={styles.brand}>
          <span className={styles.dot} aria-hidden='true' />
          Ellen Fiscina
        </a>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
