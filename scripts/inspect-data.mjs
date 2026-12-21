import fs from 'node:fs';
import { GET_STORIES, GET_CHUNKS } from '../src/data/getLevelData.js';

console.log('GET_CHUNKS total:', GET_CHUNKS.length);
for (const s of GET_STORIES) {
  const chunkIds = new Set(s.chunks.map(function(c){return c.id;}));
  const segIds = new Set();
  let segCount = 0;
  for (const l of s.lines) for (const seg of (l.segments || [])) {
    if (seg.type === 'chunk') { segIds.add(seg.chunkId); segCount++; }
  }
  const neverInLines = Array.from(chunkIds).filter(function(id){return !segIds.has(id);});
  const notInStory = Array.from(segIds).filter(function(id){return !chunkIds.has(id);});
  const clips = s.lines.map(function(l){ return fs.existsSync('public/audio/lines/' + s.id + '-' + l.id + '.mp3') ? 'clip' : 'SIN'; });
  console.log('--- ' + s.id + ' | ' + s.title + ' | pattern=' + (s.pattern || '(story)'));
  console.log('  chunks=' + s.chunks.length + ' lineas=' + s.lines.length + ' segChunk=' + segCount);
  console.log('  nunca en lineas: ' + (neverInLines.length ? neverInLines.join(', ') : 'ninguno'));
  console.log('  segmentos fuera de lista: ' + (notInStory.length ? notInStory.join(', ') : 'ninguno'));
  console.log('  youtubeId propio: ' + (s.youtubeId || '(no: usa fallback global)'));
  console.log('  audios linea: ' + clips.filter(function(c){return c==='clip';}).length + '/' + s.lines.length);
}
