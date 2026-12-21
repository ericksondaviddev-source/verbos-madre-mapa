"""Corta TODOS los lotes de public/raw en clips por linea (una sola carga de Whisper).

Uso: python scripts/cut-all-batches.py [clave ...]   (sin args = las 35 historias)
"""
import subprocess, sys, json, re, difflib, shutil
from pathlib import Path
from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / 'public' / 'raw'
DEST_LOTES = ROOT / 'videos' / 'lotes-speechma'
manifest = json.loads((ROOT / 'docs/audio/manifest-video.json').read_text(encoding='utf8'))
model = WhisperModel('base.en', device='cpu', compute_type='int8')

def norm(text):
    return re.sub(r'[^a-z0-9 ]', '', text.lower()).split()

def find_raw(key):
    verb, n = key.rsplit('-', 1)
    cands = [RAW / f'{verb}-historia-{n}.mp3', RAW / f'{verb}-historia-{n} .mp3']
    for c in cands:
        if c.exists(): return c
    return None

def cut_story(key):
    story = manifest['stories'][key]
    src = find_raw(key)
    if not src:
        print(key, 'SIN MP3 EN RAW'); return (0, 12)
    DEST_LOTES.mkdir(parents=True, exist_ok=True)
    canon = DEST_LOTES / src.name.replace(' .mp3', '.mp3')
    if not canon.exists(): shutil.copy(src, canon)
    out = ROOT / story['outDir']
    out.mkdir(parents=True, exist_ok=True)
    segments, _ = model.transcribe(str(src), language='en', word_timestamps=True, vad_filter=False)
    words = [{'word': w.word, 'start': w.start, 'end': w.end} for s in segments if s.words for w in s.words]
    cursor = 0; ok = 0; ratios = []
    for idx, target in enumerate(story['lines'], 1):
        tokens = norm(target)
        best = None
        for i in range(cursor, len(words) - len(tokens) + 1):
            cand = norm(' '.join(w['word'] for w in words[i:i+len(tokens)]))
            ratio = difflib.SequenceMatcher(None, tokens, cand).ratio()
            if best is None or ratio > best[0]: best = (ratio, i)
        if not best or best[0] < 0.70:
            print(f'  {key} linea {idx}: SIN MATCH ratio={best[0]:.2f}' if best else f'  {key} linea {idx}: SIN MATCH')
            continue
        ratio, i = best; ratios.append(ratio)
        start = max(0.0, words[i]['start'] - 0.03)
        end = words[i + len(tokens) - 1]['end'] + 0.05
        dest = out / f'line-{idx:02d}.mp3'
        subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i',str(src),'-ss',f'{start:.3f}','-to',f'{end:.3f}','-vn','-ac','1','-ar','44100','-c:a','libmp3lame','-q:a','5',str(dest)], check=True, capture_output=True)
        cursor = i + len(tokens); ok += 1
    mn = min(ratios) if ratios else 0
    print(f'{key}: {ok}/12 clips (min ratio {mn:.2f}) -> {story["outDir"]}')
    return (ok, 12 - ok)

keys = sys.argv[1:] or list(manifest['stories'].keys())
tot_ok = tot_fail = 0
for k in keys:
    ok, fail = cut_story(k)
    tot_ok += ok; tot_fail += fail
print(f'TOTAL: {tot_ok} clips OK, {tot_fail} fallos')
