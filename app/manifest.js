export default function manifest() {
  return {
    name: 'Dynamic Island Mac',
    short_name: 'Dynamic Island',
    description: 'Bring the Dynamic Island experience to your Mac for free. 100% Free App by The Atom.',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      { src: '/icon-192-v2.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512-v2.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-maskable-512-v2.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
