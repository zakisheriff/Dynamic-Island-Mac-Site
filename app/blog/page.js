import Link from 'next/link';
import FeatureTile from '../components/FeatureTile';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import { breadcrumbs, organization, pageMeta, SITE } from '../site';
import { posts } from './posts';

export const metadata = pageMeta({
  title: 'Blog - Dynamic Island Mac by The Atom',
  description: 'Guides and tips for Dynamic Island Mac, the free app that brings the MacBook notch to life.',
  path: '/blog',
});

const graph = [
  organization,
  breadcrumbs(['Blog', '/blog']),
  {
    '@type': 'Blog',
    '@id': `${SITE}/blog`,
    name: 'Dynamic Island Mac Blog',
    publisher: { '@id': organization['@id'] },
    blogPost: posts.map(({ slug, title }) => ({ '@type': 'BlogPosting', headline: title, url: `${SITE}/blog/${slug}` })),
  },
];

export default function Blog() {
  return (
    <>
      <JsonLd graph={graph} />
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
