import fs from 'node:fs';

const GO_CHUNKS = [
  { id: 'go-home', phrase: 'go home', meaning: 'ir/volver a casa', note: 'Sin preposición: go home, no go to home.' },
  { id: 'go-to-work', phrase: 'go to work', meaning: 'ir al trabajo', note: 'La rutina de todos los días.' },
  { id: 'go-out', phrase: 'go out', meaning: 'salir', note: 'Salir de casa, de noche o de paseo.' },
  { id: 'go-on', phrase: 'go on', meaning: 'seguir / continuar', note: 'Seguir haciendo algo sin parar.' },
  { id: 'go-away', phrase: 'go away', meaning: 'irse / escaparse', note: 'Alejarse un rato o para siempre.' },
  { id: 'go-back', phrase: 'go back', meaning: 'volver / regresar', note: 'Regresar al lugar donde estabas.' },
  { id: 'go-through', phrase: 'go through', meaning: 'pasar por / atravesar', note: 'Cruzar un lugar o un momento difícil.' },
  { id: 'go-over', phrase: 'go over', meaning: 'cruzar / pasar a ver', note: 'Pasar por encima o acercarse a alguien.' },
  { id: 'go-along', phrase: 'go along', meaning: 'ir a lo largo de / junto a', note: 'Acompañar el camino de un río o una calle.' },
  { id: 'go-around', phrase: 'go around', meaning: 'rodear / dar la vuelta', note: 'Dar la vuelta a algo.' },
  { id: 'go-straight', phrase: 'go straight', meaning: 'ir derecho / seguir derecho', note: 'Sin doblar en las esquinas.' },
  { id: 'go-together', phrase: 'go together', meaning: 'ir juntos', note: 'El mismo plan, con compañía.' },
  { id: 'go-ahead', phrase: 'go ahead', meaning: 'adelante / sigue tú', note: 'Dar permiso para seguir o empezar.' },
  { id: 'go-by', phrase: 'go by', meaning: 'pasar por / ir en', note: 'Pasar cerca o viajar en un medio.' },
  { id: 'go-in', phrase: 'go in', meaning: 'entrar', note: 'Entrar por la puerta.' },
  { id: 'go-up', phrase: 'go up', meaning: 'subir', note: 'Escaleras, colinas y precios.' },
  { id: 'go-down', phrase: 'go down', meaning: 'bajar', note: 'Bajar a la calle, al sur o al fondo.' },
  { id: 'go-with', phrase: 'go with', meaning: 'ir con / acompañar', note: 'Acompañar a una persona.' },
];

const DO_CHUNKS = [
  { id: 'do-the-dishes', phrase: 'do the dishes', meaning: 'lavar los platos', note: 'El ritual de después de comer.' },
  { id: 'do-the-laundry', phrase: 'do the laundry', meaning: 'lavar la ropa', note: 'La ropa de la semana, en una sola tanda.' },
  { id: 'do-homework', phrase: 'do homework', meaning: 'hacer la tarea', note: 'Estudiantes y también adultos en clase.' },
  { id: 'do-the-shopping', phrase: 'do the shopping', meaning: 'hacer las compras', note: 'Comprar lo necesario en el mercado.' },
  { id: 'do-the-cooking', phrase: 'do the cooking', meaning: 'cocinar', note: 'Hacer la comida del día.' },
  { id: 'do-the-cleaning', phrase: 'do the cleaning', meaning: 'limpiar la casa', note: 'El orden del sábado en la mañana.' },
  { id: 'do-exercise', phrase: 'do exercise', meaning: 'hacer ejercicio', note: 'Sin gimnasio: en el parque vale.' },
  { id: 'do-nothing', phrase: 'do nothing', meaning: 'no hacer nada', note: 'Descansar sin culpa también cuenta.' },
  { id: 'do-something', phrase: 'do something', meaning: 'hacer algo', note: 'Algo bueno, algo especial, algo nuevo.' },
  { id: 'do-everything', phrase: 'do everything', meaning: 'hacer todo', note: 'Todo lo de la lista, sin dejar nada.' },
  { id: 'do-your-best', phrase: 'do your best', meaning: 'hacer tu mejor esfuerzo', note: 'Sin prometer perfección: solo tu mejor intento.' },
  { id: 'do-well', phrase: 'do well', meaning: 'ir bien / hacerlo bien', note: 'En la clase, en el trabajo, en la vida.' },
  { id: 'do-without', phrase: 'do without', meaning: 'pasar sin algo', note: 'Vivir sin eso, una semana o una vida.' },
  { id: 'do-over', phrase: 'do over', meaning: 'hacer de nuevo', note: 'Repetir sin miedo al error.' },
  { id: 'do-me-a-favor', phrase: 'do me a favor', meaning: 'hacerme un favor', note: 'Pedir y recibir ayuda con una sonrisa.' },
  { id: 'do-the-math', phrase: 'do the math', meaning: 'hacer los cálculos', note: 'Números despacio, con calculadora o a mano.' },
  { id: 'do-it', phrase: 'do it', meaning: 'hacerlo', note: 'La frase corta para terminar cualquier cosa.' },
  { id: 'do-business', phrase: 'do business', meaning: 'hacer negocios', note: 'Trato serio, en la oficina o en el mercado.' },
];

const PUT_CHUNKS = [
  { id: 'put-on', phrase: 'put on', meaning: 'ponerse (ropa) / poner (música, luz)', note: 'La chaqueta en invierno y la música en la fiesta: el mismo chunk.' },
  { id: 'put-off', phrase: 'put off', meaning: 'aplazar / posponer', note: 'Dejar para mañana lo de hoy.' },
  { id: 'put-away', phrase: 'put away', meaning: 'guardar en su sitio', note: 'Cada cosa en su lugar, cada noche.' },
  { id: 'put-down', phrase: 'put down', meaning: 'dejar / bajar', note: 'Dejar la taza, el teléfono o el nombre en la lista.' },
  { id: 'put-up', phrase: 'put up', meaning: 'montar / levantar', note: 'Montar un estante, una tienda o una foto.' },
  { id: 'put-out', phrase: 'put out', meaning: 'apagar (luz) / poner (comida)', note: 'Apagar la luz y poner el pan: dos caras.' },
  { id: 'put-in', phrase: 'put in', meaning: 'meter / introducir', note: 'El teléfono en el bolso, las horas en el trabajo.' },
  { id: 'put-together', phrase: 'put together', meaning: 'armar / unir piezas', note: 'Un estante, un plan o un informe.' },
  { id: 'put-back', phrase: 'put back', meaning: 'devolver a su sitio', note: 'Las sillas y las cosas vuelven a su lugar.' },
  { id: 'put-up-with', phrase: 'put up with', meaning: 'aguantar / soportar', note: 'El ruido de la calle, con paciencia.' },
  { id: 'put-aside', phrase: 'put aside', meaning: 'apartar', note: 'Apartar algo para después o para alguien.' },
  { id: 'put-through', phrase: 'put through', meaning: 'pasar (una llamada)', note: 'La secretaria pasa tu llamada.' },
  { id: 'put-in-order', phrase: 'put in order', meaning: 'poner en orden', note: 'Papeles, planes y fotos ordenaditos.' },
  { id: 'put-on-hold', phrase: 'put on hold', meaning: 'poner en pausa / dejar en espera', note: 'El proyecto espera, sin cancelarse.' },
  { id: 'put-your-hand-up', phrase: 'put your hand up', meaning: 'levantar la mano', note: 'En clase y en la reunión: quiero hablar.' },
  { id: 'put-in-touch', phrase: 'put in touch', meaning: 'poner en contacto', note: 'Presentar a dos personas que deben conocerse.' },
  { id: 'put-in-charge', phrase: 'put in charge', meaning: 'poner a cargo', note: 'Confiar una tarea a una persona.' },
  { id: 'put-down-roots', phrase: 'put down roots', meaning: 'echar raíces', note: 'Quedarse a vivir y a querer un lugar.' },
];

const HAVE_CHUNKS = [
  { id: 'have-breakfast', phrase: 'have breakfast', meaning: 'desayunar / tomar el desayuno', note: 'La primera comida, sin preposición.' },
  { id: 'have-lunch', phrase: 'have lunch', meaning: 'almorzar', note: 'La comida del mediodía.' },
  { id: 'have-dinner', phrase: 'have dinner', meaning: 'cenar', note: 'La comida de la noche, en casa o fuera.' },
  { id: 'have-coffee', phrase: 'have coffee', meaning: 'tomar café', note: 'Después de comer o con amigos.' },
  { id: 'have-a-shower', phrase: 'have a shower', meaning: 'ducharse', note: 'La ducha de cada mañana.' },
  { id: 'have-a-seat', phrase: 'have a seat', meaning: 'sentarse / tomar asiento', note: 'Invitación cortés: toma asiento.' },
  { id: 'have-a-look', phrase: 'have a look', meaning: 'echar un vistazo', note: 'Mirar algo rápido, sin compromiso.' },
  { id: 'have-a-break', phrase: 'have a break', meaning: 'hacer una pausa / descansar', note: 'Un respiro corto en medio del día.' },
  { id: 'have-a-meeting', phrase: 'have a meeting', meaning: 'tener una reunión', note: 'En la oficina, a las diez todos los días.' },
  { id: 'have-a-party', phrase: 'have a party', meaning: 'tener una fiesta / hacer una fiesta', note: 'Celebrar con amigos, en la calle o en casa.' },
  { id: 'have-a-day-off', phrase: 'have a day-off', meaning: 'tener el día libre', note: 'Sin trabajo: domingo o fiesta.' },
  { id: 'have-fun', phrase: 'have fun', meaning: 'divertirse', note: 'Pasarla bien sin complicarse.' },
  { id: 'have-a-good-time', phrase: 'have a good time', meaning: 'pasar un buen rato', note: 'El rato feliz de cada semana.' },
  { id: 'have-time', phrase: 'have time', meaning: 'tener tiempo', note: 'Tiempo para caminar, leer o ayudar.' },
  { id: 'have-a-question', phrase: 'have a question', meaning: 'tener una pregunta', note: 'Levantar la mano y preguntar.' },
  { id: 'have-a-problem', phrase: 'have a problem', meaning: 'tener un problema', note: 'Algo que resolver, con ayuda si hace falta.' },
  { id: 'have-to', phrase: 'have to', meaning: 'tener que', note: 'La obligación de todos los días.' },
  { id: 'have-a-chance', phrase: 'have a chance', meaning: 'tener una oportunidad', note: 'La oportunidad de hacerlo bien.' },
];

