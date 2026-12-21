// Genera los lotes de texto y el manifiesto para alinear los audios de SpeechMA.
import { mkdirSync, writeFileSync } from 'node:fs';
import { GET_CHUNKS, GET_STORIES } from '../src/data/getLevelData.js';

const norm = (text) => text.replace(/[“”]/g, '"').replace(/[’]/g, "'");
const lines = (story) => story.lines.map((line) => ({ storyId: story.id, lineId: line.id, text: norm(line.plain) }));

const storyLines = GET_STORIES.flatMap(lines);
const batches = [
  ['lote-1-historias-1-2.txt', storyLines.slice(0, 24).map((x) => x.text).join(' ')],
  ['lote-2-historia-3.txt', storyLines.slice(24, 36).map((x) => x.text).join(' ')],
  ['lote-3-chunks.txt', GET_CHUNKS.map((chunk) => `${norm(chunk.phrase)}.`).join(' ')],
  ['lote-4-preguntas.txt', storyLines.slice(36).map((x) => x.text).join(' ')],
];

mkdirSync('docs/audio', { recursive: true });
for (const [name, text] of batches) {
  writeFileSync(`docs/audio/${name}`, text, 'utf8');
  console.log(`${name}: ${text.length} caracteres`);
}
writeFileSync('docs/audio/manifest.json', JSON.stringify({ lines: storyLines, chunks: GET_CHUNKS.map((c) => ({ id: c.id, phrase: norm(c.phrase) })) }, null, 2));