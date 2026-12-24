/**
 * Contenido Pieza 1: Nivel GET — 3 historias, 45 chunks.
 * Para fijar el video oficial de YouTube, reemplaza DEFAULT_YOUTUBE_ID con el ID de 11 caracteres
 * (o pásalo por query string ?yt=VIDEO_ID durante pruebas).
 */
export const DEFAULT_YOUTUBE_ID = 'zjXuZ6PYgWc';

/** Videos extras de YouTube (sección en el mapa). Títulos verificados vía oEmbed 2026-12-11. */
export const EXTRA_YOUTUBE_VIDEOS = [
  {
    id: 'zjXuZ6PYgWc',
    label: 'Episode 1',
    title: 'Daily Life in English — 40 Minutes of Conversation and Practice',
  },
  {
    id: '8y-vv6duoXg',
    label: 'Extra 1',
    title: 'Think in English with 99 Easy Sentences',
  },
  {
    id: 'CByHmRPYw6A',
    label: '5 Patterns',
    title: 'Build 100 English Sentences with 5 Easy Patterns',
  },
];

export const GET_STORY_1 = {
  id: 'get-story-1',
  youtubeId: 'Hmtr-LQzGjE',
  title: 'A Slow Morning',
  subtitle: 'Inglés lento cotidiano · 12 chunks esenciales de GET',
  duration: '02:15',
  chunks: [
    {
      id: 'get-up',
      phrase: 'get up',
      meaning: 'levantarse de la cama',
      note: 'Se usa todos los días para hablar de empezar la mañana.',
      example: 'I usually get up at seven with the sun.',
    },
    {
      id: 'get-ready',
      phrase: 'get ready',
      meaning: 'alistarse / prepararse',
      note: 'Mucho más natural en conversación que "prepare myself".',
      example: 'Give me ten minutes to get ready.',
    },
    {
      id: 'get-going',
      phrase: 'get going',
      meaning: 'ponerse en marcha / salir ya',
      note: 'Perfecto para decir "vámonos" sin sonar formal.',
      example: 'Let’s get going before the traffic starts.',
    },
    {
      id: 'get-to',
      phrase: 'get to',
      meaning: 'llegar a un lugar',
      note: 'En inglés hablado reemplaza casi siempre a "arrive at".',
      example: 'How long does it take to get to the beach?',
    },
    {
      id: 'get-it',
      phrase: 'get it',
      meaning: 'entenderlo / captarlo',
      note: 'Expresión clave para confirmar que comprendiste algo.',
      example: 'Oh, now I get it! That makes sense.',
    },
    {
      id: 'get-back',
      phrase: 'get back',
      meaning: 'regresar / volver',
      note: 'Corto, directo y usado en todo contexto diario.',
      example: 'Call me when you get back from work.',
    },
    {
      id: 'get-home',
      phrase: 'get home',
      meaning: 'llegar a casa',
      note: 'No lleva "to" antes de home: siempre "get home".',
      example: 'I love to kick off my shoes when I get home.',
    },
    {
      id: 'get-over',
      phrase: 'get over',
      meaning: 'superar / recuperarse',
      note: 'Muy natural para hablar de un susto, un resfriado o un problema pequeño.',
      example: 'I got over my nerves once the boat left.',
    },
    {
      id: 'get-off',
      phrase: 'get off',
      meaning: 'bajarse de un transporte',
      note: 'Se dice de autobuses, trenes y ferries: bajar en la parada.',
      example: 'We get off at the next stop near the market.',
    },
    {
      id: 'get-in',
      phrase: 'get in',
      meaning: 'entrar / llegar a casa',
      note: 'Muy común al hablar de llegar a casa al final del día.',
      example: 'We get in before the rain starts.',
    },
    {
      id: 'get-out',
      phrase: 'get out',
      meaning: 'salir / irse de un lugar',
      note: 'Con «of» suena natural para salir del sol, del cuarto o de la oficina.',
      example: 'Let’s get out of the sun for a minute.',
    },
    {
      id: 'get-on',
      phrase: 'get on',
      meaning: 'subirse a un transporte',
      note: 'El par de «get off»: uno para subir, otro para bajar.',
      example: 'We get on the ferry right after breakfast.',
    },
  ],
  lines: [
    {
      id: 'l1',
      plain: 'On Saturdays, I get up early while the street is still quiet.',
      es: 'Los sábados me levanto temprano mientras la calle sigue tranquila.',
      segments: [
        { type: 'text', text: 'On Saturdays, I ' },
        { type: 'chunk', chunkId: 'get-up', text: 'get up' },
        { type: 'text', text: ' early while the street is ' },
        { type: 'decoy', text: 'still quiet' },
        { type: 'text', text: '.' },
      ],
    },
    {
      id: 'l2',
      plain: 'I make strong coffee, get ready slowly, and pack a small notebook.',
      es: 'Preparo café cargado, me alisto sin prisa y guardo una libreta pequeña.',
      segments: [
        { type: 'text', text: 'I ' },
        { type: 'decoy', text: 'make coffee' },
        { type: 'text', text: ', ' },
        { type: 'chunk', chunkId: 'get-ready', text: 'get ready' },
        { type: 'text', text: ' slowly, and pack a small notebook.' },
      ],
    },
    {
      id: 'l3',
      plain: 'When my friend texts me, “Let’s get going!”, I grab my keys and walk down to the pier.',
      es: 'Cuando mi amiga me escribe “¡Pongámonos en marcha!”, agarro las llaves y camino al muelle.',
      segments: [
        { type: 'text', text: 'When my friend texts me, “Let’s ' },
        { type: 'chunk', chunkId: 'get-going', text: 'get going' },
        { type: 'text', text: '!”, I grab my keys and walk down to the pier.' },
      ],
    },
    {
      id: 'l4',
      plain: 'We usually get to the ferry five minutes before it leaves.',
      es: 'Normalmente llegamos al ferry cinco minutos antes de que salga.',
      segments: [
        { type: 'text', text: 'We usually ' },
        { type: 'chunk', chunkId: 'get-to', text: 'get to' },
        { type: 'text', text: ' the ferry five minutes before ' },
        { type: 'decoy', text: 'it leaves' },
        { type: 'text', text: '.' },
      ],
    },
    {
      id: 'l5',
      plain: 'At first I used to confuse the dock signs, but now I get it right away.',
      es: 'Al principio confundía los letreros del muelle, pero ahora lo entiendo de inmediato.',
      segments: [
        { type: 'text', text: 'At first I used to confuse the dock signs, but now I ' },
        { type: 'chunk', chunkId: 'get-it', text: 'get it' },
        { type: 'text', text: ' right away.' },
      ],
    },
    {
      id: 'l6',
      plain: 'By noon we get back with warm bread, and we always get home before the afternoon heat.',
      es: 'Para el mediodía regresamos con pan tibio, y siempre llegamos a casa antes del calor de la tarde.',
      segments: [
        { type: 'text', text: 'By noon we ' },
        { type: 'chunk', chunkId: 'get-back', text: 'get back' },
        { type: 'text', text: ' with warm bread, and we always ' },
        { type: 'chunk', chunkId: 'get-home', text: 'get home' },
        { type: 'text', text: ' before the afternoon heat.' },
      ],
    },
    {
      id: 'l7',
      plain: 'I used to get nervous at the dock, but I get over it with a slow breath.',
      es: 'Antes me ponía nervioso en el muelle, pero lo supero con una respiración lenta.',
      segments: [
        { type: 'text', text: 'I used to get nervous at the dock, but I ' },
        { type: 'chunk', chunkId: 'get-over', text: 'get over' },
        { type: 'text', text: ' it with a slow breath.' },
      ],
    },
    {
      id: 'l8',
      plain: 'We get off at the market stop and walk the last bit to the water.',
      es: 'Bajamos en la parada del mercado y caminamos el último tramo hasta el agua.',
      segments: [
        { type: 'text', text: 'We ' },
        { type: 'chunk', chunkId: 'get-off', text: 'get off' },
        { type: 'text', text: ' at the market stop and walk the last bit to the water.' },
      ],
    },
    {
      id: 'l9',
      plain: 'When the sky turns grey, we get in before the first drops fall.',
      es: 'Cuando el cielo se pone gris, entramos antes de que caigan las primeras gotas.',
      segments: [
        { type: 'text', text: 'When the sky turns grey, we ' },
        { type: 'chunk', chunkId: 'get-in', text: 'get in' },
        { type: 'text', text: ' before the first drops fall.' },
      ],
    },
    {
      id: 'l10',
      plain: 'After lunch we get out of the little shop and sit by the pier again.',
      es: 'Después del almuerzo salimos de la tiendita y nos sentamos otra vez junto al muelle.',
      segments: [
        { type: 'text', text: 'After lunch we ' },
        { type: 'chunk', chunkId: 'get-out', text: 'get out' },
        { type: 'text', text: ' of the little shop and sit by the pier again.' },
      ],
    },
    {
      id: 'l11',
      plain: 'We get on the small boat with a smile, even if the sea is a little rough.',
      es: 'Subimos al botecito con una sonrisa, aunque el mar esté un poco bravo.',
      segments: [
        { type: 'text', text: 'We ' },
        { type: 'chunk', chunkId: 'get-on', text: 'get on' },
        { type: 'text', text: ' the small boat with a smile, even if the sea is a little rough.' },
      ],
    },
    {
      id: 'l12',
      plain: 'By sunset we get home, take off our shoes, and let the day slow down.',
      es: 'Al atardecer llegamos a casa, nos quitamos los zapatos y dejamos que el día baje el ritmo.',
      segments: [
        { type: 'text', text: 'By sunset we ' },
        { type: 'chunk', chunkId: 'get-home', text: 'get home' },
        { type: 'text', text: ', take off our shoes, and let the day slow down.' },
      ],
    },
  ],
};