const COME_CHUNKS = [
  { id: 'come-home', phrase: 'come home', meaning: 'llegar/volver a casa', note: 'Sin preposición: come home, no come to home.' },
  { id: 'come-to-work', phrase: 'come to work', meaning: 'llegar al trabajo / ir al trabajo', note: 'La llegada de cada mañana.' },
  { id: 'come-in', phrase: 'come in', meaning: 'entrar', note: 'Pasar la puerta, con saludo.' },
  { id: 'come-out', phrase: 'come out', meaning: 'salir (de un lugar)', note: 'Salir del café, de la casa, del cine.' },
  { id: 'come-back', phrase: 'come back', meaning: 'volver / regresar', note: 'Regresar al lugar de antes.' },
  { id: 'come-over', phrase: 'come over', meaning: 'venirse de visita / pasarse', note: 'La visita breve y alegre.' },
  { id: 'come-along', phrase: 'come along', meaning: 'venir a lo largo de / acompañar en el camino', note: 'Acompañar el camino de alguien.' },
  { id: 'come-through', phrase: 'come through', meaning: 'pasar por', note: 'Pasar por una puerta o una calle.' },
  { id: 'come-up', phrase: 'come up', meaning: 'subir / ocurrírsele a alguien', note: 'Subir escaleras y también idear (come up with).' },
  { id: 'come-down', phrase: 'come down', meaning: 'bajar', note: 'Bajar con té, con papeles o con noticias.' },
  { id: 'come-together', phrase: 'come together', meaning: 'reunirse / venir juntos', note: 'Juntarse en un mismo sitio.' },
  { id: 'come-with', phrase: 'come with', meaning: 'venir con / acompañar', note: 'Acompañar a una persona.' },
  { id: 'come-here', phrase: 'come here', meaning: 'venir aquí', note: 'El aquí de cada día.' },
  { id: 'come-early', phrase: 'come early', meaning: 'llegar temprano', note: 'Antes que todos, con café.' },
  { id: 'come-late', phrase: 'come late', meaning: 'llegar tarde', note: 'Lo que tratamos de evitar.' },
  { id: 'come-on', phrase: 'come on', meaning: 'vamos / ánimo', note: 'El empujón amable para seguir.' },
  { id: 'come-first', phrase: 'come first', meaning: 'llegar primero', note: 'El primero de la reunión.' },
  { id: 'come-to-mind', phrase: 'come to mind', meaning: 'ocurrirse / venir a la mente', note: 'Una idea o un nombre que aparece solo.' },
];

const CONTRACTIONS_CHUNKS = [
  { id: 'gonna-take', phrase: 'gonna take', meaning: 'voy a tomar', note: 'going to, en sonido rápido: gonna.' },
  { id: 'gonna-go', phrase: 'gonna go', meaning: 'voy a ir', note: 'El plan inmediato de la tarde.' },
  { id: 'gonna-be', phrase: 'gonna be', meaning: 'voy a ser/estar', note: 'Llegar tarde, estar listo, ser bueno.' },
  { id: 'wanna-go', phrase: 'wanna go', meaning: 'quiero ir', note: 'want to, hablado: wanna.' },
  { id: 'wanna-eat', phrase: 'wanna eat', meaning: 'quiero comer', note: 'El antojo de la noche.' },
  { id: 'gotta-go', phrase: 'gotta go', meaning: 'tengo que ir', note: 'got to, hablado: gotta.' },
  { id: 'gotta-be', phrase: 'gotta be', meaning: 'tengo que estar/ser', note: 'A tiempo, listo, en la estación.' },
  { id: 'gotta-have', phrase: 'gotta have', meaning: 'tengo que tener', note: 'Dinero, boleto y lo necesario.' },
  { id: 'kinda-tired', phrase: 'kinda tired', meaning: 'medio cansado', note: 'kind of, suavizando: kinda.' },
  { id: 'kinda-like', phrase: 'kinda like', meaning: 'gustar bastante / medio gustar', note: 'Me gusta, mas o menos.' },
  { id: 'sorta-ready', phrase: 'sorta ready', meaning: 'mas o menos listo', note: 'sort of, hablado: sorta.' },
  { id: 'a-lotta', phrase: 'a lotta', meaning: 'un monton de', note: 'lot of, muy rapido: a lotta.' },
  { id: 'outta-here', phrase: 'outta here', meaning: 'fuera de aqui', note: 'out of here, hablado: outta.' },
  { id: 'gimme-a-break', phrase: 'gimme a break', meaning: 'dame un respiro', note: 'give me, hablado: gimme.' },
  { id: 'lemme-see', phrase: 'lemme see', meaning: 'dejame ver', note: 'let me, hablado: lemme.' },
  { id: 'i-dunno', phrase: 'I dunno', meaning: 'no se', note: 'do not know, hablado: dunno.' },
  { id: 'aint-got', phrase: "ain't got", meaning: 'no tengo', note: 'ain\'t got: la forma hablada de no tener.' },
  { id: 'yeah-lets', phrase: "yeah, let's", meaning: 'si, vamos', note: 'La respuesta rapida y de acuerdo.' },
];

const L = function (t, es) { return { t: t, es: es }; };
const Q = function (t, es) { return { t: t, es: es, pattern: 'question' }; };

