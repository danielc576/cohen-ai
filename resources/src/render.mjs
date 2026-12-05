// Renders every Facebook image in resources/ from ads.html, in English and Hebrew.
// Usage: node resources/src/render.mjs [output folder]
// The output folder defaults to ad-images/ (ignored by git: the images don't belong on the website).
// Needs Google Chrome or Edge and an internet connection for the fonts.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] || join(here, '..', '..', 'ad-images'));
mkdirSync(out, { recursive: true });
const page = pathToFileURL(join(here, 'ads.html')).href;

const browsers = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].filter(Boolean);
const chrome = browsers.find(existsSync);
if (!chrome) throw new Error('Chrome not found. Set the CHROME environment variable to its path.');

const images = [
  ['ad1', 'ad1-demo-feed', 1080, 1080],
  ['ad2', 'ad2-pain-feed', 1080, 1350],
  ['ad3', 'ad3-offer-feed', 1080, 1080],
  ['ad4', 'ad4-demo-story', 1080, 1920],
  ['cover', 'facebook-cover', 1640, 624],
  ['profile', 'facebook-profile', 720, 720], // no text, so English only
];

for (const lang of ['en', 'he']) {
  for (const [ad, name, w, h] of images) {
    if (ad === 'profile' && lang === 'he') continue;
    const file = join(out, `${name}-${w}x${h}${lang === 'he' ? '-he' : ''}.png`);
    execFileSync(chrome, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
      `--window-size=${w},${h}`, '--virtual-time-budget=8000',
      `--screenshot=${file}`, `${page}?ad=${ad}&lang=${lang}`,
    ], { stdio: 'ignore' });
    console.log('wrote', file);
  }
}