/**
 * Banco completo del Nivel GET: 45 chunks.
 * La Historia 1 usa 12 de ellos; los 33 restantes alimentan las Historias 2 y 3.
 */
export const GET_CHUNKS = [
  ...GET_STORY_1.chunks,
  { id: 'get-along', phrase: 'get along', meaning: 'llevarse bien / avanzar', note: 'Natural para hablar de personas o de cómo va un día.', example: 'We get along well even when we are tired.' },
  { id: 'get-around', phrase: 'get around', meaning: 'moverse de un lado a otro', note: 'Útil para hablar de transporte o de rodear un problema.', example: 'We get around the island by bus.' },
  { id: 'get-away', phrase: 'get away', meaning: 'escaparse / irse de descanso', note: 'Se usa tanto para salir corriendo como para unas vacaciones.', example: 'We need a weekend to get away.' },
  { id: 'get-back-to', phrase: 'get back to', meaning: 'volver a contactar o retomar', note: 'Muy común en mensajes y correos informales.', example: 'I will get back to you after lunch.' },
  { id: 'get-by', phrase: 'get by', meaning: 'arreglárselas', note: 'Suena humilde y real: no es perfecto, pero funciona.', example: 'With a little Spanish we get by.' },
  { id: 'get-dressed', phrase: 'get dressed', meaning: 'vestirse', note: 'La forma cotidiana de decir que te cambias de ropa.', example: 'I get dressed while the coffee brews.' },
  { id: 'get-into', phrase: 'get into', meaning: 'meterse en / entrar a', note: 'Distinto de «get in»: aquí entra en algo concreto.', example: 'We get into the water before breakfast.' },
  { id: 'get-lost', phrase: 'get lost', meaning: 'perderse', note: 'También se usa en rutas y mapas, no solo en personas.', example: 'It is easy to get lost in the old streets.' },
  { id: 'get-mad', phrase: 'get mad', meaning: 'enfadarse', note: 'Más hablado que «become angry».', example: 'He gets mad when the ferry is late.' },
  { id: 'get-better', phrase: 'get better', meaning: 'mejorar / ponerse mejor', note: 'Sirve para salud, clima o ánimo.', example: 'The weather gets better after noon.' },
  { id: 'get-worse', phrase: 'get worse', meaning: 'empeorar', note: 'El par natural de «get better».', example: 'The traffic gets worse near the pier.' },
  { id: 'get-cold', phrase: 'get cold', meaning: 'enfriarse', note: 'Muy común con el tiempo y con la comida.', example: 'The coffee gets cold while we talk.' },
  { id: 'get-dark', phrase: 'get dark', meaning: 'oscurecerse', note: 'La forma normal de decir que cae la noche.', example: 'It gets dark early in winter.' },
  { id: 'get-tired', phrase: 'get tired', meaning: 'cansarse', note: 'Más natural que «become tired» en conversación.', example: 'We get tired after the long walk.' },
  { id: 'get-hungry', phrase: 'get hungry', meaning: 'tener hambre', note: 'Se dice que el hambre «llega», no que tú la tienes.', example: 'The kids get hungry before the boat returns.' },
  { id: 'get-sleepy', phrase: 'get sleepy', meaning: 'quedarse con sueño', note: 'Ideal para hablar de una tarde larga y tranquila.', example: 'I get sleepy right after lunch.' },
  { id: 'get-well', phrase: 'get well', meaning: 'recuperarse', note: 'Típico en mensajes de ánimo: «get well soon».', example: 'Get well soon, we miss you at the dock.' },
  { id: 'get-hurt', phrase: 'get hurt', meaning: 'lastimarse', note: 'Se usa para golpes pequeños y accidentes.', example: 'Nobody got hurt in the storm.' },
  { id: 'get-stuck', phrase: 'get stuck', meaning: 'quedarse atascado', note: 'Serve para tráfico, puertas y conversaciones.', example: 'We got stuck in traffic on the way back.' },
  { id: 'get-busy', phrase: 'get busy', meaning: 'ponerse ocupado', note: 'Muy común cuando llega gente o trabajo.', example: 'The café gets busy at eight.' },
  { id: 'get-clean', phrase: 'get clean', meaning: 'limpiarse / quedar limpio', note: 'Aparece en contexto de ropa, platos y manos.', example: 'Get clean before dinner, please.' },
  { id: 'get-dry', phrase: 'get dry', meaning: 'secarse', note: 'Normal después de la lluvia o del mar.', example: 'We get dry in the sun.' },
  { id: 'get-changed', phrase: 'get changed', meaning: 'cambiarse de ropa', note: 'Muy británico y cotidiano; equivale a «get dressed» en otros contextos.', example: 'I get changed before we go out.' },
  { id: 'get-moving', phrase: 'get moving', meaning: 'ponerse en movimiento', note: 'Sirve para animar a alguien a salir ya.', example: 'Come on, let’s get moving.' },
  { id: 'get-talking', phrase: 'get talking', meaning: 'empezar a hablar', note: 'Típico cuando alguien rompe el hielo.', example: 'We get talking about the ferry ride.' },
  { id: 'get-back-in', phrase: 'get back in', meaning: 'volver a entrar', note: 'Útil para vehículos, casas y el agua.', example: 'We get back in before the rain.' },
  { id: 'get-up-to', phrase: 'get up to', meaning: 'hacer / andar haciendo', note: 'Aparece mucho con travesuras o planes.', example: 'What did you get up to this morning?' },
  { id: 'get-down-to', phrase: 'get down to', meaning: 'ponerse a algo en serio', note: 'Muy común con trabajo y estudio.', example: 'I get down to work at seven.' },
  { id: 'get-on-with', phrase: 'get on with', meaning: 'continuar con / llevarse con', note: 'Dos sentidos muy vivos: seguir una tarea o llevarse bien.', example: 'She gets on with the crew.' },
  { id: 'get-out-of', phrase: 'get out of', meaning: 'salir de / evitar', note: 'También se usa para zafarse de una obligación.', example: 'We get out of the rain under the bridge.' },
  { id: 'get-through', phrase: 'get through', meaning: 'pasar por / terminar', note: 'Se dice de días difíciles y de tareas largas.', example: 'We got through the morning with a smile.' },
  { id: 'get-together', phrase: 'get together', meaning: 'reunirse', note: 'La forma natural de hablar de quedar con gente.', example: 'We get together by the pier on Sundays.' },
  { id: 'get-used-to', phrase: 'get used to', meaning: 'acostumbrarse a', note: 'Clave para hablar de cambios y de vida nueva.', example: 'You get used to the sound of the sea.' },
];

