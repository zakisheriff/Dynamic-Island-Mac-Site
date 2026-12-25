import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };

/** The card shown when a page is shared: the logo with the page title under it. */
export async function shareImage(title) {
  const logo = await readFile(join(process.cwd(), 'public/logo.png'), 'base64');
  return new ImageResponse(
    (
      <div style={{
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: 80, background: '#f5f5f7', color: '#1d1d1f', textAlign: 'center',
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo}`} width={200} height={200} alt="" />
        <div style={{ marginTop: 40, fontSize: 76, lineHeight: 1.1, letterSpacing: '-0.03em', maxWidth: 1000, textWrap: 'balance' }}>{title}</div>
      </div>
    ),
    size,
  );
}
