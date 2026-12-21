# Correcciones del proyecto

## 2026-12-08 — Pieza 1, continuación tras Antigravity
- Corregido: `DEFAULT_YOUTUBE_ID` estaba vacío («Placeholder v1») → `zjXuZ6PYgWc`.
- Corregido: título de la tarjeta del mapa hardcodeado como «A Slow Morning Before the Ferry» → «A Slow Morning» (el dato ya estaba cambiado; el HTML también debía cambiar).
- Completado: 7 chunks → 45 chunks en `GET_CHUNKS`; 6 líneas → 12 líneas en la Historia 1.
- Completado: no había CTA externo → enlace a `eddev.vercel.app` en mapa y estrella.
- 2026-12-08 (ajustes aprobados): corregido contraste de TAKE/MAKE (estaban casi invisibles); corregido el ancho de escritorio (440 px → 720 px); agregadas las Historias 2 y 3 y progreso por historia; PWA y audios SpeechMA.
- Corregido: las capturas de Playwright salían con animaciones GSAP a media opacidad porque la pestaña no estaba enfocada → capturar en el navegador enfocado de OpenCode.
- Corregido: el corte por silencios alineaba mal los clips → se usa word-timestamps de Whisper sobre el texto conocido.
- 2026-12-09: corregido el contador de historias (de 3 a 4) y el selector para que muestre la nueva historia de preguntas.
- 2026-12-09: corregido el lote 2, que tras añadir la Historia 4 duplicaba sus líneas (ahora `slice(24, 36)`).
- 2026-12-09: corregido un bug visual: `x-show` puesto directamente en `<i data-lucide>` se perdía porque Lucide reemplaza el nodo por `<svg>` (quedaba una estrella visible con el nivel disponible). Ahora los iconos condicionales van dentro de `<span x-show>`.
- No se vuelve a hacer: reescribir archivos completos, duplicar definiciones de chunks, poner MP4 local en el facade, hardcodear el número de WhatsApp, entregar `node_modules`, generar voces con piper/API de pago sin permiso, que el agente resuelva captchas, codear una pantalla nueva sin mockup aprobado.
## 2026-12-11 — Videos de lección (Historias 1–3, pipeline v2)
- Corregido: whisper partía/maldecía palabras («cough»→«coffee», «moo»→«mood», «lift»→«list») y cortaba la última del clip («by the» → «by the pier.»). Siempre difar el texto nuevo contra el guion aprobado (lote-*.txt) antes del render y parchar plan.json + word-timings-slow.json.
- Corregido: extracción de fotogramas con -ss antes de -i (input seeking) caía en keyframe y mostraba escenas equivocadas → -ss después de -i o select=eq(n,N) es frame-exacto (MAE 0.0).
- Corregido: el check avisó rótulo de escena a 1.87:1 sobre la foto → chip con fondo crema + borde teal (recuperado del build aprobado viejo).
- Corregido: ids sh-01 (zero-pad) vs sh-1 en JS rompían el shadowing en silencio → grep de divs/audios/refs tras cada build.
- Corregido: alimiter posterior empeoraba el loudnorm → no usar; medir hueco sin voz y ajustar ganancia de música hasta ~14 LU bajo la voz.
- No se vuelve a hacer: creer un adjunto de imagen del harness (se desordena y cachea incluso con nonce y tamaño nuevo — la verdad la da el grep al HTML, el barrido de píxeles o el compositivo leído en la misma llamada); usar check --snapshots como verdad (da frames revueltos por carrera); re-renderizar para re-mezclar música (se re-mezcla desde render-raw); one-liners de Python con regex/quotes en PowerShell (escribir script a archivo); regenerar composiciones completas en vez de editar el build (iterar, nunca regenerar).

## 2026-12-11 — Historia 4 (video) + sección Videos extras
- Corregido: el primer `lote-4.mp3` traía la lista de chunks («Get up. Get ready…», 101 palabras), no las preguntas. Siempre transcribir el lote completo y contar palabras ANTES de cortar (el lote correcto dio 135 = total esperado del manifest).
- Corregido: `scripts/cut-speechma.py` asume que story-4 venía dentro del lote-2 — leer el main antes de correrlo; para H4 se usó cortador propio (cut-lote4.py) alineado al manifest get-story-4, con clips también en public/audio/lines/.
- Corregido: whisper en H4 escribió «7», «6», «slow», «new» (por noon) y perdió «coffee» final: diff contra el guion aprobado + parches en plan.json y word-timings-slow.json (mismo patrón H2/H3).
- No se vuelve a hacer: poner un link de YouTube sin verificar su título real (puerta: oEmbed 200 + título, antes de embeber); dejar node_modules en la carpeta (se instaló solo para compilar/verificar y se borró al cerrar); one-liners de Python con comillas en PowerShell (script a archivo, lección repetida).

