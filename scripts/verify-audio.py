"""Verifica clips generados: existencia, duración y transcripción de muestra."""
import json
from pathlib import Path
from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / "public" / "audio"
manifest = json.loads((ROOT / "docs" / "audio" / "manifest.json").read_text(encoding="utf8"))
model = WhisperModel("base.en", device="cpu", compute_type="int8")

expected = [f"{x['storyId']}-{x['lineId']}.mp3" for x in manifest["lines"]] + [f"{x['id']}.mp3" for x in manifest["chunks"]]
missing = [name for name in expected if not (AUDIO / "lines" / name).exists() and not (AUDIO / "chunks" / name).exists()]
small = [name for name in expected if (AUDIO / "chunks" / name).exists() and (AUDIO / "chunks" / name).stat().st_size < 1000]

print("esperados:", len(expected), "faltan:", missing, "pequeños:", small)
samples = [
    ("lines", "get-story-1-l1.mp3", "get up"),
    ("lines", "get-story-3-l12.mp3", "get used to"),
    ("chunks", "get-up.mp3", "get up"),
    ("chunks", "get-home.mp3", "get home"),
    ("chunks", "get-used-to.mp3", "get used to"),
]
for folder, name, phrase in samples:
    segments, _ = model.transcribe(str(AUDIO / folder / name), language="en")
    text = " ".join(s.text for s in segments).strip()
    print(f"{folder}/{name}: {text!r} (espera «{phrase}»)")