/**
 * Historias 2 y 3: referencian los chunks por id desde GET_CHUNKS (sin duplicar definiciones).
 */
function storyChunks(ids) {
  return ids.map((id) => GET_CHUNKS.find((chunk) => chunk.id === id));
}

function buildStory(id, title, subtitle, duration, chunkIds, rawLines, youtubeId) {
  const lines = rawLines.map(([lineId, plain, es, parts, pattern]) => ({
    id: lineId,
    plain,
    es,
    pattern: pattern || 'story',
    question: pattern === 'question' ? plain.split(' — ')[0] : undefined,
    answer: pattern === 'question' ? plain.split(' — ')[1] : undefined,
    segments: parts.map((part) => {
      if (Array.isArray(part)) {
        if (part[0] === 'c') {
          return { type: 'chunk', chunkId: part[1], text: GET_CHUNKS.find((c) => c.id === part[1]).phrase };
        }
        return { type: 'decoy', text: part[1] };
      }
      return { type: 'text', text: part };
    }),
  }));

  return { id, title, subtitle, duration, chunkIds, chunks: storyChunks(chunkIds), lines };
}

export const GET_STORY_2 = buildStory(
  'get-story-2',
  'Around the Old Town',
  'Inglés lento cotidiano · 16 chunks de GET',
  '02:30',
  [
    'get-along', 'get-around', 'get-away', 'get-back-to', 'get-by', 'get-dressed', 'get-into', 'get-lost',
    'get-mad', 'get-better', 'get-worse', 'get-cold', 'get-dark', 'get-tired', 'get-hungry', 'get-sleepy',
  ],
  [
    ['l1', 'On the bus, I get along with the driver and we get around the old streets.', 'En el autobús me llevo bien con el chofer y recorremos las calles viejas.', ['On the bus, I ', ['c', 'get-along'], ' with the driver and we ', ['c', 'get-around'], ' the old streets.']],
    ['l2', 'We get away for the day and get back to the office before dinner.', 'Nos escapamos por el día y volvemos a la oficina antes de cenar.', ['We ', ['c', 'get-away'], ' for the day and ', ['c', 'get-back-to'], ' the office before dinner.']],
    ['l3', 'With a few words of Spanish we get by, even when we get dressed in a hurry.', 'Con unas palabras de español nos arreglamos, incluso cuando nos vestimos de prisa.', ['With a few words of Spanish we ', ['c', 'get-by'], ', even when we ', ['c', 'get-dressed'], ' in a hurry.']],
    ['l4', 'We get into the little museum and get lost in the old photos.', 'Entramos al museo pequeño y nos perdemos entre las fotos antiguas.', ['We ', ['c', 'get-into'], ' the little museum and ', ['c', 'get-lost'], ' in the old photos.']],
    ['l5', 'A delay can make anyone get mad, but the mood gets better with coffee.', 'Un retraso puede enfadar a cualquiera, pero el ánimo mejora con café.', ['A delay can make anyone ', ['c', 'get-mad'], ', but the mood ', ['c', 'get-better'], ' with coffee.']],
    ['l6', 'By evening the wind gets worse and the café gets cold.', 'Al atardecer el viento empeora y el café se enfría.', ['By evening the wind ', ['c', 'get-worse'], ' and the café ', ['c', 'get-cold'], '.']],
    ['l7', 'It gets dark early, so we get tired after one long walk.', 'Oscurece temprano, así que nos cansamos después de una caminata larga.', ['It ', ['c', 'get-dark'], ' early, so we ', ['c', 'get-tired'], ' after one long walk.']],
    ['l8', 'The kids get hungry and get sleepy before the bus comes.', 'Los niños tienen hambre y se quedan con sueño antes de que llegue el autobús.', ['The kids ', ['c', 'get-hungry'], ' and ', ['c', 'get-sleepy'], ' before the bus comes.']],
    ['l9', 'I get by with a smile when I get lost in the market.', 'Me arreglo con una sonrisa cuando me pierdo en el mercado.', ['I ', ['c', 'get-by'], ' with a smile when I ', ['c', 'get-lost'], ' in the market.']],
    ['l10', 'We get away from the noise and get back to the quiet street.', 'Nos alejamos del ruido y volvemos a la calle tranquila.', ['We ', ['c', 'get-away'], ' from the noise and ', ['c', 'get-back-to'], ' the quiet street.']],
    ['l11', 'The mood gets better when we get into the water.', 'El ánimo mejora cuando entramos al agua.', ['The mood ', ['c', 'get-better'], ' when we ', ['c', 'get-into'], ' the water.']],
    ['l12', 'We get tired, get hungry, and still get along.', 'Nos cansamos, tenemos hambre y aún así nos llevamos bien.', ['We ', ['c', 'get-tired'], ', ', ['c', 'get-hungry'], ', and still ', ['c', 'get-along'], '.']],
  ],
);

