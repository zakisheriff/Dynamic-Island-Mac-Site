import Link from 'next/link';
import Island from './Island';
import MacBook from './MacBook';

export function Art({ view, mac }) {
  return (
    <div className="feature-art">
      {mac ? <MacBook view={view} /> : <div aria-hidden="true"><Island view={view} floating /></div>}
    </div>
  );
}

/** A grey tile with a title and an island. Pass href to make all of it a link. */
export default function FeatureTile({ title, view, mac, href, as: Heading = 'h3' }) {
  const inside = <><Heading>{title}</Heading><Art view={view} mac={mac} /></>;
  return href
    ? <Link className="tile feature" href={href}>{inside}</Link>
    : <article className="tile feature">{inside}</article>;
}