const GO_STORIES_RAW = [
  {
    id: 'go-story-1', title: 'Going to Work', subtitle: 'La mañana camino al trabajo \u00b7 GO en ruta', duration: '02:30',
    chunkIds: ['go-to-work','go-out','go-by','go-together','go-along','go-around','go-in','go-ahead','go-up','go-back','go-through','go-on'],
    lines: [
      L('Every morning, I [go-to-work:go to work] early.', 'Cada mañana voy al trabajo temprano.'),
      L('I [go-out:go out] of my door and [go-by:go by] bus.', 'Salgo de mi puerta y voy en bus.'),
      L('Marta and I [go-together:go together] to the stop.', 'Marta y yo vamos juntos a la parada.'),
      L('We [go-along:go along] the river slowly.', 'Vamos despacio junto al río.'),
      L('The bus [go-around:goes around] the old square.', 'El bus rodea la plaza vieja.'),
      L('At the office, I [go-in:go in] with a smile.', 'En la oficina entro con una sonrisa.'),
      L('My boss says, "[go-ahead:Go ahead], start your day."', 'Mi jefe dice «adelante, empieza tu día».'),
      L('I [go-up:go up] the stairs to my desk.', 'Subo las escaleras a mi escritorio.'),
      L('At noon, I [go-back:go back] home for lunch.', 'Al mediodía vuelvo a casa a almorzar.'),
      L('After lunch, I [go-out:go out] again and [go-to-work:go to work] on foot.', 'Después de almorzar salgo otra vez y voy al trabajo a pie.'),
      L('Leo [go-through:goes through] the door with coffee.', 'Leo pasa por la puerta con café.'),
      L('We [go-on:go on] with our work until six.', 'Seguimos con nuestro trabajo hasta las seis.'),
    ],
  },
  {
    id: 'go-story-2', title: 'A Trip to the Coast', subtitle: 'Una escapada a la costa \u00b7 GO de viaje', duration: '02:30',
    chunkIds: ['go-away','go-with','go-by','go-through','go-over','go-along','go-around','go-straight','go-out','go-on','go-back','go-home'],
    lines: [
      L('On Saturday, we [go-away:go away] for one day.', 'El sábado nos escapamos por un día.'),
      L('Leo and I [go-with:go with] Marta to the coast road.', 'Leo y yo vamos con Marta a la carretera de la costa.'),
      L('We [go-by:go by] train to the small town.', 'Vamos en tren al pueblo pequeño.'),
      L('The train [go-through:goes through] green hills.', 'El tren pasa por colinas verdes.'),
      L('We [go-over:go over] a long bridge together.', 'Cruzamos un puente largo juntos.'),
      L('We [go-along:go along] the beach all morning.', 'Caminamos por la playa toda la mañana.'),
      L('At noon, we [go-around:go around] the little port.', 'Al mediodía rodeamos el puerto pequeño.'),
      L('A sign says, "[go-straight:Go straight] to the beach."', 'Un letrero dice «sigue derecho a la playa».'),
      L('We [go-out:go out] on a small boat.', 'Salimos en un bote pequeño.'),
      L('The boat [go-on:goes on] slowly in the sun.', 'El bote sigue despacio bajo el sol.'),
      L('At five, we [go-back:go back] to the station.', 'A las cinco volvemos a la estación.'),
      L('At night, we [go-home:go home] tired and happy.', 'De noche volvemos a casa cansados y felices.'),
    ],
  },
  {
    id: 'go-story-3', title: 'Going Up the Hill', subtitle: 'El domingo en la colina \u00b7 GO de paseo', duration: '02:30',
    chunkIds: ['go-out','go-together','go-up','go-through','go-along','go-ahead','go-straight','go-around','go-down','go-over','go-on','go-back','go-home'],
    lines: [
      L('On Sunday, we [go-out:go out] early to the hill.', 'El domingo salimos temprano a la colina.'),
      L('Leo and I [go-together:go together] with Marta.', 'Leo y yo vamos juntos con Marta.'),
      L('We [go-up:go up] the stone steps slowly.', 'Subimos despacio los escalones de piedra.'),
      L('We [go-through:go through] the trees and [go-along:go along] the river.', 'Pasamos por los árboles y seguimos junto al río.'),
      L('"[go-ahead:Go ahead]," Marta says. "I am right here."', '«Adelante», dice Marta. «Estoy justo aquí».'),
      L('We [go-straight:go straight] to the top of the hill.', 'Vamos derecho a la cima de la colina.'),
      L('We [go-around:go around] the old tower and rest.', 'Rodeamos la torre vieja y descansamos.'),
      L('From the top, we [go-down:go down] to the lake.', 'Desde la cima bajamos al lago.'),
      L('We [go-over:go over] a small wooden bridge.', 'Cruzamos un puente pequeño de madera.'),
      L('The path [go-on:goes on] under the trees.', 'El camino sigue bajo los árboles.'),
      L('At noon, we [go-back:go back] to the village.', 'Al mediodía volvemos al pueblo.'),
      L('We [go-home:go home] with flowers in our hands.', 'Volvemos a casa con flores en las manos.'),
    ],
  },
  {
    id: 'go-story-4', title: 'After the Rain', subtitle: 'Ayudando en el mercado \u00b7 GO bajo la lluvia', duration: '02:30',
    chunkIds: ['go-over','go-in','go-out','go-by','go-through','go-around','go-on','go-with','go-away','go-back','go-to-work','go-home'],
    lines: [
      L('After the rain, I [go-over:go over] to Don Luis\'s market.', 'Después de la lluvia voy al mercado de Don Luis.'),
      L('I [go-in:go in] and say hello to Marta.', 'Entro y saludo a Marta.'),
      L('We [go-out:go out] with boxes of fruit.', 'Salimos con cajas de fruta.'),
      L('Leo [go-by:goes by] bike to help us.', 'Leo viene en bici a ayudarnos.'),
      L('He [go-through:goes through] the wet street slowly.', 'Pasa despacio por la calle mojada.'),
      L('We [go-around:go around] the puddles with the boxes.', 'Rodeamos los charcos con las cajas.'),
      L('"[go-on:Go on]," Don Luis says. "The market opens tomorrow."', '«Sigan», dice Don Luis. «El mercado abre mañana».'),
      L('I [go-with:go with] Leo and carry the last box.', 'Voy con Leo y cargo la última caja.'),
      L('The rain [go-away:goes away] and the sun comes back.', 'La lluvia se va y vuelve el sol.'),
      L('At night, we [go-back:go back] home together.', 'De noche volvemos a casa juntos.'),
      L('Tomorrow, Leo [go-to-work:goes to work] with us again.', 'Mañana Leo va al trabajo con nosotros otra vez.'),
      L('And I [go-home:go home] with a big smile.', 'Y yo llego a casa con una sonrisa grande.'),
    ],
  },
  {
    id: 'go-story-5', title: 'Going Places', subtitle: 'Preguntas y respuestas cotidianas \u00b7 12 chunks de GO', duration: '02:20',
    chunkIds: ['go-to-work','go-home','go-out','go-together','go-with','go-by','go-straight','go-back','go-up','go-down','go-on','go-in'],
    lines: [
      Q('Do you [go-to-work:go to work] by bus? \u2014 Yes, I [go-to-work:go to work] by bus.', '¿Vas al trabajo en bus? \u2014 Sí, voy al trabajo en bus.'),
      Q('Do you [go-home:go home] for lunch? \u2014 Yes, I [go-home:go home] at noon.', '¿Vuelves a casa a almorzar? \u2014 Sí, vuelvo a casa al mediodía.'),
      Q('Shall we [go-out:go out] tonight? \u2014 Yes, let\'s [go-out:go out] at seven.', '¿Salimos esta noche? \u2014 Sí, salgamos a las siete.'),
      Q('Do we [go-together:go together] to the fair? \u2014 Yes, we [go-together:go together] on Saturday.', '¿Vamos juntos a la feria? \u2014 Sí, vamos juntos el sábado.'),
      Q('Can I [go-with:go with] you? \u2014 Of course, [go-with:go with] Marta and me.', '¿Puedo ir contigo? \u2014 Claro, ve con Marta y conmigo.'),
      Q('Does the bus [go-by:go by] your house? \u2014 Yes, it [go-by:goes by] my house every hour.', '¿El bus pasa por tu casa? \u2014 Sí, pasa por mi casa cada hora.'),
      Q('When do we [go-back:go back]? \u2014 We [go-back:go back] at six.', '¿Cuándo volvemos? \u2014 Volvemos a las seis.'),
      Q('Should we [go-straight:go straight] home? \u2014 No, let\'s [go-straight:go straight] to the market first.', '¿Vamos directo a casa? \u2014 No, vamos primero directo al mercado.'),
      Q('Do you [go-up:go up] the hill on Sundays? \u2014 Yes, we [go-up:go up] in the morning.', '¿Subes la colina los domingos? \u2014 Sí, subimos en la mañana.'),
      Q('Do you [go-down:go down] to the beach in summer? \u2014 Yes, we [go-down:go down] every weekend.', '¿Bajas a la playa en verano? \u2014 Sí, bajamos cada fin de semana.'),
      Q('Are you ready to [go-on:go on]? \u2014 Yes, let\'s [go-on:go on].', '¿Listo para seguir? \u2014 Sí, sigamos.'),
      Q('Do we [go-in:go in] through this door? \u2014 Yes, we [go-in:go in] here.', '¿Entramos por esta puerta? \u2014 Sí, entramos por aquí.'),
    ],
  },
];

const DO_STORIES_RAW = [
  {
    id: 'do-story-1', title: 'At Home', subtitle: 'Los oficios de la casa \u00b7 DO en casa', duration: '02:30',
    chunkIds: ['do-the-dishes','do-the-cooking','do-homework','do-the-laundry','do-the-cleaning','do-exercise','do-nothing','do-something','do-everything','do-your-best','do-well','do-it'],
    lines: [
      L('Every morning, I [do-the-dishes:do the dishes] after breakfast.', 'Cada mañana lavo los platos después del desayuno.'),
      L('Marta [do-the-cooking:does the cooking] at noon.', 'Marta cocina al mediodía.'),
      L('Leo [do-homework:does homework] after his class.', 'Leo hace la tarea después de su clase.'),
      L('On Friday, I [do-the-laundry:do the laundry] with Marta.', 'El viernes lavo la ropa con Marta.'),
      L('We [do-the-cleaning:do the cleaning] on Saturday morning.', 'Limpiamos la casa el sábado en la mañana.'),
      L('I [do-exercise:do exercise] before work every day.', 'Hago ejercicio antes del trabajo todos los días.'),
      L('On Sunday, I [do-nothing:do nothing] all afternoon.', 'El domingo no hago nada toda la tarde.'),
      L('Marta always [do-something:does something] for Don Luis.', 'Marta siempre hace algo para Don Luis.'),
      L('Don Luis [do-everything:does everything] for his market.', 'Don Luis hace todo por su mercado.'),
      L('I [do-your-best:do my best] at work every day.', 'Hago mi mejor esfuerzo en el trabajo todos los días.'),
      L('Leo [do-well:does well] in his new class.', 'A Leo le va bien en su clase nueva.'),
      L('We [do-it:do it] together, slowly and happy.', 'Lo hacemos juntos, despacio y felices.'),
    ],
  },
  {
    id: 'do-story-2', title: 'At the Office', subtitle: 'El trabajo y los numeros \u00b7 DO en la oficina', duration: '02:30',
    chunkIds: ['do-business','do-the-math','do-your-best','do-well','do-over','do-everything','do-something','do-the-shopping','do-nothing','do-it'],
    lines: [
      L('At the office, we [do-business:do business] with new clients.', 'En la oficina hacemos negocios con clientes nuevos.'),
      L('I [do-the-math:do the math] for the new project.', 'Hago los cálculos del proyecto nuevo.'),
      L('Leo [do-the-math:does the math] with a calculator.', 'Leo hace los cálculos con una calculadora.'),
      L('The boss says, "[do-your-best:Do your best] today."', 'El jefe dice «haz tu mejor esfuerzo hoy».'),
      L('Marta [do-well:does well] with the numbers.', 'A Marta le va bien con los números.'),
      L('If there is a mistake, we [do-over:do it over].', 'Si hay un error, lo hacemos de nuevo.'),
      L('I [do-everything:do everything] on my list before noon.', 'Hago todo en mi lista antes del mediodía.'),
      L('Marta [do-something:does something] new every Friday.', 'Marta hace algo nuevo cada viernes.'),
      L('We [do-the-shopping:do the shopping] for the office party.', 'Compramos las cosas para la fiesta de la oficina.'),
      L('At lunch, I [do-nothing:do nothing] and drink coffee.', 'Al almuerzo no hago nada y tomo café.'),
      L('Leo [do-it:does it] fast and well.', 'Leo lo hace rápido y bien.'),
      L('We [do-your-best:do our best] until six.', 'Hacemos nuestro mejor esfuerzo hasta las seis.'),
    ],
  },
  {
    id: 'do-story-3', title: 'The Market Day', subtitle: 'El sabado de compras \u00b7 DO en el mercado', duration: '02:30',
    chunkIds: ['do-the-shopping','do-me-a-favor','do-the-cooking','do-the-cleaning','do-the-dishes','do-without','do-something','do-everything','do-nothing','do-the-laundry','do-it','do-well'],
    lines: [
      L('On Saturday, we [do-the-shopping:do the shopping] at the market.', 'El sábado compramos en el mercado.'),
      L('Don Luis [do-me-a-favor:does me a favor] with free oranges.', 'Don Luis me hace un favor con naranjas gratis.'),
      L('Marta [do-the-cooking:does the cooking] at home.', 'Marta cocina en casa.'),
      L('I [do-the-cleaning:do the cleaning] after lunch.', 'Limpio la casa después del almuerzo.'),
      L('Leo [do-the-dishes:does the dishes] without a word.', 'Leo lava los platos sin decir una palabra.'),
      L('We can [do-without:do without] sugar this week.', 'Podemos pasar sin azúcar esta semana.'),
      L('Marta [do-something:does something] special for dinner.', 'Marta hace algo especial para la cena.'),
      L('Don Luis [do-everything:does everything] for his neighbors.', 'Don Luis hace todo por sus vecinos.'),
      L('On Sunday, I [do-nothing:do nothing] in the morning.', 'El domingo en la mañana no hago nada.'),
      L('I [do-the-laundry:do the laundry] in the afternoon sun.', 'Lavo la ropa bajo el sol de la tarde.'),
      L('Leo [do-it:does it] well and sings.', 'Leo lo hace bien y canta.'),
      L('We [do-well:do well] with a small happy house.', 'Nos va bien con una casa pequeña y feliz.'),
    ],
  },
  {
    id: 'do-story-4', title: 'Leo\'s Homework', subtitle: 'Leo estudia en las tardes \u00b7 DO aprendiendo', duration: '02:30',
    chunkIds: ['do-homework','do-the-math','do-your-best','do-over','do-me-a-favor','do-nothing','do-something','do-everything','do-well','do-exercise','do-it'],
    lines: [
      L('Leo [do-homework:does his homework] every evening.', 'Leo hace su tarea todas las tardes.'),
      L('He [do-the-math:does the math] with Marta.', 'Hace los cálculos con Marta.'),
      L('"[do-your-best:Do your best]," Marta says.', '«Haz tu mejor esfuerzo», dice Marta.'),
      L('Leo [do-over:does it over] again.', 'Leo lo hace de nuevo.'),
      L('Marta [do-me-a-favor:does me a favor] with the difficult numbers.', 'Marta me hace un favor con los números difíciles.'),
      L('I [do-nothing:do nothing] but watch and smile.', 'Yo no hago nada más que mirar y sonreír.'),
      L('Leo [do-something:does something] right at last.', 'Leo al fin hace algo bien.'),
      L('He [do-everything:does everything] alone today.', 'Hoy hace todo solo.'),
      L('Marta says, "You [do-well:do well], Leo."', 'Marta dice «te va bien, Leo».'),
      L('At night, we [do-exercise:do exercise] in the park.', 'De noche hacemos ejercicio en el parque.'),
      L('Leo [do-it:does it] again tomorrow.', 'Leo lo hace otra vez mañana.'),
      L('We all [do-your-best:do our best], every day.', 'Todos hacemos nuestro mejor esfuerzo, todos los días.'),
    ],
  },
  {
    id: 'do-story-5', title: 'Do It Today', subtitle: 'Preguntas y respuestas cotidianas \u00b7 12 chunks de DO', duration: '02:20',
    chunkIds: ['do-the-dishes','do-homework','do-the-shopping','do-the-cooking','do-exercise','do-nothing','do-me-a-favor','do-your-best','do-over','do-without','do-the-math','do-business'],
    lines: [
      Q('Do you [do-the-dishes:do the dishes] after dinner? \u2014 Yes, I [do-the-dishes:do the dishes] after dinner.', '¿Lavas los platos después de cenar? \u2014 Sí, lavo los platos después de cenar.'),
      Q('Do you [do-homework:do homework] every evening? \u2014 Yes, I [do-homework:do homework] at night.', '¿Haces la tarea todas las tardes? \u2014 Sí, hago la tarea de noche.'),
      Q('Shall we [do-the-shopping:do the shopping] on Saturday? \u2014 Yes, let\'s [do-the-shopping:do the shopping] together.', '¿Compramos el sábado? \u2014 Sí, compremos juntos.'),
      Q('Do you [do-the-cooking:do the cooking] or the cleaning? \u2014 I [do-the-cooking:do the cooking] on weekdays.', '¿Cocinas o limpias? \u2014 Cocino entre semana.'),
      Q('Do you [do-exercise:do exercise] in the morning? \u2014 Yes, I [do-exercise:do exercise] before work.', '¿Haces ejercicio en la mañana? \u2014 Sí, hago ejercicio antes del trabajo.'),
      Q('Do you ever [do-nothing:do nothing] on Sundays? \u2014 Yes, I [do-nothing:do nothing] all day.', '¿Alguna vez no haces nada los domingos? \u2014 Sí, no hago nada todo el día.'),
      Q('Can you [do-me-a-favor:do me a favor] today? \u2014 Yes, I can [do-me-a-favor:do you a favor] now.', '¿Puedes hacerme un favor hoy? \u2014 Sí, te hago un favor ahora.'),
      Q('Do you [do-your-best:do your best] at work? \u2014 Yes, I [do-your-best:do my best] every day.', '¿Haces tu mejor esfuerzo en el trabajo? \u2014 Sí, hago mi mejor esfuerzo todos los días.'),
      Q('Do we [do-over:do it over] tomorrow? \u2014 Yes, let\'s [do-over:do it over].', '¿Lo hacemos de nuevo mañana? \u2014 Sí, hagámoslo de nuevo.'),
      Q('Can we [do-without:do without] sugar this week? \u2014 Yes, we can [do-without:do without] sugar.', '¿Podemos pasar sin azúcar esta semana? \u2014 Sí, podemos pasar sin azúcar.'),
      Q('Do you [do-the-math:do the math] fast? \u2014 No, I [do-the-math:do the math] slowly.', '¿Haces los cálculos rápido? \u2014 No, los hago despacio.'),
      Q('Do you [do-business:do business] with Don Luis? \u2014 Yes, I [do-business:do business] at his market.', '¿Haces negocios con Don Luis? \u2014 Sí, hago negocios en su mercado.'),
    ],
  },
];