export const GET_STORY_3 = buildStory(
  'get-story-3',
  'After the Storm',
  'Inglés lento cotidiano · 17 chunks de GET',
  '02:45',
  [
    'get-well', 'get-hurt', 'get-stuck', 'get-busy', 'get-clean', 'get-dry', 'get-changed', 'get-moving',
    'get-talking', 'get-back-in', 'get-up-to', 'get-down-to', 'get-on-with', 'get-out-of', 'get-through',
    'get-together', 'get-used-to',
  ],
  [
    ['l1', 'After the storm we get well, we help the ones who get hurt, and we get stuck in traffic.', 'Después de la tormenta nos recuperamos, ayudamos a los que se lastiman y nos quedamos atascados en el tráfico.', ['After the storm we ', ['c', 'get-well'], ', we help the ones who ', ['c', 'get-hurt'], ', and we ', ['c', 'get-stuck'], ' in traffic.']],
    ['l2', 'The café gets busy, so we get clean, get dry, and get changed before dinner.', 'El café se llena, así que nos limpiamos, nos secamos y nos cambiamos antes de cenar.', ['The café ', ['c', 'get-busy'], ', so we ', ['c', 'get-clean'], ', ', ['c', 'get-dry'], ', and ', ['c', 'get-changed'], ' before dinner.']],
    ['l3', 'We get moving, get talking, and get back in before the rain.', 'Nos ponemos en movimiento, empezamos a hablar y volvemos a entrar antes de la lluvia.', ['We ', ['c', 'get-moving'], ', ', ['c', 'get-talking'], ', and ', ['c', 'get-back-in'], ' before the rain.']],
    ['l4', 'I get up to mischief, then get down to work at the little table.', 'Hago travesuras y luego me pongo a trabajar en la mesita.', ['I ', ['c', 'get-up-to'], ' mischief, then ', ['c', 'get-down-to'], ' work at the little table.']],
    ['l5', 'She gets on with the crew and we get out of the rain under the bridge.', 'Ella se lleva bien con la tripulación y nosotros salimos de la lluvia bajo el puente.', ['She ', ['c', 'get-on-with'], ' the crew and we ', ['c', 'get-out-of'], ' the rain under the bridge.']],
    ['l6', 'We get through the afternoon and get together by the pier.', 'Pasamos la tarde y nos reunimos junto al muelle.', ['We ', ['c', 'get-through'], ' the afternoon and ', ['c', 'get-together'], ' by the pier.']],
    ['l7', 'You get used to the sound of the sea after a slow week.', 'Te acostumbras al sonido del mar después de una semana lenta.', ['You ', ['c', 'get-used-to'], ' the sound of the sea after a slow week.']],
    ['l8', 'We get dry, get changed, and get moving again.', 'Nos secamos, nos cambiamos y volvemos a ponernos en marcha.', ['We ', ['c', 'get-dry'], ', ', ['c', 'get-changed'], ', and ', ['c', 'get-moving'], ' again.']],
    ['l9', 'I get down to work and get through the list.', 'Me pongo a trabajar y termino la lista.', ['I ', ['c', 'get-down-to'], ' work and ', ['c', 'get-through'], ' the list.']],
    ['l10', 'We get together and get talking about the storm.', 'Nos reunimos y empezamos a hablar de la tormenta.', ['We ', ['c', 'get-together'], ' and ', ['c', 'get-talking'], ' about the storm.']],
    ['l11', 'Nobody gets hurt when we get out of the water in time.', 'Nadie se lastima cuando salimos del agua a tiempo.', ['Nobody ', ['c', 'get-hurt'], ' when we ', ['c', 'get-out-of'], ' the water in time.']],
    ['l12', 'You get used to it, and the crew gets on with the day.', 'Te acostumbras, y la tripulación sigue con el día.', ['You ', ['c', 'get-used-to'], ' it, and the crew ', ['c', 'get-on-with'], ' the day.']],
  ],
);


