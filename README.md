# Verbos Madre · Nivel GET (Pieza 1)

Proyecto personal ED-Dev. Webapp para aprender inglés con verbos madre.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite. Build: `npm run build` (sale en `dist/`).

Vista «Mi mapa» (A1→B2): botón «Ver mi mapa A1 → B2» en el mapa, o añade `?vista=mymap`. Los estados de las piezas viven en `src/data/mi-mapa.json`; los 9 enlaces abren los levels reales.

## Qué hay

- Mapa GET → TAKE → MAKE (TAKE y MAKE bloqueados).
- 4 historias GET con 48 líneas y 45 chunks cazables en total:
  «A Slow Morning» (12), «A Day in Town» (16), «After the Rain» (17) y
  «Small Talk at the Pier» (12 líneas de preguntas y respuestas).
- Video de YouTube en facade (sin MP4 local) + audios SpeechMA por línea y por chunk.
- Progreso guardado por historia: estrella, chunks cazados y hasta 5 frases en «Mis frases».
  Cada frase tiene voz del navegador, grabador de micrófono y comparador; las grabaciones
  viven en IndexedDB y nunca salen del dispositivo.
- Sonido gota + plip, CTA a eddev.vercel.app, PWA instalable.

## Audios (flujo SpeechMA)

1. `node scripts/make-audio-batches.mjs` genera los lotes en `docs/audio/`.
2. Erickson genera cada lote en SpeechMA con la misma voz y guarda los MP3 en `public/raw/lote-N.mp3`.
   El lote 4 (preguntas) aún no tiene audio SpeechMA: la Historia 4 usa voz del navegador mientras tanto.
3. `python scripts/cut-speechma.py` alinea con Whisper y corta los clips en `public/audio/lines/` y `public/audio/chunks/`.

Mockup aprobado: `docs/mockups/fase1.html`. Evidencia: `docs/evidencia/`.

ED-Dev