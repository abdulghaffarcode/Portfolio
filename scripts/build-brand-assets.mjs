/**
 * One-off asset builder for the portfolio.
 *
 * Produces:
 *  - public/textures/*.png : 512x512 sphere textures for the 3D tech stack
 *  - public/og-image.png   : 1200x630 social sharing image
 *  - public/icons/*.png    : app icons from the AG monogram
 *
 * Logo sources come from the local reference folders (they are not part of the
 * built site). The generated files are committed, so this script is only needed
 * when the logo set changes.
 *
 * Run: node scripts/build-brand-assets.mjs
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const refs = path.join(root, '..');
const services = path.join(refs, 'Portfolio', 'public', 'Services');
const logos = path.join(refs, 'Animated_Portfolio', 'public', 'logos');

const CREAM = '#EFE9DD';

const sources = [
  { key: 'typescript', file: path.join(services, 'typescript.svg') },
  { key: 'react', file: path.join(services, 'react.png') },
  { key: 'nextjs', file: path.join(services, 'next.webp') },
  { key: 'nodejs', file: path.join(services, 'node.png') },
  { key: 'express', file: path.join(services, 'express.png') },
  { key: 'postgresql', file: path.join(logos, 'postgresql-original.svg') },
  { key: 'socketio', file: path.join(services, 'socketio.svg') },
  { key: 'tailwindcss', file: path.join(services, 'tailwind.png') },
  { key: 'git', file: path.join(services, 'git.png') },
  { key: 'cloudinary', file: path.join(services, 'cloudinary.svg') },
];

async function buildTexture({ key, file }) {
  const logo = await sharp(file, { density: 400 })
    .resize(248, 248, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const backdrop = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
      <defs>
        <radialGradient id="g" cx="40%" cy="32%" r="78%">
          <stop offset="0%" stop-color="#FCFAF5"/>
          <stop offset="70%" stop-color="${CREAM}"/>
          <stop offset="100%" stop-color="#DED5C5"/>
        </radialGradient>
      </defs>
      <circle cx="256" cy="256" r="238" fill="url(#g)"/>
      <circle cx="256" cy="256" r="238" fill="none" stroke="#11100E" stroke-opacity="0.7" stroke-width="10"/>
      <circle cx="256" cy="256" r="200" fill="#FFFDF8"/>
      <circle cx="256" cy="256" r="200" fill="none" stroke="#11100E" stroke-opacity="0.14" stroke-width="3"/>
    </svg>`,
  );

  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      { input: backdrop, gravity: 'center' },
      { input: logo, gravity: 'center' },
    ])
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, 'public', 'textures', `${key}.png`));
  console.log(`badge: ${key}.png`);
}

async function buildSocialCard() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#F3EEE5"/>
    <circle cx="1040" cy="560" r="320" fill="#FF4D2E" opacity="0.14"/>
    <circle cx="1040" cy="560" r="180" fill="#FF4D2E" opacity="0.16"/>
    <g font-family="Helvetica, Arial, sans-serif">
      <text x="72" y="150" fill="#5F584E" font-size="22" letter-spacing="6">FULL STACK DEVELOPER</text>
      <text x="68" y="300" fill="#11100E" font-size="118" font-weight="bold" letter-spacing="-5">Abdul</text>
      <text x="68" y="420" fill="#B8300F" font-size="118" font-style="italic" font-family="Georgia, serif" letter-spacing="-4">Ghaffar</text>
      <text x="74" y="492" fill="#5F584E" font-size="26">Practical software. Real problems. Clean systems.</text>
      <line x1="74" y1="536" x2="1126" y2="536" stroke="#D3CABA" stroke-width="2"/>
      <text x="74" y="582" fill="#11100E" font-size="22" letter-spacing="3">github.com/abdulghaffarcode</text>
      <text x="1126" y="582" fill="#B8300F" font-size="22" letter-spacing="3" text-anchor="end">abdulghaffar</text>
    </g>
    <g transform="translate(1010 170)" font-family="Helvetica, Arial, sans-serif">
      <text font-size="150" font-weight="bold" fill="#11100E">AG</text>
      <rect x="4" y="24" width="160" height="8" fill="#FF4D2E"/>
    </g>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(root, 'public', 'og-image.png'));
  console.log('social card: og-image.png');
}

async function buildIcons() {
  for (const size of [192, 512]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
      <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="#11100E"/>
      <text x="50%" y="52%" fill="#F3EEE5" font-family="Helvetica, Arial, sans-serif"
        font-size="${size * 0.42}" font-weight="bold" text-anchor="middle" dominant-baseline="middle">AG</text>
      <rect x="${size * 0.22}" y="${size * 0.7}" width="${size * 0.56}" height="${size * 0.035}" fill="#FF4D2E"/>
    </svg>`;
    await sharp(Buffer.from(svg))
      .png()
      .toFile(path.join(root, 'public', 'icons', `icon-${size}.png`));
    console.log(`icon: icon-${size}.png`);
  }
}

await mkdir(path.join(root, 'public', 'textures'), { recursive: true });
await mkdir(path.join(root, 'public', 'icons'), { recursive: true });
for (const source of sources) {
  try {
    await buildTexture(source);
  } catch (error) {
    console.warn(`skipping ${source.key}: ${error.message}`);
  }
}
await buildSocialCard();
await buildIcons();
