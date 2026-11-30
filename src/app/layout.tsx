import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteShell } from '../components/layout/SiteShell';
import '../index.css';
import { fontVariables } from './fonts';

const description =
  'Freelance fullstack developer based in Stockholm, open to junior roles from summer 2027. Selected work, background, and how to reach me.';

export const metadata: Metadata = {
  title: {
    default: 'Alexander Tjernström · Fullstack Developer',
    template: '%s · Alexander Tjernström',
  },
  description:
    'Alexander Tjernström, a freelance fullstack developer based in Stockholm, open to junior roles from summer 2027. Selected work, background, and how to reach me.',
  openGraph: {
    type: 'website',
    title: 'Alexander Tjernström',
    description,
    siteName: 'Alexander Tjernström',
  },
  twitter: {
    card: 'summary',
    title: 'Alexander Tjernström',
    description,
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  colorScheme: 'dark light',
};

// The theme follows the visitor's system preference unless they have picked
// one with the toggle (saved as 'theme-choice'). Runs before first paint so
// there's no flash of the wrong theme on load.
const themeScript = `try {
  var choice = localStorage.getItem('theme-choice');
  var dark = choice
    ? choice === 'dark'
    : window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark', dark);
} catch (e) {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The inline script sets the theme class before React hydrates.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
