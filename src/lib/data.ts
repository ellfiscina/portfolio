import type { StaticImageData } from 'next/image';

import baking from '@/assets/baking.png';
import gaming from '@/assets/gaming.png';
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
import knitting from '@/assets/knitting.png';
import reading from '@/assets/reading.png';

export interface AboutItem {
  label: string;
  value: string;
}

export interface NamedImage {
  name: string;
  image: StaticImageData;
}

function getAge(birthdate: Date): number {
  const age = new Date(Date.now() - birthdate.getTime());
  return Math.abs(age.getUTCFullYear() - 1970);
}

export function getAbout(): AboutItem[] {
  return [
    { label: 'Name', value: 'Ellen Fiscina' },
    { label: 'Age', value: `${getAge(new Date(1993, 3, 20))} years old` },
    { label: 'Phone', value: '+46 76-011-0358' },
    { label: 'Email', value: 'ellfiscina@gmail.com' },
  ];
}

export const skillIcons: NamedImage[] = [
  { name: 'python', image: python },
  { name: 'react', image: react },
  { name: 'django', image: django },
  { name: 'javascript', image: javascript },
  { name: 'typescript', image: typescript },
  { name: 'html-5', image: html5 },
  { name: 'css', image: css },
  { name: 'ruby', image: ruby },
  { name: 'swift', image: swift },
  { name: 'c', image: cIcon },
  { name: 'cplus', image: cPlus },
  { name: 'c-sharp', image: cSharp },
  { name: 'github', image: github },
  { name: 'postgresql', image: postgresql },
  { name: 'gnu-bash', image: gnuBash },
];

export const hobbies: NamedImage[] = [
  { name: 'reading', image: reading },
  { name: 'gaming', image: gaming },
  { name: 'baking', image: baking },
  { name: 'knitting', image: knitting },
];
