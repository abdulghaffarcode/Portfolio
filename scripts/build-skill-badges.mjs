/**
 * Generates one 256x256 medallion badge per unique skill in src/lib/skills.tsx.
 * Output: public/textures/skills/<id>.png
 *
 * Run: node scripts/build-skill-badges.mjs
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';
import * as SI from 'react-icons/si';

const root = process.cwd();
const outDir = path.join(root, 'public', 'textures', 'skills');

const CREAM = '#EFE9DD';
const INK = '#11100E';
const LIGHT_LOGOS = new Set(['#F3EEE5', '#F7DF1E', '#9CDCFE']);

function badgeColor(color) {
  return LIGHT_LOGOS.has(color) ? INK : color;
}

// [id, color, icon or custom svg]
const items = [
  ['react', '#61DAFB', SI.SiReact],
  ['nextjs', '#F3EEE5', SI.SiNextdotjs],
  ['typescript', '#3178C6', SI.SiTypescript],
  ['tailwindcss', '#38BDF8', SI.SiTailwindcss],
  ['tanstack-query', '#FF4154', SI.SiReactquery],
  ['react-hook-form', '#EC5990', SI.SiReacthookform],
  ['framer-motion', '#F3EEE5', SI.SiFramer],
  ['gsap', '#88CE02', SI.SiGreensock],
  ['threejs', '#F3EEE5', SI.SiThreedotjs],

  ['nodejs', '#5FA04E', SI.SiNodedotjs],
  ['express', '#F3EEE5', SI.SiExpress],
  ['socketio', '#F3EEE5', SI.SiSocketdotio],
  ['rest-apis', '#6BA539', SI.SiOpenapiinitiative],
  ['jwt-sessions', '#D63AFF', SI.SiJsonwebtokens],
  ['zod', '#3E67B1', SI.SiZod],

  ['javascript', '#F7DF1E', SI.SiJavascript],
  ['kotlin', '#7F52FF', SI.SiKotlin],
  ['html', '#E34F26', SI.SiHtml5],
  ['css', '#1572B6', SI.SiCss3],

  ['postgresql', '#4169E1', SI.SiPostgresql],
  ['prisma', '#F3EEE5', SI.SiPrisma],
  ['drizzle', '#C5F74F', SI.SiDrizzle],
  ['sqlite', '#9CDCFE', SI.SiSqlite],

  ['expo', '#F3EEE5', SI.SiExpo],
  ['react-native', '#61DAFB', SI.SiReact],
  ['android', '#34A853', SI.SiAndroid],
  ['jetpack-compose', '#4285F4', SI.SiJetpackcompose],

  ['google-drive-api', '#FFBA00', SI.SiGoogledrive],
  ['cloudinary', '#3448C5', SI.SiCloudinary],
  ['mapbox', '#F3EEE5', SI.SiMapbox],
  ['google-maps', '#4285F4', SI.SiGooglemaps],
  ['wasender-api', '#25D366', null],
  ['resend', '#F3EEE5', SI.SiResend],

  ['claude', '#C96442', SI.SiClaude],
  ['antigravity', '#4285F4', null],
  ['codex', '#10A37F', SI.SiOpenai],
  ['lovable', '#FF5C8A', null],

  ['git', '#F05032', SI.SiGit],
  ['github', '#F3EEE5', SI.SiGithub],
  ['vercel', '#F3EEE5', SI.SiVercel],
  ['render', '#46E3B7', SI.SiRender],
  ['aws', '#FF9900', SI.SiAmazonwebservices],
  ['terraform', '#7B42BC', SI.SiTerraform],
  ['vite', '#646CFF', SI.SiVite],
  ['vitest', '#6DAE54', SI.SiVitest],
];

const customSvg = {
  'wasender-api': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6.5h15v10.5H8.2L4.5 20V6.5Z"/><path d="M8 10.5h8M8 13.5h5.5"/><path d="M18.5 6.5L21 4.5"/></svg>`,
  'antigravity': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="12" rx="9.5" ry="3.4" stroke="#4285F4" stroke-width="1.5"/><circle cx="12" cy="12" r="2.6" fill="#4285F4"/><circle cx="19.7" cy="10.4" r="1.3" fill="#4285F4"/></svg>`,
  'lovable': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#FF5C8A"><path d="M12 20.3s-7.3-4.6-7.3-9.6C4.7 7.3 7 5 9.9 5c1.5 0 2.9.7 3.3 1.9.4-1.2 1.8-1.9 3.3-1.9 2.9 0 5.2 2.3 5.2 5.7 0 5-7.7 9.6-7.7 9.6Z"/></svg>`,
};

function backdrop() {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
      <defs>
        <radialGradient id="g" cx="40%" cy="32%" r="78%">
          <stop offset="0%" stop-color="#FCFAF5"/>
          <stop offset="70%" stop-color="${CREAM}"/>
          <stop offset="100%" stop-color="#DED5C5"/>
        </radialGradient>
      </defs>
      <circle cx="128" cy="128" r="119" fill="url(#g)"/>
      <circle cx="128" cy="128" r="119" fill="none" stroke="#11100E" stroke-opacity="0.7" stroke-width="5"/>
      <circle cx="128" cy="128" r="100" fill="#FFFDF8"/>
      <circle cx="128" cy="128" r="100" fill="none" stroke="#11100E" stroke-opacity="0.12" stroke-width="2"/>
    </svg>`,
  );
}

await mkdir(outDir, { recursive: true });

for (const [id, color, icon] of items) {
  let logoBuffer;
  if (icon) {
    const svg = renderToStaticMarkup(createElement(icon, { size: 116, color: badgeColor(color) }));
    logoBuffer = await sharp(Buffer.from(svg)).resize(116, 116, { fit: 'contain' }).png().toBuffer();
  } else {
    const svg = customSvg[id];
    logoBuffer = await sharp(Buffer.from(svg)).resize(116, 116, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  }

  await sharp({
    create: { width: 256, height: 256, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: backdrop(), gravity: 'center' }, { input: logoBuffer, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, `${id}.png`));
  console.log(`badge: ${id}.png`);
}

console.log(`done: ${items.length} badges`);
