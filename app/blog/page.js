import Link from 'next/link';
import FeatureTile from '../components/FeatureTile';
import Footer from '../components/Footer';
import { posts } from './posts';

const title = 'Blog - Dynamic Island Mac by The Atom';
const description = 'Guides and tips for Dynamic Island Mac, the free app that brings the MacBook notch to life.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: { title, description, url: '/blog', images: ['/og-image-v2.png'], type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image-v2.png'] },
};

export default function Blog() {
  return (
    <>
      <main>
        <header className="blog-head">
          <Link href="/" aria-label="Dynamic Island Mac home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-logo" src="/logo.png" alt="" width={256} height={256} />
          </Link>
          <h1>Blog</h1>
        </header>
        <div className="tiles">
          {posts.map(({ slug, title: name, art }) => (
            <FeatureTile key={slug} as="h2" title={name} href={`/blog/${slug}`} {...art} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