const PUT_STORIES_RAW = [
  {
    id: 'put-story-1', title: 'Getting Ready', subtitle: 'La mañana en casa \u00b7 PUT poniéndome listo', duration: '02:30',
    chunkIds: ['put-on','put-away','put-down','put-in','put-out','put-in-order','put-aside','put-together','put-back'],
    lines: [
      L('I [put-on:put on] my jacket every morning.', 'Me pongo la chaqueta cada mañana.'),
      L('I [put-on:put on] my shoes by the door.', 'Me pongo los zapatos junto a la puerta.'),
      L('We [put-away:put away] the clean dishes together.', 'Guardamos juntos los platos limpios.'),
      L('I [put-down:put down] my cup and open the window.', 'Dejo mi taza y abro la ventana.'),
      L('I [put-in:put my phone in] my bag.', 'Guardo el teléfono en mi bolso.'),
      L('We [put-out:put out] the lights at night.', 'Apagamos las luces de noche.'),
      L('Marta [put-in-order:puts her plans in order].', 'Marta ordena sus planes.'),
      L('I [put-aside:put the box aside] for Don Luis.', 'Aparto la caja para Don Luis.'),
      L('Leo [put-together:puts together] a small shelf.', 'Leo arma un estante pequeño.'),
      L('We [put-back:put the chairs back] in their place.', 'Devolvemos las sillas a su sitio.'),
      L('Marta [put-out:puts out] bread for breakfast.', 'Marta pone pan para el desayuno.'),
      L('I [put-on:put on] my coat and go to work.', 'Me pongo el abrigo y voy al trabajo.'),
    ],
  },
  {
    id: 'put-story-2', title: 'At the Office', subtitle: 'La oficina y las llamadas \u00b7 PUT trabajando', duration: '02:30',
    chunkIds: ['put-together','put-in-order','put-in-charge','put-in-touch','put-through','put-off','put-away','put-your-hand-up','put-on-hold','put-down'],
    lines: [
      L('At the office, we [put-together:put together] a new plan.', 'En la oficina armamos un plan nuevo.'),
      L('Marta [put-in-order:puts the papers in order].', 'Marta ordena los papeles.'),
      L('The boss [put-in-charge:puts Leo in charge] of the list.', 'El jefe pone a Leo a cargo de la lista.'),
      L('I [put-in-touch:put Don Luis in touch] with the boss.', 'Pongo a Don Luis en contacto con el jefe.'),
      L('The secretary [put-through:puts through] my call to Marta.', 'La secretaria pasa mi llamada a Marta.'),
      L('We [put-off:put the meeting off] until Monday.', 'Aplazamos la reunión hasta el lunes.'),
      L('I [put-away:put the files away] in the drawer.', 'Guardo los archivos en el cajón.'),
      L('Leo [put-your-hand-up:puts his hand up] in the meeting.', 'Leo levanta la mano en la reunión.'),
      L('The boss [put-on-hold:puts our project on hold] for a week.', 'El jefe deja nuestro proyecto en pausa por una semana.'),
      L('Marta [put-together:puts together] the final report.', 'Marta arma el informe final.'),
      L('I [put-down:put my phone down] and listen.', 'Dejo el teléfono y escucho.'),
      L('We [put-in-order:put everything in order] before lunch.', 'Ordenamos todo antes del almuerzo.'),
    ],
  },
  {
    id: 'put-story-3', title: 'Moving Day', subtitle: 'La mudanza de Leo \u00b7 PUT armando su casa', duration: '02:30',
    chunkIds: ['put-up','put-down-roots','put-in','put-away','put-back','put-on','put-aside','put-in-order','put-out','put-down','put-together','put-your-hand-up'],
    lines: [
      L('Today we [put-up:put up] a small shelf for Leo.', 'Hoy montamos un estante pequeño para Leo.'),
      L('Leo [put-down-roots:puts down roots] in his new street.', 'Leo echa raíces en su calle nueva.'),
      L('We [put-in:put the boxes in] the corner.', 'Ponemos las cajas en la esquina.'),
      L('Marta [put-away:puts away] Leo\'s books.', 'Marta guarda los libros de Leo.'),
      L('I [put-back:put back] the chairs in their place.', 'Devuelvo las sillas a su sitio.'),
      L('We [put-on:put on] music and work happily.', 'Ponemos música y trabajamos felices.'),
      L('Leo [put-aside:puts some old photos aside].', 'Leo aparta unas fotos viejas.'),
      L('Marta [put-in-order:puts her plants in order] by the window.', 'Marta ordena sus plantas junto a la ventana.'),
      L('Don Luis [put-out:puts out] bread and cheese for us.', 'Don Luis pone pan y queso para nosotros.'),
      L('Leo [put-down:puts down] his new key with a smile.', 'Leo deja su llave nueva con una sonrisa.'),
      L('We [put-together:put together] Leo\'s small bed.', 'Armamos la cama pequeña de Leo.'),
      L('Leo [put-your-hand-up:puts his hand up]: "Thank you, friends!"', 'Leo levanta la mano: «¡Gracias, amigos!».'),
    ],
  },
  {
    id: 'put-story-4', title: 'A Busy Week', subtitle: 'Una semana llena \u00b7 PUT sin parar', duration: '02:30',
    chunkIds: ['put-off','put-up-with','put-on-hold','put-in-charge','put-in-touch','put-through','put-away','put-down','put-in','put-on','put-back','put-down-roots'],
    lines: [
      L('This week, we [put-off:put off] our trip to the coast.', 'Esta semana aplazamos nuestro viaje a la costa.'),
      L('The street noise is hard, but we [put-up-with:put up with] it.', 'El ruido de la calle es fuerte, pero lo aguantamos.'),
      L('We [put-on-hold:put our trip on hold] for a week.', 'Dejamos nuestro viaje en pausa por una semana.'),
      L('Marta [put-in-charge:puts Leo in charge] of the market list.', 'Marta pone a Leo a cargo de la lista del mercado.'),
      L('I [put-in-touch:put Don Luis in touch] with Leo.', 'Pongo a Don Luis en contacto con Leo.'),
      L('Leo [put-through:puts through] the call to Marta.', 'Leo pasa la llamada a Marta.'),
      L('We [put-away:put away] the market boxes together.', 'Guardamos juntos las cajas del mercado.'),
      L('I [put-down:put my name down] for the evening class.', 'Me apunto en la clase de la tarde.'),
      L('Marta [put-in:puts in] her hours at the office.', 'Marta cumple sus horas en la oficina.'),
      L('Leo [put-on:puts on] his best shirt for the fair.', 'Leo se pone su mejor camisa para la feria.'),
      L('We [put-back:put everything back] in its place.', 'Devolvemos todo a su sitio.'),
      L('At last, we [put-down-roots:put down roots] in this happy street.', 'Al fin echamos raíces en esta calle feliz.'),
    ],
  },
  {
    id: 'put-story-5', title: 'Put It There', subtitle: 'Preguntas y respuestas cotidianas \u00b7 12 chunks de PUT', duration: '02:20',
    chunkIds: ['put-on','put-away','put-down','put-out','put-in-order','put-off','put-your-hand-up','put-in-charge','put-in-touch','put-back','put-aside','put-down-roots'],
    lines: [
      Q('Do you [put-on:put on] your jacket in winter? \u2014 Yes, I [put-on:put on] my jacket every day.', '¿Te pones la chaqueta en invierno? \u2014 Sí, me la pongo todos los días.'),
      Q('Do we [put-away:put away] the dishes after dinner? \u2014 Yes, we [put-away:put away] the dishes together.', '¿Guardamos los platos después de cenar? \u2014 Sí, los guardamos juntos.'),
      Q('Do you [put-down:put your phone down] at meals? \u2014 Yes, I [put-down:put my phone down] at lunch.', '¿Dejas el teléfono en las comidas? \u2014 Sí, lo dejo en el almuerzo.'),
      Q('Shall we [put-out:put out] the lights? \u2014 Yes, let\'s [put-out:put out] the lights now.', '¿Apagamos las luces? \u2014 Sí, apaguémoslas ahora.'),
      Q('Do you [put-in-order:put your photos in order]? \u2014 Yes, I [put-in-order:put my photos in order] every Sunday.', '¿Ordenas tus fotos? \u2014 Sí, las ordeno cada domingo.'),
      Q('Can we [put-off:put the meeting off]? \u2014 Yes, let\'s [put-off:put it off] until Monday.', '¿Podemos aplazar la reunión? \u2014 Sí, aplazémosla hasta el lunes.'),
      Q('Do you [put-your-hand-up:put your hand up] in class? \u2014 Yes, I [put-your-hand-up:put my hand up] very often.', '¿Levantas la mano en clase? \u2014 Sí, levanto la mano muy seguido.'),
      Q('Will Marta [put-in-charge:put Leo in charge]? \u2014 Yes, she\'ll [put-in-charge:put Leo in charge].', '¿Marta pondrá a Leo a cargo? \u2014 Sí, lo pondrá a cargo.'),
      Q('Can you [put-in-touch:put me in touch] with Don Luis? \u2014 Yes, I\'ll [put-in-touch:put you in touch] with him.', '¿Puedes ponerme en contacto con Don Luis? \u2014 Sí, te pongo en contacto con él.'),
      Q('Do we [put-back:put the chairs back]? \u2014 Yes, we [put-back:put the chairs back] now.', '¿Devolvemos las sillas? \u2014 Sí, devolvámoslas ahora.'),
      Q('Did you [put-aside:put your books aside]? \u2014 Yes, I [put-aside:put my books aside] yesterday.', '¿Apartaste tus libros? \u2014 Sí, los aparté ayer.'),
      Q('Do you [put-down-roots:put down roots] here? \u2014 Yes, I [put-down-roots:put down roots] in this street.', '¿Echas raíces aquí? \u2014 Sí, echo raíces en esta calle.'),
    ],
  },
];

