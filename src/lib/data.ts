import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faGithub,
  faGoodreads,
  faInstagram,
  faLinkedinIn,
} from '@fortawesome/free-brands-svg-icons';
import {
  faBookOpen,
  faCakeCandles,
  faCode,
  faGamepad,
  faMitten,
  faPaintbrush,
  faPenNib,
  faScissors,
} from '@fortawesome/free-solid-svg-icons';
import type { StaticImageData } from 'next/image';

import emotion from '@/assets/emotion.png';
import exlibris from '@/assets/exlibris2.png';
import cIcon from '@/assets/icons/c.png';
import cSharp from '@/assets/icons/c-sharp.png';
import cPlus from '@/assets/icons/cplus.png';
import css from '@/assets/icons/css.png';
import django from '@/assets/icons/django.png';
import github from '@/assets/icons/github.png';
import gnuBash from '@/assets/icons/gnu-bash.png';
import html5 from '@/assets/icons/html-5.png';
import javascript from '@/assets/icons/javascript.png';
import postgresql from '@/assets/icons/postgresql.png';
import python from '@/assets/icons/python.png';
import react from '@/assets/icons/react.png';
import ruby from '@/assets/icons/ruby.png';
import swift from '@/assets/icons/swift.png';
import typescript from '@/assets/icons/typescript.png';
import interage from '@/assets/interage.png';

export interface Fact {
  label: string;
  value: string;
  href?: string;
}

export interface NamedImage {
  name: string;
  image: StaticImageData;
}

export interface Hobby {
  name: string;
  icon: IconDefinition;
}

export interface FeaturedProject {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  url: string;
  repo: string;
  icon: IconDefinition;
}

export interface EarlierProject {
  title: string;
  description: string;
  tags: string[];
  image: StaticImageData;
}

export interface Prototype {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  url: string;
  date: string;
  icon: IconDefinition;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconDefinition;
}

export const EMAIL = 'ellfiscina@gmail.com';

function getAge(birthdate: Date): number {
  const age = new Date(Date.now() - birthdate.getTime());
  return Math.abs(age.getUTCFullYear() - 1970);
}

export function getFacts(): Fact[] {
  return [
    { label: 'Name', value: 'Ellen Fiscina' },
    { label: 'Age', value: `${getAge(new Date(1993, 3, 20))} years old` },
    { label: 'Phone', value: '+46 76-011-0358', href: 'tel:+46760110358' },
    { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  ];
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: 'TBR Sorter',
    tagline: 'Find your next read',
    description:
      'A to-be-read queue with Google sign-in. Add books, drag them into order, or let the app pick your next read at random. Covers come from Open Library.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'NextAuth'],
    url: 'https://tbr-sorter.vercel.app',
    repo: 'https://github.com/ellfiscina/tbr-sorter',
    icon: faBookOpen,
  },
  {
    title: 'Thread Stash',
    tagline: 'Control your stash of embroidery floss',
    description:
      'Browse floss by collection, track the threads each embroidery project needs, and work out fabric size and skein usage with built-in calculators.',
    tags: ['Next.js', 'TypeScript', 'Bootstrap', 'Sass', 'PostgreSQL'],
    url: 'https://thread-stash-phi.vercel.app',
    repo: 'https://github.com/ellfiscina/thread-stash',
    icon: faScissors,
  },
];

export const earlierProjects: EarlierProject[] = [
  {
    title: 'ExLibris',
    description:
      'A personal library organizer. Books are organized in shelves (read, to read, reading, owned and wish list), with lists of authors and editors and graphs of reading habits.',
    tags: ['Ruby on Rails', 'JavaScript', 'PostgreSQL'],
    image: exlibris,
  },
  {
    title: 'Emotion.ly',
    description:
      'Emotion and sentiment analysis of a book using NLP, with the results shown in a variety of graphs.',
    tags: ['Python', 'Django', 'D3.js'],
    image: emotion,
  },
  {
    title: "Company's website",
    description: 'Landing page for a company I worked for as an intern.',
    tags: ['HTML', 'Sass', 'jQuery'],
    image: interage,
  },
];

export const skills: NamedImage[] = [
  { name: 'Python', image: python },
  { name: 'React', image: react },
  { name: 'Django', image: django },
  { name: 'JavaScript', image: javascript },
  { name: 'TypeScript', image: typescript },
  { name: 'HTML', image: html5 },
  { name: 'CSS', image: css },
  { name: 'Ruby', image: ruby },
  { name: 'Swift', image: swift },
  { name: 'C', image: cIcon },
  { name: 'C++', image: cPlus },
  { name: 'C#', image: cSharp },
  { name: 'GitHub', image: github },
  { name: 'PostgreSQL', image: postgresql },
  { name: 'Bash', image: gnuBash },
];

export const hobbies: Hobby[] = [
  { name: 'Reading', icon: faBookOpen },
  { name: 'Gaming', icon: faGamepad },
  { name: 'Baking', icon: faCakeCandles },
  { name: 'Knitting', icon: faMitten },
  { name: 'Embroidery', icon: faScissors },
  { name: 'Painting', icon: faPaintbrush },
];

// Newest first. Add an entry here to list a new prototype on /prototypes.
export const prototypes: Prototype[] = [
  {
    title: 'Skrivövning',
    tagline: 'Swedish writing practice',
    description:
      'Generates a C1-level Swedish writing task (opinion piece, discussion, formal email or reflection) with a grammar focus and a suggested structure. Counts words against a 150–200 target, saves the draft as you type, and copies the text with a feedback prompt ready to paste into a chat.',
    tags: ['HTML', 'CSS', 'JavaScript', 'In Swedish'],
    url: 'https://claude.ai/artifact/5QFvqnbYw8rxMgdswWfcYg',
    date: 'November 2026',
    icon: faPenNib,
  },
];

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/ellfiscina', icon: faGithub },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ellen-fiscina-43043a162/',
    icon: faLinkedinIn,
  },
  {
    label: 'CodersRank',
    href: 'https://profile.codersrank.io/user/ellfiscina',
    icon: faCode,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/ellfiscina/',
    icon: faInstagram,
  },
  {
    label: 'Goodreads',
    href: 'https://www.goodreads.com/user/show/72451233-ellen-fiscina',
    icon: faGoodreads,
  },
];
