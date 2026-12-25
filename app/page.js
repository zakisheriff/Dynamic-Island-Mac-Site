import Hero from './components/Hero';
import Features from './components/Features';
import Download from './components/Download';
import Footer from './components/Footer';
import JsonLd from './components/JsonLd';
import { application, organization, pageMeta, website } from './site';

export const metadata = pageMeta({
  title: 'Dynamic Island Mac Free Download - Notch App by The Atom',
  description: 'Free Dynamic Island for Mac. Control music, hold files, see your calendar and check volume from the MacBook notch. For Apple silicon on macOS 14 or later.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <JsonLd graph={[organization, website, application]} />
      <main>
        <Hero />
        <Features />
        <Download />
      </main>
      <Footer />
    </>
  );
}