const HAVE_STORIES_RAW = [
  {
    id: 'have-story-1', title: 'A Normal Day', subtitle: 'La rutina de todos los dias \u00b7 HAVE cada dia', duration: '02:30',
    chunkIds: ['have-a-shower','have-breakfast','have-lunch','have-coffee','have-a-meeting','have-a-question','have-a-problem','have-a-break','have-time','have-dinner','have-a-chance','have-a-good-time','have-to'],
    lines: [
      L('Every morning, I [have-a-shower:have a shower] and [have-breakfast:have breakfast] early.', 'Cada mañana me ducho y desayuno temprano.'),
      L('Marta [have-lunch:has lunch] at the office with Leo.', 'Marta almuerza en la oficina con Leo.'),
      L('We [have-coffee:have coffee] after lunch together.', 'Tomamos café juntos después del almuerzo.'),
      L('I [have-a-meeting:have a meeting] at ten every day.', 'Tengo una reunión a las diez todos los días.'),
      L('Leo [have-a-question:has a question] for the boss.', 'Leo tiene una pregunta para el jefe.'),
      L('Marta [have-a-problem:has a problem] with the printer.', 'Marta tiene un problema con la impresora.'),
      L('We [have-a-break:have a break] at noon.', 'Hacemos una pausa al mediodía.'),
      L('I [have-time:have time] for a walk after work.', 'Tengo tiempo para caminar después del trabajo.'),
      L('At night, we [have-dinner:have dinner] at home.', 'De noche cenamos en casa.'),
      L('Leo [have-a-chance:has a chance] with his new project.', 'Leo tiene una oportunidad con su proyecto nuevo.'),
      L('We [have-a-good-time:have a good time] at the small market.', 'Pasamos un buen rato en el mercado pequeño.'),
      L('I [have-to:have to] go home at six.', 'Tengo que irme a casa a las seis.'),
    ],
  },
  {
    id: 'have-story-2', title: 'The Weekend Party', subtitle: 'La fiesta de la calle \u00b7 HAVE celebrando', duration: '02:30',
    chunkIds: ['have-a-party','have-a-day-off','have-lunch','have-a-good-time','have-fun','have-coffee','have-a-look','have-a-seat','have-a-break','have-time','have-a-chance','have-dinner'],
    lines: [
      L('On Saturday, we [have-a-party:have a party] in the street.', 'El sábado tenemos una fiesta en la calle.'),
      L('Don Luis [have-a-day-off:has a day off] today.', 'Don Luis tiene el día libre hoy.'),
      L('We [have-lunch:have lunch] together in the square.', 'Almorzamos juntos en la plaza.'),
      L('Marta [have-a-good-time:has a good time] with the music.', 'Marta pasa un buen rato con la música.'),
      L('Leo [have-fun:has fun] with the children.', 'Leo se divierte con los niños.'),
      L('I [have-coffee:have coffee] with Don Luis.', 'Tomo café con Don Luis.'),
      L('We [have-a-look:have a look] at the old photos.', 'Miramos las fotos viejas.'),
      L('Marta [have-a-seat:has a seat] by the band.', 'Marta se sienta junto a la banda.'),
      L('Leo [have-a-break:has a break] after dancing.', 'Leo descansa un rato después de bailar.'),
      L('We [have-time:have time] for dinner together.', 'Tenemos tiempo para cenar juntos.'),
      L('I [have-a-chance:have a chance] to sing one song.', 'Tengo la oportunidad de cantar una canción.'),
      L('We [have-dinner:have dinner] at Don Luis\'s house.', 'Cenamos en casa de Don Luis.'),
    ],
  },
  {
    id: 'have-story-3', title: 'At the Corner Caf\u00e9', subtitle: 'El cafe de la esquina \u00b7 HAVE ayudando a Leo', duration: '02:30',
    chunkIds: ['have-a-problem','have-a-question','have-breakfast','have-coffee','have-a-look','have-a-seat','have-a-meeting','have-to','have-time','have-a-break','have-lunch','have-a-chance','have-a-good-time'],
    lines: [
      L('This morning, Leo [have-a-problem:has a problem] with homework.', 'Esta mañana Leo tiene un problema con la tarea.'),
      L('He [have-a-question:has a question] for Marta.', 'Tiene una pregunta para Marta.'),
      L('We [have-breakfast:have breakfast] at the corner caf\u00e9.', 'Desayunamos en el café de la esquina.'),
      L('I [have-coffee:have coffee] and [have-a-look:have a look] at his numbers.', 'Tomo café y miro sus números.'),
      L('Marta [have-a-seat:has a seat] with us.', 'Marta se sienta con nosotros.'),
      L('Leo [have-a-meeting:has a meeting] with his teacher.', 'Leo tiene una reunión con su maestro.'),
      L('He [have-to:has to] finish the work today.', 'Tiene que terminar el trabajo hoy.'),
      L('Marta [have-time:has time] to help him.', 'Marta tiene tiempo para ayudarlo.'),
      L('We [have-a-break:have a break] at eleven.', 'Hacemos una pausa a las once.'),
      L('Leo [have-lunch:has lunch] with his classmates.', 'Leo almuerza con sus compañeros.'),
      L('He [have-a-chance:has a chance] to do it well.', 'Tiene la oportunidad de hacerlo bien.'),
      L('I [have-a-good-time:have a good time] with my friends.', 'Paso un buen rato con mis amigos.'),
    ],
  },
  {
    id: 'have-story-4', title: 'A Day Off', subtitle: 'El domingo sin trabajo \u00b7 HAVE descansando', duration: '02:30',
    chunkIds: ['have-a-day-off','have-a-shower','have-breakfast','have-a-good-time','have-fun','have-lunch','have-time','have-a-break','have-to','have-a-party','have-dinner'],
    lines: [
      L('Today I [have-a-day-off:have a day off].', 'Hoy tengo el día libre.'),
      L('I [have-a-shower:have a shower] slowly this morning.', 'Me ducho despacio esta mañana.'),
      L('We [have-breakfast:have breakfast] on the balcony.', 'Desayunamos en el balcón.'),
      L('Marta [have-a-good-time:has a good time] in the sun.', 'Marta pasa un buen rato bajo el sol.'),
      L('Leo [have-fun:has fun] in the park.', 'Leo se divierte en el parque.'),
      L('We [have-lunch:have lunch] by the river.', 'Almorzamos junto al río.'),
      L('I [have-time:have time] to read a book.', 'Tengo tiempo para leer un libro.'),
      L('Marta [have-a-break:has a break] after lunch.', 'Marta descansa un rato después del almuerzo.'),
      L('We [have-to:have to] go home at five.', 'Tenemos que irnos a casa a las cinco.'),
      L('Leo [have-a-party:has a party] with his cousins.', 'Leo tiene una fiesta con sus primos.'),
      L('We [have-dinner:have dinner] together at night.', 'Cenamos juntos de noche.'),
      L('I [have-a-good-time:have a good time] every Sunday.', 'Paso un buen rato cada domingo.'),
    ],
  },
  {
    id: 'have-story-5', title: 'Have a Nice Day', subtitle: 'Preguntas y respuestas cotidianas \u00b7 12 chunks de HAVE', duration: '02:20',
    chunkIds: ['have-breakfast','have-lunch','have-dinner','have-coffee','have-a-shower','have-a-seat','have-a-meeting','have-a-question','have-a-problem','have-time','have-to','have-a-party'],
    lines: [
      Q('Do you [have-breakfast:have breakfast] every morning? \u2014 Yes, I [have-breakfast:have breakfast] at seven.', '¿Desayunas todas las mañanas? \u2014 Sí, desayuno a las siete.'),
      Q('Do you [have-lunch:have lunch] at the office? \u2014 Yes, I [have-lunch:have lunch] with Marta.', '¿Almuerzas en la oficina? \u2014 Sí, almuerzo con Marta.'),
      Q('Shall we [have-dinner:have dinner] tonight? \u2014 Yes, let\'s [have-dinner:have dinner] at eight.', '¿Cenamos esta noche? \u2014 Sí, cenemos a las ocho.'),
      Q('Do you [have-coffee:have coffee] after lunch? \u2014 Yes, I [have-coffee:have coffee] every day.', '¿Tomas café después del almuerzo? \u2014 Sí, tomo café todos los días.'),
      Q('Do you [have-a-shower:have a shower] in the morning? \u2014 Yes, I [have-a-shower:have a shower] before work.', '¿Te duchas en la mañana? \u2014 Sí, me ducho antes del trabajo.'),
      Q('Can I [have-a-seat:have a seat] here? \u2014 Of course, [have-a-seat:have a seat] by the window.', '¿Puedo sentarme aquí? \u2014 Claro, siéntate junto a la ventana.'),
      Q('Do we [have-a-meeting:have a meeting] today? \u2014 Yes, we [have-a-meeting:have a meeting] at ten.', '¿Tenemos reunión hoy? \u2014 Sí, tenemos reunión a las diez.'),
      Q('Do you [have-a-question:have a question] for me? \u2014 Yes, I [have-a-question:have a question] about today.', '¿Tienes una pregunta para mí? \u2014 Sí, tengo una pregunta sobre hoy.'),
      Q('Do you [have-a-problem:have a problem] with the car? \u2014 No, I [have-a-problem:have no problem].', '¿Tienes un problema con el coche? \u2014 No, no tengo ningún problema.'),
      Q('Do you [have-time:have time] tomorrow? \u2014 Yes, I [have-time:have time] in the afternoon.', '¿Tienes tiempo mañana? \u2014 Sí, tengo tiempo en la tarde.'),
      Q('Do we [have-to:have to] go now? \u2014 Yes, we [have-to:have to] go at six.', '¿Tenemos que irnos ahora? \u2014 Sí, tenemos que irnos a las seis.'),
      Q('Are you going to [have-a-party:have a party]? \u2014 Yes, we\'ll [have-a-party:have a party] on Saturday.', '¿Vas a hacer una fiesta? \u2014 Sí, tendremos una fiesta el sábado.'),
    ],
  },
];

