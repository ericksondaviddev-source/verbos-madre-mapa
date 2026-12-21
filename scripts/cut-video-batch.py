"""Corta un MP3 de lote SpeechMA en 12 clips por linea (videos/<verbo>-historia-<n>/audio).

Uso: python scripts/cut-video-batch.py <lote.mp3> <clave: take-1|make-3|go-5...> [carpetaSalida]
Clave -> lineas en docs/audio/manifest-video.json. Alinea con Whisper (base.en) en orden.
"""
import subprocess, sys, json, re, difflib
from pathlib import Path
from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parent.parent
src_mp3 = Path(sys.argv[1])
key = sys.argv[2]
manifest = json.loads((ROOT / 'docs/audio/manifest-video.json').read_text(encoding='utf8'))
story = manifest['stories'][key]
out = Path(sys.argv[3]) if len(sys.argv) > 3 else ROOT / story['outDir']
out.mkdir(parents=True, exist_ok=True)
model = WhisperModel('base.en', device='cpu', compute_type='int8')

def norm(text):
    return re.sub(r'[^a-z0-9 ]', '', text.lower()).split()

segments, _ = model.transcribe(str(src_mp3), language='en', word_timestamps=True, vad_filter=False)
words = [{'word': w.word, 'start': w.start, 'end': w.end} for s in segments if s.words for w in s.words]
print(f'palabras whisper: {len(words)}')
cursor = 0
for idx, target in enumerate(story['lines'], 1):
    tokens = norm(target)
    best = None
    for i in range(cursor, len(words) - len(tokens) + 1):
        cand = norm(' '.join(w['word'] for w in words[i:i+len(tokens)]))
        ratio = difflib.SequenceMatcher(None, tokens, cand).ratio()
        if best is None or ratio > best[0]: best = (ratio, i)
    if not best or best[0] < 0.70:
        print(f'linea {idx}: SIN MATCH ratio={best[0]:.2f}' if best else f'linea {idx}: SIN MATCH')
        continue
    ratio, i = best
    start = max(0.0, words[i]['start'] - 0.03)
    end = words[i + len(tokens) - 1]['end'] + 0.05
    dest = out / f'line-{idx:02d}.mp3'
    subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i',str(src_mp3),'-ss',f'{start:.3f}','-to',f'{end:.3f}','-vn','-ac','1','-ar','44100','-c:a','libmp3lame','-q:a','5',str(dest)], check=True)
    cursor = i + len(tokens)
    print(f'linea {idx}: ratio={ratio:.2f} {start:.2f}-{end:.2f}s -> {dest.name} ({dest.stat().st_size} bytes)')
