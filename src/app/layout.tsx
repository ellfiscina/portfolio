// Load Font Awesome's CSS with the page instead of injecting it from client
// JavaScript, so icons are sized correctly on pages with no client components.
import '@fortawesome/fontawesome-svg-core/styles.css';
import './globals.css';

import { config } from '@fortawesome/fontawesome-svg-core';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

config.autoAddCss = false;

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Ellen Fiscina | Portfolio',
  description:
    'Ellen Fiscina, full stack developer and crafter. Projects, skills and how to get in touch.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' data-scroll-behavior='smooth'>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
