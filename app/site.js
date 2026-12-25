import { ATOM, DMG } from './components/links';

// The one address search engines and AI assistants should know.
export const SITE = 'https://dynamicislandmac.theatom.lk';
export const NAME = 'Dynamic Island Mac';
export const PUBLISHED = '2026-12-26';
export const REPO = 'https://github.com/zakisheriff/Dynamic-Island-Mac-Site';

export const SUMMARY =
  'Dynamic Island Mac is a free macOS app by The Atom that turns the MacBook notch into a place for music controls, a file shelf, your calendar, a camera mirror, and volume and brightness levels.';

export const REQUIREMENTS = 'macOS 14 Sonoma or later on a Mac with Apple silicon (M1 or newer)';

// Checked against the Mac app's source. Keep it to what the app really does.
export const FEATURES = [
  'Music controls for Apple Music, Spotify and YouTube Music, with album art and optional lyrics',
  'A file shelf with drag and drop, AirDrop and quick image actions',
  'Calendar events in the notch',
  'Volume, screen brightness and keyboard brightness levels in the notch',
  'A camera mirror for checking yourself before a call',
  'Trackpad gestures and keyboard shortcuts',
  'Support for Macs and external displays without a notch',
];

const ORG = { '@id': `${ATOM}/#organization` };

export const organization = {
  '@type': 'Organization',
  ...ORG,
  name: 'The Atom',
  url: ATOM,
  founder: { '@type': 'Person', name: 'Zaki Sheriff' },
};

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: NAME,
  alternateName: ['Dynamic Island for Mac', 'Dynamic Island Mac by The Atom'],
  url: SITE,
  inLanguage: 'en',
  publisher: ORG,
};

export const application = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE}/#app`,
  name: NAME,
  alternateName: 'Dynamic Island by The Atom',
  description: SUMMARY,
  url: SITE,
  image: `${SITE}/icon-512-v2.png`,
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'macOS 14 or later',
  processorRequirements: 'Apple silicon',
  softwareVersion: '1.0',
  downloadUrl: `${SITE}${DMG.href}`,
  featureList: FEATURES,
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
  author: ORG,
  publisher: ORG,
};

export const breadcrumbs = (...trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [[NAME, ''], ...trail].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: `${SITE}${path}`,
  })),
});

/** Page metadata with a canonical address and matching share cards. */
export function pageMeta({ title, description, path, type = 'website', share = title, ...more }) {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { 'application/rss+xml': [{ url: '/feed.xml', title: `${NAME} Blog` }] },
    },
    openGraph: { title: share, description, url: path, siteName: NAME, locale: 'en_US', type, ...more },
    twitter: { card: 'summary_large_image', title: share, description },
  };
}
