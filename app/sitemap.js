import { posts } from './blog/posts';

const site = 'https://dynamicislandmac.theatom.lk';

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: site, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${site}/blog`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    ...posts.map(({ slug }) => ({
      url: `${site}/blog/${slug}`, lastModified, changeFrequency: 'yearly', priority: 0.6,
    })),
  ];
}
