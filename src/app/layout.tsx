import type { Metadata } from 'next';
import { Fraunces, Work_Sans, Space_Mono } from 'next/font/google';
import './globals.css';
import { LangProvider } from './context/LangContext';

const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-work-sans',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rincawani Sidabalok — Custom-Made Fashion Atelier',
  description:
    'Made-to-measure bridal wear, kebaya and occasion pieces by Rincawani Sidabalok — cut and fitted by hand for every client\'s own measurements. Based in Medan, Indonesia.',
  keywords: ['fashion designer', 'custom-made', 'bridal wear', 'kebaya', 'Medan', 'Indonesia', 'dressmaker'],
  authors: [{ name: 'Rincawani Sidabalok' }],
  openGraph: {
    title: 'Rincawani Sidabalok — Custom-Made Fashion Atelier',
    description: 'Made-to-measure bridal wear, kebaya and occasion pieces. Based in Medan, Indonesia.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${workSans.variable} ${spaceMono.variable}`}
        style={{
          fontFamily: 'var(--font-work-sans), sans-serif',
        }}
      >
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
