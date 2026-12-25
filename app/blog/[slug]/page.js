import Link from 'next/link';
import { notFound } from 'next/navigation';
import DownloadButton from '../../components/DownloadButton';
import FeatureTile, { Art } from '../../components/FeatureTile';
import Footer from '../../components/Footer';
import { ATOM } from '../../components/links';
import { findPost, posts } from '../posts';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const post = findPost((await params).slug);
  if (!post) return {};
  const { slug, title, description } = post;
  const url = `/blog/${slug}`;
  return {
    title: `${title} - Dynamic Island Mac`,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ['/og-image-v2.png'], type: 'article' },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image-v2.png'] },
  };
}

const rich = (text) =>
  text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

function Block({ block }) {
  if (Array.isArray(block)) return <ol>{block.map((item) => <li key={item}>{rich(item)}</li>)}</ol>;
  if (block.startsWith('## ')) return <h2>{block.slice(3)}</h2>;
  return <p>{rich(block)}</p>;
}

export default async function Post({ params }) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const at = posts.indexOf(post);
  const next = [1, 2].map((step) => posts[(at + step) % posts.length]);
  const author = { '@type': 'Organization', name: 'The Atom', url: ATOM };
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: `https://dynamicislandmac.theatom.lk/blog/${post.slug}`,
    image: 'https://dynamicislandmac.theatom.lk/og-image-v2.png',
    author,
    publisher: author,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main>
        <article>
          <header className="blog-head">
            <Link href="/blog" aria-label="All blog posts">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="hero-logo" src="/logo.png" alt="" width={256} height={256} />
            </Link>
            <h1>{post.title}</h1>
          </header>
          <div className="tile post-art"><Art {...post.art} /></div>
          <div className="post-body">
            {post.body.map((block, i) => <Block key={i} block={block} />)}
            <DownloadButton />
          </div>
        </article>
        <nav className="tiles" aria-label="More posts">
          {next.map(({ slug, title, art }) => (
            <FeatureTile key={slug} as="h2" title={title} href={`/blog/${slug}`} {...art} />
          ))}
        </nav>
      </main>
      <Footer />
    </>
  );
}