const COME_STORIES_RAW = [
  {
    id: 'come-story-1', title: 'Coming Home', subtitle: 'La tarde al volver \u00b7 COME llegando', duration: '02:30',
    chunkIds: ['come-home','come-in','come-together','come-with','come-here','come-through','come-along','come-up','come-down','come-early','come-late','come-back'],
    lines: [
      L('Every evening, I [come-home:come home] at six.', 'Cada tarde llego a casa a las seis.'),
      L('Marta [come-in:comes in] with Leo.', 'Marta entra con Leo.'),
      L('We [come-together:come together] to the door.', 'Llegamos juntos a la puerta.'),
      L('Leo [come-with:comes with] a big box.', 'Leo viene con una caja grande.'),
      L('I [come-here:come here] with Marta every day.', 'Vengo aquí con Marta todos los días.'),
      L('The bus [come-through:comes through] the old street.', 'El bus pasa por la calle vieja.'),
      L('We [come-along:come along] the river slowly.', 'Vamos despacio junto al río.'),
      L('I [come-up:come up] the stairs tired but happy.', 'Subo las escaleras cansado pero feliz.'),
      L('Marta [come-down:comes down] with a warm tea.', 'Marta baja con un té caliente.'),
      L('Leo [come-early:comes early] on Fridays.', 'Leo llega temprano los viernes.'),
      L('I never [come-late:come late] to dinner.', 'Nunca llego tarde a cenar.'),
      L('We [come-back:come back] home together at night.', 'Volvemos a casa juntos de noche.'),
    ],
  },
  {
    id: 'come-story-2', title: 'At the Office', subtitle: 'Las llegadas de la mañana \u00b7 COME en la oficina', duration: '02:30',
    chunkIds: ['come-to-work','come-in','come-first','come-here','come-over','come-through','come-together','come-up','come-on','come-to-mind','come-late','come-home'],
    lines: [
      L('Every morning, Leo [come-to-work:comes to work] before eight.', 'Cada mañana Leo llega al trabajo antes de las ocho.'),
      L('Marta [come-in:comes in] with coffee for everyone.', 'Marta entra con café para todos.'),
      L('The boss [come-first:comes first] to the meeting.', 'El jefe llega primero a la reunión.'),
      L('I [come-here:come here] at nine with Leo.', 'Llego aquí a las nueve con Leo.'),
      L('Leo [come-over:comes over] to my desk with the list.', 'Leo se acerca a mi escritorio con la lista.'),
      L('Marta [come-through:comes through] the glass door smiling.', 'Marta pasa por la puerta de vidrio sonriendo.'),
      L('We [come-together:come together] for the morning meeting.', 'Nos reunimos para la reunión de la mañana.'),
      L('Leo [come-up:comes up] with a new idea.', 'A Leo se le ocurre una idea nueva.'),
      L('"[come-on:Come on], Leo, you can do it," Marta says.', '«Vamos, Leo, tú puedes», dice Marta.'),
      L('A good name [come-to-mind:comes to mind] at last.', 'Al fin se nos ocurre un buen nombre.'),
      L('I never [come-late:come late] to work.', 'Nunca llego tarde al trabajo.'),
      L('At six, we all [come-home:come home] together.', 'A las seis todos volvemos a casa juntos.'),
    ],
  },
  {
    id: 'come-story-3', title: 'Visit to Don Luis', subtitle: 'La visita al mercado \u00b7 COME de visita', duration: '02:30',
    chunkIds: ['come-over','come-in','come-with','come-along','come-here','come-on','come-together','come-early','come-late','come-back','come-through','come-home'],
    lines: [
      L('On Saturday, Don Luis says, "[come-over:Come over] to my market."', 'El sábado Don Luis dice «pasen por mi mercado».'),
      L('We [come-in:come in] through the side door.', 'Entramos por la puerta lateral.'),
      L('Marta [come-with:comes with] Leo and me.', 'Marta viene con Leo y conmigo.'),
      L('We [come-along:come along] the fruit stalls slowly.', 'Vamos despacio a lo largo de los puestos de fruta.'),
      L('Don Luis [come-here:comes here] with oranges for us.', 'Don Luis viene aquí con naranjas para nosotros.'),
      L('"[come-on:Come on], try one," he says.', '«Vamos, prueba una», dice.'),
      L('We [come-together:come together] at his small table.', 'Nos reunimos en su mesa pequeña.'),
      L('Leo [come-early:comes early] to help Don Luis.', 'Leo llega temprano a ayudar a Don Luis.'),
      L('I never [come-late:come late] on Saturdays.', 'Nunca llego tarde los sábados.'),
      L('At noon, we [come-back:come back] to the table.', 'Al mediodía volvemos a la mesa.'),
      L('Marta [come-through:comes through] with a full bag.', 'Marta pasa con una bolsa llena.'),
      L('At night, we [come-home:come home] happy and full.', 'De noche volvemos a casa felices y llenos.'),
    ],
  },
  {
    id: 'come-story-4', title: 'Anna Comes to Visit', subtitle: 'La visita de Anna \u00b7 COME en visita', duration: '02:30',
    chunkIds: ['come-over','come-in','come-up','come-down','come-together','come-here','come-on','come-along','come-out','come-to-mind','come-to-work'],
    lines: [
      L('This week, Marta\'s sister [come-over:comes over] to visit.', 'Esta semana la hermana de Marta viene de visita.'),
      L('She [come-in:comes in] with a small suitcase.', 'Entra con una maleta pequeña.'),
      L('She [come-up:comes up] the stairs with Leo.', 'Sube las escaleras con Leo.'),
      L('Marta [come-down:comes down] to open the door.', 'Marta baja a abrir la puerta.'),
      L('We [come-together:come together] in the kitchen.', 'Nos reunimos en la cocina.'),
      L('Anna [come-here:comes here] every Thursday.', 'Anna viene aquí cada jueves.'),
      L('A good idea [come-up:comes up] at dinner.', 'En la cena surge una buena idea.'),
      L('"[come-on:Come on], Anna, sit with us," Marta says.', '«Vamos, Anna, siéntate con nosotros», dice Marta.'),
      L('Anna [come-along:comes along] to the park with us.', 'Anna viene con nosotros al parque.'),
      L('She [come-out:comes out] of the caf\u00e9 with juice.', 'Sale del café con jugo.'),
      L('A funny story [come-to-mind:comes to mind] for Leo.', 'A Leo se le ocurre una historia graciosa.'),
      L('Tomorrow, we all [come-to-work:come to work] together early.', 'Mañana todos vamos temprano al trabajo juntos.'),
    ],
  },
  {
    id: 'come-story-5', title: 'Come on In', subtitle: 'Preguntas y respuestas cotidianas \u00b7 12 chunks de COME', duration: '02:20',
    chunkIds: ['come-home','come-to-work','come-in','come-together','come-with','come-here','come-back','come-over','come-early','come-late','come-on','come-to-mind'],
    lines: [
      Q('Do you [come-home:come home] at six? \u2014 Yes, I [come-home:come home] at six.', '¿Llegas a casa a las seis? \u2014 Sí, llego a casa a las seis.'),
      Q('Do you [come-to-work:come to work] by bus? \u2014 Yes, I [come-to-work:come to work] by bus.', '¿Vas al trabajo en bus? \u2014 Sí, voy al trabajo en bus.'),
      Q('Shall we [come-in:come in]? \u2014 Yes, [come-in:come in], please.', '¿Entramos? \u2014 Sí, entren, por favor.'),
      Q('Do we [come-together:come together] on Saturdays? \u2014 Yes, we [come-together:come together] every week.', '¿Venimos juntos los sábados? \u2014 Sí, venimos juntos cada semana.'),
      Q('Can I [come-with:come with] you? \u2014 Of course, [come-with:come with] Marta and me.', '¿Puedo ir contigo? \u2014 Claro, ven con Marta y conmigo.'),
      Q('Do you [come-here:come here] every day? \u2014 Yes, I [come-here:come here] every morning.', '¿Vienes aquí todos los días? \u2014 Sí, vengo aquí cada mañana.'),
      Q('When do we [come-back:come back]? \u2014 We [come-back:come back] at five.', '¿Cuándo volvemos? \u2014 Volvemos a las cinco.'),
      Q('Should we [come-over:come over] tomorrow? \u2014 Yes, [come-over:come over] at noon.', '¿Pasamos mañana? \u2014 Sí, pasen al mediodía.'),
      Q('Do you [come-early:come early] on Fridays? \u2014 Yes, I [come-early:come early] with Leo.', '¿Llegas temprano los viernes? \u2014 Sí, llego temprano con Leo.'),
      Q('Do you ever [come-late:come late]? \u2014 No, I never [come-late:come late].', '¿Alguna vez llegas tarde? \u2014 No, nunca llego tarde.'),
      Q('[come-on:Come on], are you ready? \u2014 Yes, let\'s go.', '¿Vamos, estás listo? \u2014 Sí, vámonos.'),
      Q('What [come-to-mind:comes to mind]? \u2014 A good idea [come-to-mind:comes to mind].', '¿Qué se te ocurre? \u2014 Se me ocurre una buena idea.'),
    ],
  },
];

