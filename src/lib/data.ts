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
  faPalette,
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
import paintGuide from '@/assets/prototypes/paint-guide.png';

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
  /** Text for the card's button, e.g. "Open in Figma". */
  linkLabel: string;
  /** Screenshot for the card; without one, the card shows `icon`. */
  image?: StaticImageData;
  icon: IconDefinition;
  date?: string;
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
      'A to-be-read list with Google sign-in. Add one book or paste a batch of ISBNs, and the details and covers come from Open Library. Drag books into order or sort the list, keep series together, undo a removal, and let the app pick your next read.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'NextAuth'],
    url: 'https://tbr-sorter.vercel.app',
    repo: 'https://github.com/ellfiscina/tbr-sorter',
    icon: faBookOpen,
  },
  {
    title: 'Thread Stash',
    tagline: 'Your thread stash, beautifully organised',
    description:
      'An inventory of embroidery floss, organised by brand. Track the threads each project uses, work out how much fabric a design needs from its stitch count, and estimate how many skeins it will take.',
    tags: ['Next.js', 'TypeScript', 'Bootstrap', 'Sass', 'PostgreSQL'],
    url: 'https://thread-stash-phi.vercel.app',
    repo: 'https://github.com/ellfiscina/thread-stash',
    icon: faScissors,
  },
  {
    title: 'Paint Guide',
    tagline: 'Paint from any photo',
    description:
      'Add a reference photo and it opens in one studio screen: crop it, turn it into a sketch with a grid, or simplify it into flat blocks of colour. Every colour comes with a mixing recipe for the paints you own. The image processing runs in the browser with classic algorithms, so photos never leave the device, and it works offline on a tablet.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Web Workers', 'Vitest'],
    url: 'https://painting-guide-hazel.vercel.app',
    repo: 'https://github.com/ellfiscina/painting-guide',
    icon: faPalette,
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
    title: 'Paint Guide',
    tagline: 'Paint from any photo',
    description:
      'The first design for a tablet app that turns any photo into a painting plan: pick your medium, level of detail and paints, get a palette with a mixing recipe for every colour, then follow the painting step by step. It has since become a real app, Paint Guide, which keeps the palette and recipes but trades the step-by-step walkthrough for a single studio screen.',
    tags: ['Figma', 'Product design', 'Tablet'],
    url: 'https://www.figma.com/design/m99FuJWvoeqhuS2K0uh1ch',
    linkLabel: 'Open in Figma',
    image: paintGuide,
    icon: faPalette,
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
