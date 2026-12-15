import './globals.css';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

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
