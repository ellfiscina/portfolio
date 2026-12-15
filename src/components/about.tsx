import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';

import { type Fact, hobbies, skills } from '@/lib/data';

import styles from './about.module.css';

export default function About({ facts }: { facts: Fact[] }) {
  return (
    <section id='about' className={`section ${styles.about}`}>
      <div className={`container ${styles.grid}`}>
        <div>
          <span className='eyebrow'>About me</span>
          <h2 className='section-title'>
            Developer by trade, crafter at heart.
          </h2>
          <p className='section-lead'>
            I&apos;m a full stack developer and a crafter. I like to try new
            things and experiment with different technologies, and a lot of what
            I build starts with my own hobbies.
          </p>

          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt>{fact.label}</dt>
                <dd>
                  {fact.href ? (
                    <a href={fact.href}>{fact.value}</a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.panel}>
          <h3 className={styles.heading}>Skills</h3>
          <ul className={styles.chips}>
            {skills.map((skill) => (
              <li key={skill.name} className={styles.chip}>
                <Image src={skill.image} alt='' width={20} height={20} />
                {skill.name}
              </li>
            ))}
          </ul>

          <h3 className={styles.heading}>Hobbies</h3>
          <ul className={styles.chips}>
            {hobbies.map((hobby) => (
              <li key={hobby.name} className={styles.chip}>
                <FontAwesomeIcon
                  icon={hobby.icon}
                  className={styles.hobbyIcon}
                />
                {hobby.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
