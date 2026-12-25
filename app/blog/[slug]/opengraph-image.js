import { shareImage, size } from '../../components/share-image';
import { findPost, posts } from '../posts';

export { size };
export const contentType = 'image/png';
export const alt = 'Dynamic Island Mac Blog';
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export default async function Image({ params }) {
  return shareImage(findPost((await params).slug).title);
}
