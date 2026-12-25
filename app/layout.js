import '@zakisheriff/liquid-glass/styles.css';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  metadataBase: new URL('https://dynamicislandmac.theatom.lk'),
  title: 'Dynamic Island Mac Free Download - by The Atom',
  description: 'Get the best Dynamic Island Mac Free app. Bring the iOS Dynamic Island experience to your macOS for free. Music controls, notifications, timers, and more. 100% Free download by The Atom.',
  keywords: [
    'Dynamic Island Mac',
    'Dynamic Island Mac Free',
    'Dynamic Island Mac Free Download',
    'Dynamic Island for Mac Free',
    'Dynamic Island macOS Free',
    'Free Dynamic Island Mac App',
    'The Atom Dynamic Island',
    'Dynamic Island by The Atom',
    'Dynamic Island Mac by The Atom',
    'Mac Notch App Free',
    'Macbook Dynamic Island Free',
    'macOS Productivity Tools',
    'Free Mac Customization',
    'Free Mac Apps',
  ],
  authors: [{ name: 'The Atom', url: 'https://www.theatom.lk' }],
  openGraph: {
    title: 'Dynamic Island Mac Free Download - by The Atom',
    description: 'Bring the Dynamic Island experience to your Mac for free. 100% Free App by The Atom.',
    url: 'https://dynamicislandmac.theatom.lk',
    siteName: 'Dynamic Island Mac Free by The Atom',
    images: [
      {
        url: '/og-image-v2.png',
        width: 1200,
        height: 630,
        alt: 'Dynamic Island Mac Free Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dynamic Island Mac Free Download - by The Atom',
    description: 'Bring the Dynamic Island experience to your Mac for free. 100% Free App by The Atom.',
    images: ['/og-image-v2.png'],
  },
  robots: {
    index: true,
    follow: true,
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
