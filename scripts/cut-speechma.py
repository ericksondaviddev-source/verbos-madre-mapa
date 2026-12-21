"""Corta los MP3 de SpeechMA en clips por línea y por chunk, alineando con Whisper."""
import difflib
import json
import re
import subprocess
from pathlib import Path
from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "public" / "raw"
AUDIO = ROOT / "public" / "audio"
MANIFEST = json.loads((ROOT / "docs" / "audio" / "manifest.json").read_text(encoding="utf8"))
MODEL = WhisperModel("base.en", device="cpu", compute_type="int8")


def norm(text):
    return re.sub(r"[^a-z0-9 ]", "", text.lower()).split()


def transcribe(name):
    segments, _ = MODEL.transcribe(str(RAW / name), language="en", word_timestamps=True, vad_filter=False)
    return [{"word": w.word, "start": w.start, "end": w.end}
            for segment in segments if segment.words for w in segment.words]


def align(words, target, cursor):
    tokens = norm(target)
    best = None
    for size in (len(tokens),):
        for i in range(cursor, len(words) - size + 1):
            cand = norm(" ".join(w["word"] for w in words[i:i + size]))
            ratio = difflib.SequenceMatcher(None, tokens, cand).ratio()
            if best is None or ratio > best[0]:
                best = (ratio, i, i + size)
        if best and best[0] >= 0.85:
            break
    if not best or best[0] < 0.70:
        return None
    _, i, j = best
    return i, words[i]["start"], words[j - 1]["end"], j


def cut(source, start, end, dest):
    start = max(0.0, start - 0.03)
    end = end + 0.05
    subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(source),
         "-ss", f"{start:.3f}", "-to", f"{end:.3f}", "-vn", "-ac", "1", "-ar", "44100",
         "-c:a", "libmp3lame", "-q:a", "5", str(dest)],
        check=True,
    )
    return dest.stat().st_size


def process(name, items, out_dir, label_key, text_key, src_prefix):
    words = transcribe(name)
    out = AUDIO / out_dir
    out.mkdir(parents=True, exist_ok=True)
    timings = []
    cursor = 0
    failures = []
    for item in items:
        found = align(words, item[text_key], cursor)
        if not found:
            failures.append(item[label_key])
            continue
        cursor, start, end, _ = found
        label = item[label_key] if src_prefix == "chunks" else f"{item['storyId']}-{item['lineId']}"
        size = cut(RAW / name, start, end, out / f"{label}.mp3")
        timings.append({"label": label, "start": round(start, 3), "end": round(end, 3), "bytes": size})
    print(f"{name}: {len(timings)}/{len(items)} clips, fallos={failures}")
    return timings


lines = MANIFEST["lines"]
chunks = MANIFEST["chunks"]
timings = {
    "lines": process("lote-1.mp3", lines[:24], "lines", "lineId", "text", "lines")
             + process("lote-2.mp3", lines[24:], "lines", "lineId", "text", "lines"),
    "chunks": process("lote-3.mp3", chunks, "chunks", "id", "phrase", "chunks"),
}
(ROOT / "docs" / "audio" / "timings.json").write_text(json.dumps(timings, indent=2), encoding="utf8")
print("clips totales:", len(timings["lines"]) + len(timings["chunks"]))