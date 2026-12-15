'use client';

import './banner.css';

import Image from 'next/image';
import { useRef } from 'react';
import { TypeAnimation } from 'react-type-animation';

import me2 from '@/assets/me2.jpg';

const CURSOR_CLASS_NAME = 'custom-type-animation-cursor';
const GREETING = `Hi, I'm Ellen!
            Full Stack Developer`;

export default function Banner() {
  const ref = useRef<HTMLHeadingElement>(null);

  const showCursorAnimation = (show: boolean) => {
    ref.current?.classList.toggle(CURSOR_CLASS_NAME, show);
  };

  return (
    <div className='Banner' id='home'>
      <TypeAnimation
        ref={ref}
        cursor={false}
        className={`Banner-title ${CURSOR_CLASS_NAME}`}
        sequence={[
          () => showCursorAnimation(true),
          GREETING,
          1000,
          () => showCursorAnimation(false),
          GREETING,
        ]}
        wrapper='h1'
        style={{
          whiteSpace: 'pre-line',
          display: 'block',
          paddingTop: '12rem',
        }}
      />
      <Image
        src={me2}
        className='Banner-image'
        alt='Ellen Fiscina'
        priority
        sizes='50vw'
      />
    </div>
  );
}