/**
 * Historia 4: preguntas y respuestas con chunks ya existentes (cero duplicación).
 */
export const GET_STORY_4 = buildStory(
  'get-story-4',
  'Small Talk at the Pier',
  'Preguntas y respuestas cotidianas · 12 chunks de GET',
  '02:20',
  [
    'get-off', 'get-to', 'get-it', 'get-up', 'get-ready', 'get-back',
    'get-home', 'get-over', 'get-in', 'get-out', 'get-along', 'get-going',
  ],
  [
    ['l1', 'Where do you get off? — We get off at the market.', '¿Dónde te bajas? — Bajamos en el mercado.', ['Where do you ', ['c', 'get-off'], '? — We ', ['c', 'get-off'], ' at the market.'], 'question'],
    ['l2', 'How do you get to the pier? — We get to the pier on foot.', '¿Cómo llegas al muelle? — Llegamos al muelle caminando.', ['How do you ', ['c', 'get-to'], ' the pier? — We ', ['c', 'get-to'], ' the pier on foot.'], 'question'],
    ['l3', 'Do you get it now? — Yes, I get it.', '¿Lo entiendes ahora? — Sí, lo entiendo.', ['Do you ', ['c', 'get-it'], ' now? — Yes, I ', ['c', 'get-it'], '.'], 'question'],
    ['l4', 'What time do you get up? — I get up at seven.', '¿A qué te levantas? — Me levanto a las siete.', ['What time do you ', ['c', 'get-up'], '? — I ', ['c', 'get-up'], ' at seven.'], 'question'],
    ['l5', 'Do you get ready fast? — No, I get ready slowly.', '¿Te alistas rápido? — No, me alisto sin prisa.', ['Do you ', ['c', 'get-ready'], ' fast? — No, I ', ['c', 'get-ready'], ' slowly.'], 'question'],
    ['l6', 'When do you get back? — I get back at noon.', '¿Cuándo vuelves? — Vuelvo al mediodía.', ['When do you ', ['c', 'get-back'], '? — I ', ['c', 'get-back'], ' at noon.'], 'question'],
    ['l7', 'Do you get home before dark? — Yes, I get home at six.', '¿Llegas a casa antes de que oscurezca? — Sí, llego a casa a las seis.', ['Do you ', ['c', 'get-home'], ' before dark? — Yes, I ', ['c', 'get-home'], ' at six.'], 'question'],
    ['l8', 'How do you get over a bad day? — I get over it with coffee.', '¿Cómo superas un mal día? — Lo supero con café.', ['How do you ', ['c', 'get-over'], ' a bad day? — I ', ['c', 'get-over'], ' it with coffee.'], 'question'],
    ['l9', 'Where can we get in? — We get in through the side door.', '¿Por dónde entramos? — Entramos por la puerta lateral.', ['Where can we ', ['c', 'get-in'], '? — We ', ['c', 'get-in'], ' through the side door.'], 'question'],
    ['l10', 'Should we get out of the sun? — Yes, let’s get out.', '¿Salimos del sol? — Sí, salgamos.', ['Should we ', ['c', 'get-out'], ' of the sun? — Yes, let’s ', ['c', 'get-out'], '.'], 'question'],
    ['l11', 'Do you get along with the crew? — Yes, we get along.', '¿Te llevas bien con la tripulación? — Sí, nos llevamos bien.', ['Do you ', ['c', 'get-along'], ' with the crew? — Yes, we ', ['c', 'get-along'], '.'], 'question'],
    ['l12', 'Are you ready to get going? — Yes, let’s get going.', '¿Listo para ponerse en marcha? — Sí, vámonos.', ['Are you ready to ', ['c', 'get-going'], '? — Yes, let’s ', ['c', 'get-going'], '.'], 'question'],
  ],
);

[GET_STORY_1, GET_STORY_2, GET_STORY_3].forEach((story) => {
  story.lines.forEach((line) => { line.pattern = 'story'; });
});
export const GET_STORIES = [GET_STORY_1, GET_STORY_2, GET_STORY_3, GET_STORY_4];