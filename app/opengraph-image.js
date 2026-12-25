import { shareImage, size } from './components/share-image';

export { size };
export const contentType = 'image/png';
export const alt = 'Dynamic Island Mac by The Atom';

export default function Image() {
  return shareImage('Dynamic Island Mac by The Atom');
}
