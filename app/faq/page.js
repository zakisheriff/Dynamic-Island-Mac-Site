import Link from 'next/link';
import DownloadButton from '../components/DownloadButton';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import { breadcrumbs, organization, pageMeta, SITE } from '../site';
import { questions } from './questions';

export const metadata = pageMeta({
  title: 'FAQ - Dynamic Island Mac by The Atom',
  description: 'Answers about Dynamic Island Mac: price, supported Macs, installing, permissions, music apps and shortcuts.',
  path: '/faq',
});

const graph = [
  organization,
  breadcrumbs(['FAQ', '/faq']),
  {
    '@type': 'FAQPage',
    '@id': `${SITE}/faq`,
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  },
];

export default function Faq() {
  return (
    <>
      <JsonLd graph={graph} />
      <main>
        <header className="blog-head">
          <Link href="/" aria-label="Dynamic Island Mac home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-logo" src="/logo.png" alt="" width={256} height={256} />
          </Link>
          <h1>Questions? Answers.</h1>
        </header>
        <div className="post-body faq">
          {questions.map(({ question, answer }) => (
            <section key={question}>
              <h2>{question}</h2>
              <p>{answer}</p>
            </section>
          ))}
          <DownloadButton />
        </div>
      </main>
      <Footer />
    </>
  );
}
