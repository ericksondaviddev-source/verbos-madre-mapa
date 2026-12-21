// Genera los lotes de texto para SpeechMA (voz Adam HD) de cada historia de TAKE..COME.
// Salida: docs/audio/lotes/<verbo>-historia-<n>.txt (12 lineas corridas) + docs/audio/manifest-video.json
import { mkdirSync, writeFileSync } from 'node:fs';
import { TAKE_STORIES, MAKE_STORIES } from '../src/data/takeMakeData.js';
import { GO_STORIES, DO_STORIES, PUT_STORIES, HAVE_STORIES, COME_STORIES } from '../src/data/goComeData.js';
const norm = (t) => t.replace(/[\u201c\u201d]/g, '"').replace(/[\u2019]/g, "'").replace(/\u2014/g, '-');
const LEVELS = [
  ['take', TAKE_STORIES], ['make', MAKE_STORIES], ['go', GO_STORIES], ['do', DO_STORIES],
  ['put', PUT_STORIES], ['have', HAVE_STORIES], ['come', COME_STORIES],
];
mkdirSync('docs/audio/lotes', { recursive: true });
mkdirSync('videos/lotes-speechma', { recursive: true });
const manifest = { stories: {} };
let total = 0;
for (const [verb, stories] of LEVELS) {
  stories.forEach((story, i) => {
    const n = i + 1;
    const key = verb + '-' + n;
    const lines = story.lines.map((l) => norm(l.plain));
    const text = lines.join(' ');
    writeFileSync('docs/audio/lotes/' + verb + '-historia-' + n + '.txt', text, 'utf8');
    manifest.stories[key] = { verb, n, title: story.title, lines, outDir: 'videos/' + verb + '-historia-' + n + '/audio' };
    total++;
    console.log(key, story.title, '-', text.length, 'chars');
  });
}
writeFileSync('docs/audio/manifest-video.json', JSON.stringify(manifest, null, 2), 'utf8');
console.log('total lotes:', total);
