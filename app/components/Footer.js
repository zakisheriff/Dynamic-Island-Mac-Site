import Link from 'next/link';
import { ATOM, DMG, LIQUID_GLASS } from './links';

const out = { target: '_blank', rel: 'noopener noreferrer' };

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-cols">
          <div>
            <h3>Dynamic Island</h3>
            <a {...DMG}>Download</a>
            <Link href="/#features">Features</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/faq">FAQ</Link>
          </div>
          <div>
            <h3>The Atom</h3>
            <a href={ATOM} {...out}>The Atom</a>
            <a href="mailto:connect.theatom@gmail.com">Contact</a>
          </div>
          <div>
            <h3>Legal</h3>
            <a href={`${ATOM}/privacy`} {...out}>Privacy</a>
            <a href={`${ATOM}/terms`} {...out}>Terms</a>
          </div>
        </div>
        <div className="footer-legal">
          <p>© {new Date().getFullYear()} The Atom</p>
          <p>Built with <a href={LIQUID_GLASS} {...out}>Liquid Glass by The Atom</a></p>
        </div>
      </div>
    </footer>
  );
}
