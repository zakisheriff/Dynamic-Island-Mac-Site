import '@zakisheriff/liquid-glass/styles.css';
import './globals.css';
import { ATOM } from './components/links';
import { NAME, SITE } from './site';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  metadataBase: new URL(SITE),
  applicationName: NAME,
  authors: [{ name: 'The Atom', url: ATOM }],
  creator: 'The Atom',
  publisher: 'The Atom',
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