## 2026-12-11 — Tema dark + sincronización Hunt/Sentence
- Tema dark por tokens: al redefinir --color-sand a fondo noche, el texto sobre botones (text-sand) queda oscuro y funciona sobre sea/coral aclarados en oscuro; sea oscuro sin aclarar NO servía como texto sobre tarjeta oscura (contraste ~3:1). Verificar siempre los pares texto-sobre-color, no solo fondo/tinta.
- Los títulos de la web (A Day in Town / After the Rain) y de los videos (Around the Old Town / After the Storm) divergieron: la fuente de verdad de textos es el manifest/lote aprobado; auditar títulos además de líneas. Scripts de auditoría quedan en scripts/inspect-data.mjs e inspect-lines.mjs.
- La Historia 4 dejó de usar voz del navegador por defecto: playLine intenta el clip SpeechMA y solo si falla usa speak(). Los clips ya estaban cortados en public/audio/lines/get-story-4-l*.mp3 desde el video H4.
- No se vuelve a hacer: dejar node_modules tras compilar (se borra al cerrar la pieza); dar por bueno un tema sin mirarlo en pantalla completa y en la sección de extras.

## 2026-12-12 — Niveles TAKE y MAKE
- Al generalizar niveles: auditar textos duros con el verbo anterior (Caza los chunks de GET, tip de escucha, chip Nivel GET, getChunkPhraseById solo-GET). Todo encabezado con el verbo debe salir de activeLevel.
- Datos de TAKE/MAKE generados desde el spec aprobado con validación (12 líneas/historia, cada chunk de la lista aparece en sus líneas): si una frase queda sin marcar, el generador lo detecta antes de escribir (pasó con make-a-mess en MAKE 4).
- En PowerShell/JS: los template literals se comen barras y escapes (regex e inspectores rotos al escribir archivos desde execute); escribir scripts de arreglo con chr(92) o verificar el archivo generado leyéndolo.

