// Renders every icon from the two pieces of artwork in assets/brand:
//   favicon.webp  on a solid backdrop: browser tab, home screen, link previews
//   logo.png      see-through: the logo shown on the page
// Run `npm run icons` after replacing either one; the output is committed.
//
// The empty margin around the artwork is always trimmed first, so the favicon
// fills its square however much padding the export has.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const file = (path) => fileURLToPath(new URL(path, root));
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };

const read = (path) =>
  sharp(file(path)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

/** Bounding box of the pixels `isInk` accepts. */
function bounds({ data, info: { width, height } }, isInk) {
  let left = width, top = height, right = 0, bottom = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (!isInk((y * width + x) * 4)) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

const icon = await read('assets/brand/favicon.webp');
const [r, g, b] = icon.data;
const backdrop = { r, g, b, alpha: 1 };
const iconBox = bounds(icon, (i) =>
  Math.max(
    Math.abs(icon.data[i] - r),
    Math.abs(icon.data[i + 1] - g),
    Math.abs(icon.data[i + 2] - b),
  ) > 20);

/** The favicon artwork cropped so the mark's longest side covers `scale` of the square. */
async function square(size, scale) {
  const side = Math.round(Math.max(iconBox.width, iconBox.height) / scale);
  const padded = await sharp(file('assets/brand/favicon.webp'))
    .extend({ top: side, bottom: side, left: side, right: side, background: backdrop })
    .png()
    .toBuffer();
  return sharp(padded)
    .extract({
      left: Math.round(side + iconBox.left + iconBox.width / 2 - side / 2),
      top: Math.round(side + iconBox.top + iconBox.height / 2 - side / 2),
      width: side,
      height: side,
    })
    .resize(size, size, { kernel: 'lanczos3' })
    .ensureAlpha() // Next.js only reads RGBA images inside an .ico
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** The see-through logo, trimmed edge to edge on a transparent square. */
async function logo(size) {
  const art = await read('assets/brand/logo.png');
  const { data, info } = art;
  // Drop the faint haze left over from the background removal.
  for (let i = 3; i < data.length; i += 4) if (data[i] < 24) data[i] = 0;
  const cut = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract(bounds(art, (i) => data[i + 3] > 40))
    .png()
    .toBuffer();
  return sharp(cut)
    .resize(size, size, { fit: 'contain', background: CLEAR, kernel: 'lanczos3' })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** Wraps PNGs in an ICO container. */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map((image) => image.png)]);
}

async function save(path, buffer) {
  await writeFile(file(path), buffer);
  console.log(`${path}  ${buffer.length} bytes`);
}

// Browser tabs are tiny, so the mark runs almost edge to edge there.
await save('app/icon.png', await square(192, 0.96));
await save(
  'app/favicon.ico',
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, png: await square(size, 0.96) })))),
);
await save('app/apple-icon.png', await square(180, 0.8));
await save('public/icon-192-v2.png', await square(192, 0.8));
await save('public/icon-512-v2.png', await square(512, 0.8));
// Launchers crop maskable icons to a circle, so the mark stays in the safe zone.
await save('public/icon-maskable-512-v2.png', await square(512, 0.64));

const card = await sharp({ create: { width: 1200, height: 630, channels: 4, background: backdrop } })
  .composite([{ input: await square(630, 0.64), gravity: 'centre' }])
  .png({ compressionLevel: 9 })
  .toBuffer();
await save('public/og-image-v2.png', card);

await save('public/logo.png', await logo(256));
