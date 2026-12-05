// Records Emma's and Sofia's voice clips for the demo on the site, in English.
// (Hebrew is text only: the available Hebrew voices didn't sound good enough.)
// It reads the demo text straight from index.html, so after you change a question or answer there, run this again.
//
// Needs edge-tts (Microsoft's natural voices, the ones Edge's "Read aloud" uses):
//   pip install edge-tts
// Then, from the repo folder:
//   node resources/src/make-voices.mjs
// Writes audio/<emma|sofia>-en-<hi|1|2|3>.mp3
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const m = html.match(/const D=(\{[\s\S]*?\r?\n\});\r?\n/);
if (!m) throw new Error('Could not find the demo text (const D=...) in index.html');
const D = new Function(`return ${m[1]}`)();

// Who speaks with which voice.
const VOICES = {
  emma:  { en: { voice: 'en-US-EmmaNeural', pitch: '+0Hz', rate: '+0%' } },
  sofia: { en: { voice: 'en-US-AvaNeural',  pitch: '+0Hz', rate: '+0%' } },
};

const out = join(root, 'audio');
mkdirSync(out, { recursive: true });

for (const lang of ['en']) {
  for (const who of ['emma', 'sofia']) {
    const p = D[lang][who], v = VOICES[who][lang];
    const clips = [['hi', p.hi], ...p.qs.map((q, i) => [String(i + 1), q[2]])];
    for (const [key, text] of clips) {
      const file = join(out, `${who}-${lang}-${key}.mp3`);
      execFileSync('edge-tts', [
        '--voice', v.voice, `--pitch=${v.pitch}`, `--rate=${v.rate}`,
        '--text', text, '--write-media', file,
      ], { stdio: ['ignore', 'ignore', 'inherit'] });
      console.log('wrote', file);
    }
  }
}