## 2026-12-12 — Pieza 3b Preguntas y respuestas
- El patron question vive por LINEA (line.pattern/question/answer), no por historia: el generador de TAKE/MAKE lo fija por linea con helper Q y split en ' — '; la historia solo lleva chunks.
- Al aprobar lineas con forma conjugada (takes off, don't make), ajustar a la forma base del chunk al generar (will take off / did not make) para que la validacion de cobertura pase sin tocar el chunk.
- Contadores del mapa siempre dinamicos por nivel (stories.length): los textos duros '4 historias' y '/ 12' quedan viejos al anadir una historia.

## 2026-12-12 — Nivel GO
- Cada verbo nuevo de la ruta GO→COME sigue el ciclo de GO: chunks aprobados → borrador de 5 historias en docs/plan-niveles-go-come.md → aprobacion de Erickson → generador propio (scripts/generate-go-come.mjs, patron buildStories+Q) → registro en levels + tarjeta en mapa → build gzip <90 KB → verificacion en navegador con caza real y 0 errores. Sin aprobar historias no se codea el verbo.
- Las superficies conjugadas (goes around, does the dishes, do our best) se marcan con el id del chunk base: el generador valida por id, no por texto exacto.

## 2026-12-12 — Nivel DO
- El generador unico scripts/generate-go-come.mjs acumula verbos (GO+DO, luego PUT/HAVE/COME): cada verbo anade su bloque CHUNKS+STORIES_RAW, su llamada buildStories y sus exports en goComeData.js. main.js solo anade import + entrada en levels y la tarjeta en index.html tras la anterior.
- Ojo el presupuesto JS gzip: DO dejo 88 KB (limite interno 90 KB). PUT/HAVE/COME sumaran ~6 KB c/u: al terminar COME revisar si hace falta partir el bundle por nivel (lazy) antes de videos.

## 2026-12-12 — Nivel PUT
- El presupuesto JS interno de 90 KB gzip quedo atras en PUT (92 KB): manda el presupuesto global sellado (<200 KB). Con HAVE+COME se estiman ~104 KB: aun comodos. Si en el futuro se pasa de 150 KB, partir goComeData por nivel con import() lazy.

## 2026-12-12 — Nivel HAVE
- Antes de integrar un verbo, releer su bloque en el generador: en HAVE la frase de have-a-problem salio con guion (have-a-problem) y se corrigio regenerando. La validacion por id no detecta erratas en phrase/meaning: revisar el bloque a ojo.

## 2026-12-12 — Nivel COME y cierre de la ruta de 8
- COME cerro la ruta: el registro levels ya tenia 7 entradas; anadir la 8a fue import + una linea + una tarjeta clonada. Ningun nivel congelado fue tocado en todo el ciclo GO→COME.
- Totales de la ruta (verificados en navegador): 39 historias, 171 chunks (GET 45 + 7x18). Los contadores del mapa son dinamicos (stories.length/chunks.length/totalStoriesAll) y no necesitaron ajustes por verbo.

## 2026-12-13 — Videos TAKE (plantilla)
- Edge TTS (edge-tts) falla en esta red (archivo 0 bytes): la voz de los videos nuevos es Piper en_US-lessac-medium (local, tras descargar el modelo una vez en assets/piper-voice). Generar SIEMPRE por script a archivo y verificar tamaño >0.
- Pollinations: HTTP 402 intermitente con modelo turbo; reintentar con pausas de 20 s (pasa al 3er intento). La marca de agua va en el borde inferior: crop 8% en treat-photos ANTES de renderizar. Verificar la esquina con recorte de archivo nuevo, no con la captura cacheada.
- mix-audio.py debe elegir el render más reciente por mtime (glob sin orden cogió el viejo en un re-render).

## 2026-12-12 — Nivel 9 CONTRACTIONS
- Los lotes SpeechMA llegaron en public/raw (no en videos/lotes-speechma): dos nombres con espacio antes de .mp3 (do-historia-3 .mp3, go-historia-1 .mp3). El cortador normaliza al copiar a videos/lotes-speechma/.
- 3 lineas fallaron el corte secuencial y se rescataron por ventana medida: do-2 L12 (perfecta, problema del cursor), make-1 L12 y do-5 L10 (la voz improviso: doors close / do it out sugar; clips cortados en su sitio, regeneracion opcional de Erickson).

## 2026-12-15 — Videos TAKE 1-2 con SpeechMA
- TP: loudnorm subestima el pico; medir con ebur128=peak=true y ajustar el TP objetivo hasta que el pico REAL quede <= -1.2 dBFS.
- mix-audio2.py no copia renders/*.mp4 a render-raw.mp4: copiarlo antes y borrar renders solo después de verificar la mezcla.
- Al clonar un proyecto de video, verificar que los scripts copiados son los nuevos (dump-segments, check-marks con rutas de SU carpeta).

## 2026-12-20 — Mockup Mi mapa (pieza nueva)
- Erickson dejó la orden y el complemento como archivos .md en la raíz de la carpeta («ya puse el archivo en la carpeta»): buscar por fecha de modificación cuando diga que pasó un archivo.
- En mockups de datos exactos, verificar por código que cada texto aparece literal en el archivo de orden (`comp.includes(texto)`) antes de entregar; evita piezas inventadas.
- Capturas: revisar siempre la imagen con `tools.read`, no basta con que el PNG exista; el primer par salió con solape del chip en móvil y badge cortado en escritorio.

## 2026-12-20 — Integración Mi mapa (verificaciones que pagaron)
- `npm ci` es necesario para build en esta carpeta (se entrega sin node_modules); borrarlo al cerrar para dejarla limpia.
- El `<title>` del puerto de prueba se comprobó antes de entregar; el cambio del header global debe incluir la vista nueva o queda diciendo «Nivel 1 · Familia GET» dentro de Mi mapa.
- En escritorio el shell real es `max-w-[720px]`: la rejilla de 4 columnas del mockup se adaptó a 2 columnas para no compactar las piezas; es adaptación al contenedor, no regeneración.
- Prueba de clics con Playwright en `createRequire` apuntando a `AppData/Roaming/npm/node_modules` (playwright global): `networkidle` expira por el service worker; usar `domcontentloaded` + espera.

## 2026-12-20 — Publicación (bloqueo de entorno, no de código)
- Credenciales presentes pero insuficientes: HF_TOKEN solo lectura (403 al crear Space), CLOUDFLARE_API_TOKEN sin cuentas, sin tokens de Vercel/Netlify, navegador desemparejado.
- DNS/red intermitente: api.vercel.com, loca.lt, api.cloudflare.com y huggingface.co fallan por rachas; verificar con `Resolve-DnsName` + petición real antes de concluir.
- No entregar URL sin título comprobado: al no haber publicación, reportar bloqueo con errores exactos, nunca inventar enlace.