const CONTRACTIONS_STORIES_RAW = [
  {
    id: 'contractions-story-1', title: 'After Work', subtitle: 'Despues del trabajo, planes de tarde \u00b7 CONTRACTIONS salida', duration: '02:30',
    chunkIds: ['gonna-take','wanna-go','gotta-go','kinda-tired','kinda-like','sorta-ready','a-lotta','outta-here','wanna-eat','gimme-a-break','lemme-see','i-dunno'],
    lines: [
      L('At six, Marta says, "I\'m [gonna-take:gonna take] the bus with you."', 'A las seis Marta dice voy a tomar el bus contigo.'),
      L('Leo says, "I [wanna-go:wanna go] home first."', 'Leo dice quiero ir a casa primero.'),
      L('I say, "I [gotta-go:gotta go] to the market too."', 'Yo digo también tengo que ir al mercado.'),
      L('Marta is [kinda-tired:kinda tired] after work.', 'Marta está medio cansada después del trabajo.'),
      L('I [kinda-like:kinda like] this street at night.', 'Me gusta bastante esta calle de noche.'),
      L('Leo is [sorta-ready:sorta ready] to leave.', 'Leo está más o menos listo para irse.'),
      L('We need [a-lotta:a lotta] bread for dinner.', 'Necesitamos un montón de pan para cenar.'),
      L('Leo laughs, "Get [outta-here:outta here]! The bus is here!"', 'Leo se ríe: fuera de aquí, llegó el bus.'),
      L('At home, I [wanna-eat:wanna eat] something warm.', 'En casa quiero comer algo caliente.'),
      L('Marta says, "[gimme-a-break:Gimme a break], I cooked all day."', 'Marta dice dame un respiro, cociné todo el día.'),
      L('Leo says, "[lemme-see:Lemme see] the list, please."', 'Leo dice déjame ver la lista, por favor.'),
      L('[i-dunno:I dunno] what\'s for dinner yet.', 'Todavía no sé qué hay para cenar.'),
    ],
  },
  {
    id: 'contractions-story-2', title: 'At the Market', subtitle: 'Comprando rapido el sabado \u00b7 CONTRACTIONS compras', duration: '02:30',
    chunkIds: ['wanna-go','gonna-take','gotta-have','lemme-see','a-lotta','gimme-a-break','kinda-tired','kinda-like','sorta-ready','gotta-go','outta-here','i-dunno'],
    lines: [
      L('On Saturday, we [wanna-go:wanna go] to the market early.', 'El sábado queremos ir temprano al mercado.'),
      L('Marta is [gonna-take:gonna take] her big bag.', 'Marta va a llevar su bolsa grande.'),
      L('I [gotta-have:gotta have] money for the fish.', 'Tengo que tener dinero para el pescado.'),
      L('Don Luis says, "[lemme-see:Lemme see] your bag."', 'Don Luis dice déjame ver tu bolsa.'),
      L('Don Luis has [a-lotta:a lotta] oranges today.', 'Don Luis tiene un montón de naranjas hoy.'),
      L('"[gimme-a-break:Gimme a break], I can\'t carry more!" Marta laughs.', 'Dame un respiro, no puedo cargar más, se ríe Marta.'),
      L('Leo is [kinda-tired:kinda tired] after three bags.', 'Leo está medio cansado después de tres bolsas.'),
      L('I [kinda-like:kinda like] the smell of bread here.', 'Me gusta bastante el olor del pan aquí.'),
      L('Marta is [sorta-ready:sorta ready] to pay.', 'Marta está más o menos lista para pagar.'),
      L('We [gotta-go:gotta go], the bread is hot.', 'Tenemos que irnos, el pan está caliente.'),
      L('Don Luis says to the cat, "Get [outta-here:outta here]!"', 'Don Luis le dice al gato fuera de aquí.'),
      L('[i-dunno:I dunno] how much everything is.', 'No sé cuánto cuesta todo.'),
    ],
  },
  {
    id: 'contractions-story-3', title: 'A Small Problem', subtitle: 'Leo casi pierde el bus \u00b7 CONTRACTIONS apuro', duration: '02:30',
    chunkIds: ['gonna-be','gonna-go','gotta-be','gotta-have','kinda-tired','i-dunno','outta-here','yeah-lets','aint-got','lemme-see','sorta-ready','gonna-take'],
    lines: [
      L('Leo says, "I\'m [gonna-be:gonna be] late today."', 'Leo dice hoy voy a llegar tarde.'),
      L('The bus is [gonna-go:gonna go] without him.', 'El bus se va a ir sin él.'),
      L('Leo says, "I [gotta-be:gotta be] on time for my boss."', 'Leo dice tengo que estar a tiempo para mi jefe.'),
      L('I say, "You [gotta-have:gotta have] your ticket ready."', 'Yo digo tienes que tener tu boleto listo.'),
      L('Marta is [kinda-tired:kinda tired] this morning.', 'Marta está medio cansada esta mañana.'),
      L('Leo jokes, "[i-dunno:I dunno], maybe the bus hates me."', 'Leo bromea no sé, quizá el bus me odia.'),
      L('Don Luis says, "Get [outta-here:outta here], run, Leo!"', 'Don Luis dice fuera de aquí, corre, Leo.'),
      L('Leo says, "[yeah-lets:Yeah, let\'s] run to the stop!"', 'Leo dice sí, corramos a la parada.'),
      L('He [aint-got:ain\'t got] money for a taxi.', 'Él no tiene dinero para un taxi.'),
      L('Marta says, "[lemme-see:Lemme see], I have some coins."', 'Marta dice déjame ver, tengo unas monedas.'),
      L('Leo is [sorta-ready:sorta ready] to run.', 'Leo está más o menos listo para correr.'),
      L('At the bus stop he says, "Thanks, I\'m [gonna-take:gonna take] the next one."', 'En la parada dice gracias, voy a tomar el siguiente.'),
    ],
  },
  {
    id: 'contractions-story-4', title: 'Saturday Plans', subtitle: 'Planes del fin de semana \u00b7 CONTRACTIONS viaje', duration: '02:30',
    chunkIds: ['gonna-go','wanna-eat','gotta-be','kinda-like','kinda-tired','a-lotta','gimme-a-break','lemme-see','aint-got','yeah-lets','gonna-take','wanna-go'],
    lines: [
      L('On Friday, Marta says, "We\'re [gonna-go:gonna go] to the coast."', 'El viernes Marta dice vamos a ir a la costa.'),
      L('Leo says, "I [wanna-eat:wanna eat] at Don Luis\'s first."', 'Leo dice quiero comer primero en casa de Don Luis.'),
      L('I say, "We [gotta-be:gotta be] at the station at eight."', 'Yo digo tenemos que estar en la estación a las ocho.'),
      L('Marta says, "I [kinda-like:kinda like] early trains."', 'Marta dice me gustan bastante los trenes tempranos.'),
      L('Leo is [kinda-tired:kinda tired] from the week.', 'Leo está medio cansado de la semana.'),
      L('We need [a-lotta:a lotta] food for the trip.', 'Necesitamos un montón de comida para el viaje.'),
      L('Don Luis says, "[gimme-a-break:Gimme a break], I\'ll pack it tonight."', 'Don Luis dice dame un respiro, lo empaco esta noche.'),
      L('"[lemme-see:Lemme see] your list," Marta says.', 'Déjame ver tu lista, dice Marta.'),
      L('Leo says, "I [aint-got:ain\'t got] a bag."', 'Leo dice no tengo una bolsa.'),
      L('I say, "[yeah-lets:Yeah, let\'s] leave at seven."', 'Yo digo sí, salgamos a las siete.'),
      L('Marta says, "We\'re [gonna-take:gonna take] the early train."', 'Marta dice vamos a tomar el tren temprano.'),
      L('Leo says, "I [wanna-go:wanna go] now, not tomorrow!"', 'Leo dice quiero ir ahora, no mañana.'),
    ],
  },
  {
    id: 'contractions-story-5', title: 'Say It Fast', subtitle: 'Preguntas y respuestas rapidas \u00b7 13 chunks CONTRACTIONS', duration: '02:20',
    chunkIds: ['gonna-go','yeah-lets','wanna-eat','gotta-go','kinda-tired','kinda-like','sorta-ready','a-lotta','lemme-see','gimme-a-break','i-dunno','aint-got','outta-here'],
    lines: [
      Q('Are we [gonna-go:gonna go] home now? \u2014 [yeah-lets:Yeah, let\'s] go home.', '¿Nos vamos a casa ahora? \u2014 Sí, vámonos a casa.'),
      Q('Do you [wanna-eat:wanna eat] something? \u2014 Yeah, I [wanna-eat:wanna eat] now.', '¿Quieres comer algo? \u2014 Sí, quiero comer ahora.'),
      Q('Do we [gotta-go:gotta go] to work today? \u2014 Yeah, we [gotta-go:gotta go] at nine.', '¿Tenemos que ir al trabajo hoy? \u2014 Sí, tenemos que ir a las nueve.'),
      Q('Are you [kinda-tired:kinda tired]? \u2014 Yeah, I\'m [kinda-tired:kinda tired].', '¿Estás medio cansado? \u2014 Sí, estoy medio cansado.'),
      Q('Do you [kinda-like:kinda like] this song? \u2014 Yeah, I [kinda-like:kinda like] it.', '¿Te gusta bastante esta canción? \u2014 Sí, me gusta bastante.'),
      Q('Is Leo [sorta-ready:sorta ready]? \u2014 Yeah, he\'s [sorta-ready:sorta ready].', '¿Leo está más o menos listo? \u2014 Sí, está más o menos listo.'),
      Q('Do we need [a-lotta:a lotta] bread? \u2014 Yeah, [a-lotta:a lotta] bread.', '¿Necesitamos un montón de pan? \u2014 Sí, un montón de pan.'),
      Q('[lemme-see:Lemme see] that photo. \u2014 Sure, [lemme-see:lemme see] it tonight.', 'Déjame ver esa foto. \u2014 Claro, déjame verla esta noche.'),
      Q('Will you [gimme-a-break:gimme a break] now? \u2014 Yeah, let\'s rest five minutes.', '¿Me das un respiro ahora? \u2014 Sí, descansemos cinco minutos.'),
      Q('Do you know the answer? \u2014 [i-dunno:I dunno], sorry.', '¿Sabes la respuesta? \u2014 No sé, perdón.'),
      Q('Has Leo got time? \u2014 He [aint-got:ain\'t got] time today.', '¿Leo tiene tiempo? \u2014 Él no tiene tiempo hoy.'),
      Q('Do we get [outta-here:outta here] at six? \u2014 Yeah, let\'s [outta-here:get outta here].', '¿Salimos de aquí a las seis? \u2014 Sí, salgamos de aquí.'),
    ],
  },
];

