import { SITE } from './site';

// Everything is public. AI crawlers are named so it is clear they are welcome too.
const assistants = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'CCBot',
];

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }, { userAgent: assistants, allow: '/' }],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
