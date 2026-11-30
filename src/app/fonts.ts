import { Geist, Geist_Mono, Inter, Sora } from 'next/font/google';

/**
 * The site's four typefaces, downloaded at build time and served from the
 * site itself. Each sets a CSS variable on <html> that the @theme font
 * tokens in index.css point to.
 */
const inter = Inter({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-inter',
  display: 'swap',
});

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-geist-mono',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  weight: ['200', '300', '400'],
  variable: '--font-sora',
  display: 'swap',
});

export const fontVariables = [inter, geist, geistMono, sora].map((f) => f.variable).join(' ');