function buildStories(rawList, dict) {
  const byId = {};
  for (const c of dict) byId[c.id] = c;
  const errors = [];
  const stories = rawList.map(function (raw) {
    if (raw.lines.length !== 12) errors.push(raw.id + ': ' + raw.lines.length + ' lineas (esperadas 12)');
    const seen = new Set();
    const lines = raw.lines.map(function (ln, i) {
      const segments = [];
      const re = /\[([a-z-]+):([^\]]+)\]/g;
      let last = 0, m;
      while ((m = re.exec(ln.t)) !== null) {
        if (m.index > last) segments.push({ type: 'text', text: ln.t.slice(last, m.index) });
        segments.push({ type: 'chunk', chunkId: m[1], text: m[2] });
        seen.add(m[1]);
        last = m.index + m[0].length;
      }
      if (last < ln.t.length) segments.push({ type: 'text', text: ln.t.slice(last) });
      const plain = segments.map(function (s) { return s.text; }).join('');
      return { id: 'l' + (i + 1), plain: plain, es: ln.es, pattern: ln.pattern || 'story', question: ln.pattern === 'question' ? plain.split(' \u2014 ')[0] : undefined, answer: ln.pattern === 'question' ? plain.split(' \u2014 ')[1] : undefined, segments: segments };
    });
    for (const cid of raw.chunkIds) {
      if (!seen.has(cid)) errors.push(raw.id + ': chunk de la lista nunca aparece: ' + cid);
      if (!byId[cid]) errors.push(raw.id + ': chunk inexistente en diccionario: ' + cid);
    }
    for (const cid of seen) {
      if (!raw.chunkIds.includes(cid)) errors.push(raw.id + ': chunk en linea fuera de la lista: ' + cid);
    }
    const chunks = raw.chunkIds.map(function (cid) {
      const d = byId[cid];
      const firstLine = lines.find(function (l) { return l.segments.some(function (s) { return s.chunkId === cid; }); });
      return { id: d.id, phrase: d.phrase, meaning: d.meaning, note: d.note, example: firstLine ? firstLine.plain : '' };
    });
    return { id: raw.id, title: raw.title, subtitle: raw.subtitle, duration: raw.duration, pattern: 'story', chunks: chunks, lines: lines };
  });
  return { stories: stories, errors: errors };
}

const go = buildStories(GO_STORIES_RAW, GO_CHUNKS);
const doBase = buildStories(DO_STORIES_RAW, DO_CHUNKS);
const putBase = buildStories(PUT_STORIES_RAW, PUT_CHUNKS);
const haveBase = buildStories(HAVE_STORIES_RAW, HAVE_CHUNKS);
const comeBase = buildStories(COME_STORIES_RAW, COME_CHUNKS);
const contractionsBase = buildStories(CONTRACTIONS_STORIES_RAW, CONTRACTIONS_CHUNKS);
const allErrors = go.errors.concat(doBase.errors, putBase.errors, haveBase.errors, comeBase.errors, contractionsBase.errors);
if (allErrors.length) {
  console.error('ERRORES DE VALIDACION:');
  for (const e of allErrors) console.error(' - ' + e);
  process.exit(1);
}

function withExamples(dict, stories) {
  return dict.map(function (d) {
    let ex = '';
    for (const s of stories) for (const c of s.chunks) if (c.id === d.id) { ex = c.example; break; }
    return { id: d.id, phrase: d.phrase, meaning: d.meaning, note: d.note, example: ex };
  });
}

const out = [
  '/**',
  ' * Nivel GO \u2014 generado por scripts/generate-go-come.mjs desde el spec aprobado',
  ' * (docs/plan-niveles-go-come.md, chunks e historias aprobados por Erickson 2026-12-12).',
  ' * No editar a mano: editar el generador y volver a correrlo.',
  ' */',
  '',
  'export const GO_CHUNKS = ' + JSON.stringify(withExamples(GO_CHUNKS, go.stories), null, 2) + ';',
  '',
  'export const GO_STORIES = ' + JSON.stringify(go.stories, null, 2) + ';',
  '',
  'export const DO_CHUNKS = ' + JSON.stringify(withExamples(DO_CHUNKS, doBase.stories), null, 2) + ';',
  '',
  'export const DO_STORIES = ' + JSON.stringify(doBase.stories, null, 2) + ';',
  '',
  'export const PUT_CHUNKS = ' + JSON.stringify(withExamples(PUT_CHUNKS, putBase.stories), null, 2) + ';',
  '',
  'export const PUT_STORIES = ' + JSON.stringify(putBase.stories, null, 2) + ';',
  '',
  'export const HAVE_CHUNKS = ' + JSON.stringify(withExamples(HAVE_CHUNKS, haveBase.stories), null, 2) + ';',
  '',
  'export const HAVE_STORIES = ' + JSON.stringify(haveBase.stories, null, 2) + ';',
  '',
  'export const COME_CHUNKS = ' + JSON.stringify(withExamples(COME_CHUNKS, comeBase.stories), null, 2) + ';',
  '',
  'export const COME_STORIES = ' + JSON.stringify(comeBase.stories, null, 2) + ';',
  '',
  'export const CONTRACTIONS_CHUNKS = ' + JSON.stringify(withExamples(CONTRACTIONS_CHUNKS, contractionsBase.stories), null, 2) + ';',
  '',
  'export const CONTRACTIONS_STORIES = ' + JSON.stringify(contractionsBase.stories, null, 2) + ';',
  '',
].join('\n');

fs.writeFileSync('src/data/goComeData.js', out, 'utf8');
console.log('goComeData.js escrito: ' + out.length + ' chars');
console.log('GO historias: ' + go.stories.length + ' | DO historias: ' + doBase.stories.length + ' | PUT historias: ' + putBase.stories.length + ' | HAVE historias: ' + haveBase.stories.length + ' | COME historias: ' + comeBase.stories.length + ' | CONTRACTIONS historias: ' + contractionsBase.stories.length);
console.log('validacion OK: 12 lineas por historia, todos los chunks de cada lista aparecen en sus lineas');
