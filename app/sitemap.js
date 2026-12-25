import { posts } from './blog/posts';
import { PUBLISHED, SITE } from './site';

export default function sitemap() {
  return ['', '/blog', '/faq', ...posts.map(({ slug }) => `/blog/${slug}`)]
    .map((path) => ({ url: `${SITE}${path}`, lastModified: PUBLISHED }));
}
