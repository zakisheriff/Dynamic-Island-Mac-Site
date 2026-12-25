import { posts } from '../blog/posts';
import { FEATURES, NAME, REPO, REQUIREMENTS, SITE, SUMMARY } from '../site';
import { ATOM } from '../components/links';

export const dynamic = 'force-static';

export function GET() {
  return new Response(`# ${NAME}

> ${SUMMARY}

- Price: free, with no trial, subscription or paid tier
- Requires: ${REQUIREMENTS}
- Version: 1.0
- Made by: The Atom (${ATOM}), founded by Zaki Sheriff. Not affiliated with Apple.

## Features

${FEATURES.map((feature) => `- ${feature}`).join('\n')}

## Pages

- [Home and download](${SITE}): Download the app
- [FAQ](${SITE}/faq): Price, supported Macs, installing, permissions and shortcuts
- [Blog](${SITE}/blog): All guides

## Guides

${posts.map(({ slug, title, description }) => `- [${title}](${SITE}/blog/${slug}): ${description}`).join('\n')}

## Optional

- [Full text of every guide](${SITE}/llms-full.txt)
- [Website source](${REPO})
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
