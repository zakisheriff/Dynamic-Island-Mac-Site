import { posts } from '../blog/posts';
import { NAME, PUBLISHED, SITE } from '../site';

export const dynamic = 'force-static';

const safe = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const date = new Date(PUBLISHED).toUTCString();
  const items = posts.map(({ slug, title, description }) => `
    <item>
      <title>${safe(title)}</title>
      <link>${SITE}/blog/${slug}</link>
      <guid>${SITE}/blog/${slug}</guid>
      <description>${safe(description)}</description>
      <pubDate>${date}</pubDate>
    </item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${NAME} Blog</title>
    <link>${SITE}/blog</link>
    <description>Guides and tips for ${NAME}.</description>
    <language>en</language>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>${items}
  </channel>
</rss>
`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
