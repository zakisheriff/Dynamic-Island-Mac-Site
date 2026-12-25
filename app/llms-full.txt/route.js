import { posts } from '../blog/posts';
import { questions } from '../faq/questions';
import { NAME, SITE, SUMMARY } from '../site';

export const dynamic = 'force-static';

const block = (part) => {
  if (Array.isArray(part)) return part.map((item, i) => `${i + 1}. ${item}`).join('\n');
  return part.replace(/^## /, '### ');
};

export function GET() {
  const faq = questions.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n');
  const guides = posts.map(({ slug, title, body }) =>
    `## ${title}\n\nSource: ${SITE}/blog/${slug}\n\n${body.map(block).join('\n\n')}`).join('\n\n');
  return new Response(`# ${NAME}\n\n> ${SUMMARY}\n\n## FAQ\n\n${faq}\n\n${guides}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
