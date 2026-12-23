/**
 * Genera el audio que falta en la app (líneas + chunks) desde el material
 * que YA existe: clips de línea de los videos y marcas de palabra de plan.json.
 * Idempotente: solo escribe archivos que no existen.
 *   node scripts/gen-audio-app.mjs [--force]
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { TAKE_STORIES, TAKE_CHUNKS, MAKE_STORIES, MAKE_CHUNKS } from '../src/data/takeMakeData.js';
import { GO_STORIES, GO_CHUNKS, DO_STORIES, DO_CHUNKS, PUT_STORIES, PUT_CHUNKS, HAVE_STORIES, HAVE_CHUNKS, COME_STORIES, COME_CHUNKS, CONTRACTIONS_STORIES, CONTRACTIONS_CHUNKS } from '../src/data/goComeData.js';

const FORCE = process.argv.includes('--force');
const OUT_LINES = 'public/audio/lines';
const OUT_CHUNKS = 'public/audio/chunks';

const niveles = [
  { verb: 'take', stories: TAKE_STORIES, chunks: TAKE_CHUNKS },
  { verb: 'make', stories: MAKE_STORIES, chunks: MAKE_CHUNKS },
  { verb: 'go', stories: GO_STORIES, chunks: GO_CHUNKS },
  { verb: 'do', stories: DO_STORIES, chunks: DO_CHUNKS },
  { verb: 'put', stories: PUT_STORIES, chunks: PUT_CHUNKS },
  { verb: 'have', stories: HAVE_STORIES, chunks: HAVE_CHUNKS },
  { verb: 'come', stories: COME_STORIES, chunks: COME_CHUNKS },
  { verb: 'contractions', stories: CONTRACTIONS_STORIES, chunks: CONTRACTIONS_CHUNKS },
];

const norm = (s) => String(s).toLowerCase().replace(/-/g, ' ').replace(/[^a-z0-9 ]/g, '').split(/\s+/).filter(Boolean);
let lineasCopiadas = 0, lineasYaEstaban = 0, lineasFaltanSrc = [];
let chunksCortados = 0, chunksYaEstaban = 0, chunksSinMarca = [], chunksContextuales = [];

function ffmpegCut(src, ss, to, dest) {
  execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', src,
    '-ss', ss.toFixed(3), '-to', to.toFixed(3), '-vn', '-ac', '1', '-ar', '44100',
    '-c:a', 'libmp3lame', '-q:a', '5', dest], { stdio: 'pipe' });
}

for (const { verb, stories, chunks } of niveles) {
  // ---- LÍNEAS: copiar clip de línea del video ----
  for (let n = 1; n <= 5; n++) {
    const story = stories.find((s) => s.id === `${verb}-story-${n}`);
    if (!story) { lineasFaltanSrc.push(`(sin story ${verb}-${n})`); continue; }
    story.lines.forEach((line, idx) => {
      const dest = `${OUT_LINES}/${story.id}-${line.id}.mp3`;
      if (fs.existsSync(dest) && !FORCE) { lineasYaEstaban++; return; }
      const src = `videos/${verb}-historia-${n}/audio/line-${String(idx + 1).padStart(2, '0')}.mp3`;
      if (!fs.existsSync(src)) { lineasFaltanSrc.push(src); return; }
      fs.copyFileSync(src, dest);
      lineasCopiadas++;
    });
  }

  // ---- CHUNKS: cortar desde el clip de línea usando plan.json ----
  const marcas = new Map(); // chunkId -> { src, ss, to }  (primera aparición)
  let tempo = 0.88;
  for (let n = 1; n <= 5; n++) {
    const planPath = `videos/${verb}-historia-${n}/assets/plan.json`;
    if (!fs.existsSync(planPath)) continue;
    const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
    tempo = plan.tempo ?? tempo;
    for (const line of plan.story) {
      const words = line.words || [];
      let i = 0;
      while (i < words.length) {
        const cid = words[i].chunk;
        if (!cid) { i++; continue; }
        let j = i;
        while (j + 1 < words.length && words[j + 1].chunk === cid) j++;
        const texto = norm(words.slice(i, j + 1).map((w) => w.text).join(' ')).join(' ');
        if (!marcas.has(cid)) marcas.set(cid, []);
        marcas.get(cid).push({
          src: `videos/${verb}-historia-${n}/audio/${line.file}`,
          ss: Math.max(0, words[i].start * tempo - 0.03),
          to: words[j].end * tempo + 0.05,
          texto,
        });
        i = j + 1;
      }
    }
  }
  for (const item of chunks) {
    const id = typeof item === 'string' ? item : item.id;
    const phrase = typeof item === 'string' ? item.replace(/-/g, ' ') : (item.phrase || id);
    const dest = `${OUT_CHUNKS}/${id}.mp3`;
    if (fs.existsSync(dest) && !FORCE) { chunksYaEstaban++; continue; }
    const ocurrencias = marcas.get(id) || [];
    if (!ocurrencias.length) { chunksSinMarca.push(id); continue; }
    const frase = norm(phrase).join(' ');
    // Prefiere la ocurrencia exacta de la frase; si no, la primera natural en contexto.
    const marca = ocurrencias.find((o) => o.texto === frase) || ocurrencias[0];
    if (marca.texto !== frase) chunksContextuales.push(id);
    if (!fs.existsSync(marca.src)) { lineasFaltanSrc.push(marca.src); continue; }
    ffmpegCut(marca.src, marca.ss, marca.to, dest);
    chunksCortados++;
  }
}

console.log(JSON.stringify({
  lineas: { copiadas: lineasCopiadas, yaEstaban: lineasYaEstaban, sinFuente: lineasFaltanSrc },
  chunks: { cortados: chunksCortados, yaEstaban: chunksYaEstaban, sinMarca: chunksSinMarca, enContexto: chunksContextuales },
}, null, 2));