
import fs from 'node:fs';

const TAKE_CHUNKS = [
  { id: 'take-the-bus', phrase: 'take the bus', meaning: 'tomar el autobús', note: 'La forma natural de decir que vas en bus.' },
  { id: 'take-a-walk', phrase: 'take a walk', meaning: 'dar un paseo / caminar', note: 'Caminar sin prisa o por un trayecto corto.' },
  { id: 'take-off', phrase: 'take off', meaning: 'quitarse la ropa o el calzado / despegar', note: 'La chaqueta al llegar y el avión al salir: el mismo chunk.' },
  { id: 'take-a-seat', phrase: 'take a seat', meaning: 'sentarse', note: 'Invitación cortés: toma asiento.' },
  { id: 'take-a-look', phrase: 'take a look', meaning: 'echar un vistazo', note: 'Mirar algo rápido, sin compromiso.' },
  { id: 'take-your-time', phrase: 'take your time', meaning: 'tomarte tu tiempo', note: 'Sin prisa; también quiere decir «no te apures».' },
  { id: 'take-it-easy', phrase: 'take it easy', meaning: 'tomarlo con calma', note: 'Relájate, no te estreses.' },
  { id: 'take-care', phrase: 'take care', meaning: 'cuídate / ten cuidado', note: 'Despedida cálida de todos los días.' },
  { id: 'take-care-of', phrase: 'take care of', meaning: 'cuidar de algo o alguien', note: 'Ocuparse de personas, cosas o plantas.' },
  { id: 'take-a-break', phrase: 'take a break', meaning: 'hacer una pausa', note: 'Descanso corto en medio del día.' },
  { id: 'take-notes', phrase: 'take notes', meaning: 'tomar notas', note: 'Escribir lo importante mientras alguien habla.' },
  { id: 'take-part-in', phrase: 'take part in', meaning: 'participar en', note: 'Ser parte de una actividad o plan.' },
  { id: 'take-place', phrase: 'take place', meaning: 'ocurrir / llevarse a cabo', note: 'Para eventos: la reunión tiene lugar a las nueve.' },
  { id: 'take-up', phrase: 'take up', meaning: 'ocupar tiempo o espacio', note: 'Algo que consume tu tiempo o tu sitio.' },
  { id: 'take-a-photo', phrase: 'take a photo', meaning: 'tomar una foto', note: 'Guardar un momento en imagen.' },
  { id: 'take-turns', phrase: 'take turns', meaning: 'turnarse', note: 'Hacer algo por turnos, en orden.' },
  { id: 'take-a-shower', phrase: 'take a shower', meaning: 'ducharse', note: 'La rutina de agua de cada día.' },
  { id: 'take-a-nap', phrase: 'take a nap', meaning: 'dormir una siesta', note: 'Descanso corto, normalmente de día.' },
];

const MAKE_CHUNKS = [
  { id: 'make-the-bed', phrase: 'make the bed', meaning: 'hacer la cama', note: 'Tender la cama por la mañana: ritual de orden.' },
  { id: 'make-coffee', phrase: 'make coffee', meaning: 'hacer café', note: 'Preparar café en casa: el primer ritual del día.' },
  { id: 'make-breakfast', phrase: 'make breakfast', meaning: 'preparar el desayuno', note: 'Cocinar la primera comida del día.' },
  { id: 'make-dinner', phrase: 'make dinner', meaning: 'preparar la cena', note: 'Cocinar la comida de la noche.' },
  { id: 'make-a-call', phrase: 'make a call', meaning: 'hacer una llamada', note: 'Llamar por teléfono a alguien.' },
  { id: 'make-a-list', phrase: 'make a list', meaning: 'hacer una lista', note: 'Escribir los pendientes en orden.' },
  { id: 'make-a-plan', phrase: 'make a plan', meaning: 'hacer un plan', note: 'Decidir qué se va a hacer y cómo.' },
  { id: 'make-a-decision', phrase: 'make a decision', meaning: 'tomar una decisión', note: 'Elegir después de pensar.' },
  { id: 'make-a-mistake', phrase: 'make a mistake', meaning: 'cometer un error', note: 'Equivocarse: con make, no con do.' },
  { id: 'make-sure', phrase: 'make sure', meaning: 'asegurarse de que', note: 'Verificar que algo esté bien antes de seguir.' },
  { id: 'make-time', phrase: 'make time', meaning: 'sacar tiempo', note: 'Reservar un rato para algo importante.' },
  { id: 'make-money', phrase: 'make money', meaning: 'ganar dinero', note: 'Obtener dinero con un trabajo o una idea.' },
  { id: 'make-friends', phrase: 'make friends', meaning: 'hacer amigos', note: 'Conocer gente y crear amistad.' },
  { id: 'make-a-cake', phrase: 'make a cake', meaning: 'hacer un pastel', note: 'Hornear un pastel para celebrar o compartir.' },
  { id: 'make-a-noise', phrase: 'make a noise', meaning: 'hacer ruido', note: 'Sonidos de alegría, música o fiesta.' },
  { id: 'make-it', phrase: 'make it', meaning: 'llegar / lograrlo', note: 'Llegar a casa, llegar a tiempo o conseguirlo.' },
  { id: 'make-a-card', phrase: 'make a card', meaning: 'hacer una tarjeta', note: 'Crear una tarjeta a mano para regalar.' },
  { id: 'make-a-mess', phrase: 'make a mess', meaning: 'hacer un desastre', note: 'Desorden feliz al cocinar o pintar.' },
];

const L = function (t, es) { return { t: t, es: es }; };
const Q = function (t, es) { return { t: t, es: es, pattern: 'question' }; };

const TAKE_STORIES_RAW = [
  {
    id: 'take-story-1', title: 'The Morning Bus', subtitle: 'La ciudad por la mañana · TAKE en el bus', duration: '02:30',
    chunkIds: ['take-the-bus','take-a-seat','take-a-look','take-your-time','take-it-easy','take-up','take-off','take-a-walk','take-care','take-care-of'],
    lines: [
      L('Every morning, I [take-the-bus:take the bus] near my house.', 'Cada mañana tomo el bus cerca de mi casa.'),
      L('I [take-a-seat:take a seat] by the window and [take-a-look:take a look] at the river.', 'Me siento junto a la ventana y miro el río.'),
      L('The driver says, "[take-your-time:Take your time]," with a big smile.', 'El conductor dice «tómate tu tiempo» con una sonrisa.'),
      L('I [take-it-easy:take it easy] and watch the city wake up.', 'Lo tomo con calma y veo despertar la ciudad.'),
      L('Traffic can [take-up:take up] my whole morning sometimes.', 'El tráfico a veces me consume toda la mañana.'),
      L('At the office stop, I [take-off:take off] my jacket and [take-a-walk:take a walk] to my building.', 'En la parada de la oficina me quito la chaqueta y camino a mi edificio.'),
      L('Marta always [take-the-bus:takes the bus] right behind me.', 'Marta siempre toma el bus justo detrás de mí.'),
      L('We [take-a-look:take a look] at the tall buildings together.', 'Miramos juntos los edificios altos.'),
      L('"[take-care:Take care] today," Marta says at the door.', '«Cuídate hoy», dice Marta en la puerta.'),
      L('I [take-the-bus:take the bus] home at night and [take-a-seat:take a seat] by the window again.', 'Tomo el bus a casa de noche y me siento junto a la ventana otra vez.'),
      L('I [take-a-walk:take a walk] from the stop to my street under the warm lights.', 'Camino desde la parada a mi calle bajo las luces cálidas.'),
      L('Tomorrow, I take the bus early and [take-care-of:take care of] my plants with a slow morning.', 'Mañana tomo el bus temprano y cuido mis plantas en una mañana lenta.'),
    ],
  },
  {
    id: 'take-story-2', title: 'At the Office', subtitle: 'La oficina y el equipo · TAKE en el trabajo', duration: '02:30',
    chunkIds: ['take-place','take-notes','take-part-in','take-turns','take-up','take-a-look','take-a-break','take-care-of','take-a-seat','take-your-time','take-it-easy','take-the-bus'],
    lines: [
      L('At nine, the meeting [take-place:takes place] in a small bright room.', 'A las nueve la reunión ocurre en una sala pequeña y luminosa.'),
      L('I [take-notes:take notes] while my boss talks about the new project.', 'Tomo notas mientras mi jefe habla del proyecto nuevo.'),
      L('We [take-part-in:take part in] the plan and [take-turns:take turns] speaking.', 'Participamos en el plan y nos turnamos para hablar.'),
      L('A long report can [take-up:take up] my whole afternoon.', 'Un informe largo me puede consumir toda la tarde.'),
      L('I [take-a-look:take a look] at the numbers again after lunch.', 'Miro los números otra vez después del almuerzo.'),
      L('At three, we [take-a-break:take a break] and drink coffee together.', 'A las tres hacemos una pausa y tomamos café juntos.'),
      L('Marta [take-care-of:takes care of] the files and the plant by the window.', 'Marta cuida los archivos y la planta junto a la ventana.'),
      L('We [take-care-of:take care of] the office cat and his food on Fridays.', 'Cuidamos al gato de la oficina y su comida los viernes.'),
      L('Everyone [take-a-seat:takes a seat] around the big table.', 'Todos se sientan alrededor de la mesa grande.'),
      L('The boss says, "[take-your-time:Take your time], and [take-it-easy:take it easy] today."', 'El jefe dice «tómate tu tiempo y tómalo con calma hoy».'),
      L('Before leaving, I [take-a-look:take a look] at my notes one more time.', 'Antes de salir, miro mis notas una vez más.'),
      L('I [take-the-bus:take the bus] home and leave the office worries behind.', 'Tomo el bus a casa y dejo atrás las preocupaciones de la oficina.'),
    ],
  },
  {
    id: 'take-story-3', title: 'At the Market', subtitle: 'El mercado del sábado · TAKE de compras', duration: '02:30',
    chunkIds: ['take-a-walk','take-a-photo','take-a-look','take-care-of','take-your-time','take-it-easy','take-turns','take-a-seat','take-place','take-part-in','take-care','take-the-bus'],
    lines: [
      L('On Saturday, we [take-a-walk:take a walk] to the big market.', 'El sábado caminamos al mercado grande.'),
      L('I [take-a-photo:take a photo] of the fruit stalls for my sister.', 'Tomo una foto de los puestos de fruta para mi hermana.'),
      L('We [take-a-look:take a look] at the fish, the bread, and the flowers.', 'Miramos el pescado, el pan y las flores.'),
      L('Don Luis [take-care-of:takes care of] his stall with a happy voice.', 'Don Luis cuida su puesto contento.'),
      L('"[take-your-time:Take your time]," he says. "[take-it-easy:Take it easy], look slowly."', '«Tómate tu tiempo — tómalo con calma, mira despacio».'),
      L('We [take-turns:take turns] carrying the heavy bag of oranges.', 'Nos turnamos para cargar la bolsa pesada de naranjas.'),
      L('I [take-care-of:take care of] the money in my pocket.', 'Cuido el dinero de mi bolsillo.'),
      L('At the corner café, we [take-a-seat:take a seat] and rest.', 'En el café de la esquina nos sentamos y descansamos.'),
      L('Marta [take-a-photo:takes a photo] of our coffee and laughs.', 'Marta toma una foto de nuestro café y se ríe.'),
      L('The street fair [take-place:takes place] every Saturday here.', 'La feria callejera ocurre cada sábado aquí.'),
      L('We [take-part-in:take part in] the music and dance a little.', 'Participamos en la música y bailamos un poco.'),
      L('"[take-care:Take care]!" Don Luis shouts as we [take-the-bus:take the bus] home.', '«¡Cuídense!», grita Don Luis mientras tomamos el bus a casa.'),
    ],
  },
  {
    id: 'take-story-4', title: 'Back Home', subtitle: 'La casa al volver · TAKE en familia', duration: '02:30',
    chunkIds: ['take-off','take-a-shower','take-a-break','take-a-nap','take-care-of','take-your-time','take-it-easy','take-a-walk','take-a-look','take-notes','take-turns','take-care','take-a-seat'],
    lines: [
      L('At my door, I [take-off:take off] my shoes and my jacket.', 'En mi puerta me quito los zapatos y la chaqueta.'),
      L('I [take-a-shower:take a shower] and wash off the long day.', 'Me ducho y me quito el día largo de encima.'),
      L('We [take-a-break:take a break] on the sofa with warm tea.', 'Hacemos una pausa en el sofá con té caliente.'),
      L('My little dog [take-a-nap:takes a nap] by my feet.', 'Mi perrito duerme una siesta a mis pies.'),
      L('I [take-care-of:take care of] dinner while Marta sets the table.', 'Cuido la cena mientras Marta pone la mesa.'),
      L('"[take-your-time:Take your time]," she says. "[take-it-easy:Take it easy] tonight."', '«Tómate tu tiempo — tómalo con calma esta noche».'),
      L('After dinner, we [take-a-walk:take a walk] around the block.', 'Después de cenar caminamos alrededor de la cuadra.'),
      L('We [take-a-look:take a look] at the moon over the rooftops.', 'Miramos la luna sobre los techos.'),
      L('I [take-notes:take notes] for tomorrow on the kitchen table.', 'Tomo notas para mañana en la mesa de la cocina.'),
      L('We [take-turns:take turns] reading one page of a storybook.', 'Nos turnamos leyendo una página de un cuentario.'),
      L('"[take-care:Take care], see you tomorrow," Marta whispers at her door.', '«Cuídate, nos vemos mañana», susurra Marta en su puerta.'),
      L('I [take-a-seat:take a seat] by the window and [take-a-look:take a look] at the quiet street.', 'Me siento junto a la ventana y miro la calle tranquila.'),
    ],
  },
  {
    id: 'take-story-5', title: 'Questions on the Way', subtitle: 'Preguntas y respuestas cotidianas \u00b7 12 chunks de TAKE', duration: '02:20',
    chunkIds: ['take-the-bus','take-a-walk','take-off','take-a-seat','take-a-look','take-it-easy','take-care-of','take-a-break','take-notes','take-part-in','take-a-photo','take-a-shower'],
    lines: [
      Q('Do you [take-the-bus:take the bus] to work? \u2014 Yes, I [take-the-bus:take the bus] before eight.', '¿Tomas el bus al trabajo? \u2014 Sí, tomo el bus antes de las ocho.'),
      Q('Shall we [take-a-walk:take a walk] after dinner? \u2014 Yes, let\'s [take-a-walk:take a walk] by the river.', '¿Damos una vuelta después de cenar? \u2014 Sí, demos una vuelta junto al río.'),
      Q('When will the plane [take-off:take off]? \u2014 It will [take-off:take off] at six.', '¿Cuándo despegará el avión? \u2014 Despegará a las seis.'),
      Q('Would you like to [take-a-seat:take a seat]? \u2014 Thanks, I\'ll [take-a-seat:take a seat] by the window.', '¿Te gustaría tomar asiento? \u2014 Gracias, me siento junto a la ventana.'),
      Q('Can I [take-a-look:take a look] at the menu? \u2014 Of course, [take-a-look:take a look].', '¿Puedo ver el menú? \u2014 Claro, mira.'),
      Q('Do you [take-it-easy:take it easy] on Sundays? \u2014 Yes, I [take-it-easy:take it easy] all day.', '¿Te relajas los domingos? \u2014 Sí, todo el día.'),
      Q('Can you [take-care-of:take care of] my dog this weekend? \u2014 Yes, I\'ll [take-care-of:take care of] him.', '¿Puedes cuidar a mi perro este fin de semana? \u2014 Sí, lo cuido.'),
      Q('Do we [take-a-break:take a break] at noon? \u2014 Yes, we [take-a-break:take a break] at one.', '¿Hacemos una pausa al mediodía? \u2014 Sí, a la una.'),
      Q('Do you [take-notes:take notes] in class? \u2014 Yes, I always [take-notes:take notes].', '¿Tomas apuntes en clase? \u2014 Siempre tomo apuntes.'),
      Q('Will she [take-part-in:take part in] the race? \u2014 Yes, she\'ll [take-part-in:take part in] it.', '¿Participará en la carrera? \u2014 Sí, participará.'),
      Q('Can you [take-a-photo:take a photo] of us? \u2014 Sure, I\'ll [take-a-photo:take a photo] of you.', '¿Nos tomas una foto? \u2014 Claro, les tomo una foto.'),
      Q('Do you [take-a-shower:take a shower] in the morning? \u2014 Yes, I [take-a-shower:take a shower] before work.', '¿Te bañas en la mañana? \u2014 Sí, me baño antes del trabajo.'),
    ],
  },
];

const MAKE_STORIES_RAW = [
  {
    id: 'make-story-1', title: 'My Small Apartment', subtitle: 'La mañana en mi apartamento · MAKE en casa', duration: '02:30',
    chunkIds: ['make-the-bed','make-coffee','make-breakfast','make-a-decision','make-a-list','make-sure','make-a-call','make-time','make-a-mistake','make-a-plan','make-dinner'],
    lines: [
      L('I [make-the-bed:make the bed] and open my small kitchen window.', 'Hago la cama y abro la ventana de mi cocinita.'),
      L('I [make-coffee:make coffee] and [make-breakfast:make breakfast] with warm bread.', 'Hago café y preparo el desayuno con pan tibio.'),
      L('Today I [make-a-decision:make a decision]: I walk to work, not the bus.', 'Hoy tomo una decisión: camino al trabajo, no tomo el bus.'),
      L('I [make-a-list:make a list] for the day on the fridge.', 'Hago la lista del día en la nevera.'),
      L('I [make-sure:make sure] my keys and phone are in my bag.', 'Me aseguro de que mis llaves y mi teléfono estén en mi bolso.'),
      L('Marta [make-a-call:makes a call] to me from the street.', 'Marta me llama desde la calle.'),
      L('We [make-time:make time] to talk by the door.', 'Hacemos tiempo para hablar junto a la puerta.'),
      L('I [make-a-mistake:make a mistake] and forget my notebook at home.', 'Cometo un error y olvido mi libreta en casa.'),
      L('I [make-a-plan:make a plan] to come back for it at lunch.', 'Hago un plan para volver por ella al almuerzo.'),
      L('At night, I [make-dinner:make dinner] slowly and rest.', 'De noche preparo la cena despacio y descanso.'),
      L('Before bed, I [make-a-list:make a list] for tomorrow.', 'Antes de dormir hago la lista de mañana.'),
      L('I [make-sure:make sure] the door is closed and dream of a good day.', 'Me aseguro de que la puerta esté cerrada y sueño con un buen día.'),
    ],
  },
  {
    id: 'make-story-2', title: 'The New Project', subtitle: 'El proyecto en equipo · MAKE en la oficina', duration: '02:30',
    chunkIds: ['make-a-plan','make-a-list','make-a-call','make-a-decision','make-a-mistake','make-sure','make-time','make-friends','make-money','make-a-noise'],
    lines: [
      L('Today we [make-a-plan:make a plan] for the new project together.', 'Hoy hacemos juntos el plan del proyecto nuevo.'),
      L('I [make-a-list:make a list] of things to do before noon.', 'Hago la lista de cosas antes del mediodía.'),
      L('Marta [make-a-call:makes a call] to a client about the schedule.', 'Marta llama a un cliente por el horario.'),
      L('We [make-a-decision:make a decision] and choose the blue design.', 'Tomamos una decisión y elegimos el diseño azul.'),
      L('I [make-a-mistake:make a mistake] with one number on the page.', 'Cometo un error con un número de la página.'),
      L('Marta [make-sure:makes sure] every number is correct.', 'Marta se asegura de que cada número esté correcto.'),
      L('We [make-time:make time] to help the new intern, Leo.', 'Hacemos tiempo para ayudar al pasante nuevo, Leo.'),
      L('Leo [make-friends:makes friends] with everyone before lunch.', 'Leo hace amigos con todos antes del almuerzo.'),
      L('The boss says our small team can [make-money:make money] with this idea.', 'El jefe dice que nuestro equipo puede ganar dinero con esta idea.'),
      L('We [make-a-noise:make a noise] of joy when the client says yes.', 'Hacemos un ruido de alegría cuando el cliente dice sí.'),
      L('I [make-a-call:make a call] to my mother with the good news.', 'Llamo a mi mamá con la buena noticia.'),
      L('Before leaving, I [make-sure:make sure] my list is complete.', 'Antes de salir me aseguro de que mi lista esté completa.'),
    ],
  },
  {
    id: 'make-story-3', title: 'The Street Fair', subtitle: 'La feria con Don Luis · MAKE celebrando', duration: '02:30',
    chunkIds: ['make-friends','make-a-card','make-a-noise','make-a-decision','make-sure','make-a-cake','make-a-mess','make-time','make-money','make-a-call','make-a-list','make-it'],
    lines: [
      L('At the street fair, we [make-friends:make friends] with Don Luis\' neighbors.', 'En la feria callejera hacemos amigos con los vecinos de Don Luis.'),
      L('Marta [make-a-card:makes a card] for the fair\'s oldest singer.', 'Marta hace una tarjeta para la cantante más mayor de la feria.'),
      L('A band [make-a-noise:makes a big noise] with drums and trumpets.', 'Una banda hace mucho ruido con tambores y trompetas.'),
      L('I [make-a-decision:make a decision] and buy a red hat.', 'Tomo una decisión y compro un sombrero rojo.'),
      L('Don Luis [make-sure:makes sure] we try his warm cake.', 'Don Luis se asegura de que probemos su pastel tibio.'),
      L('We [make-a-cake:make a cake] disappear in one minute!', '¡Hacemos desaparecer un pastel en un minuto!'),
      L('Leo [make-a-mess:makes a mess] with blue paint on his hands.', 'Leo hace un desastre con pintura azul en las manos.'),
      L('We [make-time:make time] to paint a small banner together.', 'Hacemos tiempo para pintar una pancarta pequeña juntos.'),
      L('The fair [make-money:makes money] for the children\'s park.', 'La feria recauda dinero para el parque de los niños.'),
      L('Marta [make-a-call:makes a call] to her sister about the fair.', 'Marta llama a su hermana por la feria.'),
      L('I [make-a-list:make a list] of new friends and their names.', 'Hago una lista de amigos nuevos y sus nombres.'),
      L('We [make-it:make it] home tired, happy, and full of music.', 'Llegamos a casa cansados, felices y llenos de música.'),
    ],
  },
  {
    id: 'make-story-4', title: 'A Small Celebration', subtitle: 'La sorpresa para Marta · MAKE en fiesta', duration: '02:30',
    chunkIds: ['make-a-plan','make-a-list','make-the-bed','make-a-call','make-a-card','make-sure','make-dinner','make-a-mess','make-a-cake','make-a-noise','make-time','make-friends','make-it'],
    lines: [
      L('Today we [make-a-plan:make a plan]: a surprise dinner for Marta.', 'Hoy hacemos un plan: una cena sorpresa para Marta.'),
      L('I [make-a-list:make a list] of food, flowers, and music.', 'Hago la lista de comida, flores y música.'),
      L('In the morning I [make-the-bed:make the bed] and clean the sofa.', 'En la mañana hago la cama y limpio el sofá.'),
      L('I [make-a-call:make a call] to Don Luis for a special cake.', 'Llamo a Don Luis por un pastel especial.'),
      L('Leo [make-a-card:makes a card] with a big yellow sun.', 'Leo hace una tarjeta con un sol amarillo grande.'),
      L('We [make-sure:make sure] Marta knows nothing about tonight.', 'Nos aseguramos de que Marta no sepa nada de esta noche.'),
      L('I [make-dinner:make dinner] while Leo [make-a-mess:makes a mess] with flour.', 'Preparo la cena mientras Leo hace un desastre con la harina.'),
      L('We [make-a-cake:make a cake] with strawberries and cream.', 'Hacemos un pastel con fresas y crema.'),
      L('When Marta opens the door, we [make-a-noise:make a big happy noise].', 'Cuando Marta abre la puerta hacemos un gran ruido de alegría.'),
      L('We [make-time:make time] to eat, sing, and laugh together.', 'Hacemos tiempo para comer, cantar y reír juntos.'),
      L('Marta [make-friends:makes friends] with Leo\'s little sister in one minute.', 'Marta hace amistad con la hermanita de Leo en un minuto.'),
      L('We [make-it:make it] a night to remember — my small home feels big with friends.', 'Hacemos de esta noche una para recordar: mi casa pequeña se siente grande con amigos.'),
    ],
  },
  {
    id: 'make-story-5', title: 'Ask Me Anything', subtitle: 'Preguntas y respuestas cotidianas \u00b7 12 chunks de MAKE', duration: '02:20',
    chunkIds: ['make-the-bed','make-coffee','make-breakfast','make-dinner','make-a-call','make-a-list','make-a-plan','make-a-decision','make-a-mistake','make-sure','make-friends','make-a-cake'],
    lines: [
      Q('Do you [make-the-bed:make the bed] every morning? \u2014 Yes, I [make-the-bed:make the bed] right after I wake up.', '¿Haces la cama cada mañana? \u2014 Sí, en cuanto me despierto.'),
      Q('Do you [make-coffee:make coffee] after lunch? \u2014 Yes, I [make-coffee:make coffee] at three.', '¿Haces café después de comer? \u2014 Sí, a las tres.'),
      Q('Do you [make-breakfast:make breakfast] on Sundays? \u2014 Yes, I [make-breakfast:make breakfast] with the kids.', '¿Haces el desayuno los domingos? \u2014 Sí, con los niños.'),
      Q('Shall we [make-dinner:make dinner] together? \u2014 OK, let\'s [make-dinner:make dinner] at seven.', '¿Cenamos juntos? \u2014 Vale, cenemos a las siete.'),
      Q('Do you [make-a-call:make a call] to your mom every day? \u2014 Yes, I [make-a-call:make a call] every evening.', '¿Llamas a tu mamá todos los días? \u2014 Sí, cada tarde.'),
      Q('Do you [make-a-list:make a list] before shopping? \u2014 Yes, I [make-a-list:make a list] on Sundays.', '¿Haces una lista antes de comprar? \u2014 Sí, los domingos.'),
      Q('Are we going to [make-a-plan:make a plan] for the trip? \u2014 Yes, let\'s [make-a-plan:make a plan] tonight.', '¿Hacemos un plan para el viaje? \u2014 Sí, hagámoslo esta noche.'),
      Q('Should I [make-a-decision:make a decision] today? \u2014 Yes, [make-a-decision:make a decision] before noon.', '¿Debo tomar una decisión hoy? \u2014 Sí, tómala antes del mediodía.'),
      Q('Did I [make-a-mistake:make a mistake] with the address? \u2014 No, you did not [make-a-mistake:make a mistake]; the address is right.', '¿Me equivoqué con la dirección? \u2014 No, la dirección es correcta.'),
      Q('Do you [make-sure:make sure] the door is locked? \u2014 Yes, I [make-sure:make sure] it\'s locked every night.', '¿Te aseguras de que la puerta esté cerrada? \u2014 Sí, todas las noches.'),
      Q('How do you [make-friends:make friends] in a new city? \u2014 I [make-friends:make friends] at work and in the park.', '¿Cómo haces amigos en una ciudad nueva? \u2014 En el trabajo y en el parque.'),
      Q('Do you [make-a-cake:make a cake] for birthdays? \u2014 Yes, I [make-a-cake:make a cake] for everyone.', '¿Haces un pastel para cumpleaños? \u2014 Sí, para todos.'),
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

const take = buildStories(TAKE_STORIES_RAW, TAKE_CHUNKS);
const make = buildStories(MAKE_STORIES_RAW, MAKE_CHUNKS);
const allErrors = take.errors.concat(make.errors);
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
  ' * Niveles TAKE y MAKE — generados por scripts/generate-take-make.mjs desde el spec aprobado',
  ' * (docs/plan-niveles-take-make.md, historias aprobadas por Erickson 2026-12-12).',
  ' * No editar a mano: editar el generador y volver a correrlo.',
  ' */',
  '',
  'export const TAKE_CHUNKS = ' + JSON.stringify(withExamples(TAKE_CHUNKS, take.stories), null, 2) + ';',
  '',
  'export const MAKE_CHUNKS = ' + JSON.stringify(withExamples(MAKE_CHUNKS, make.stories), null, 2) + ';',
  '',
  'export const TAKE_STORIES = ' + JSON.stringify(take.stories, null, 2) + ';',
  '',
  'export const MAKE_STORIES = ' + JSON.stringify(make.stories, null, 2) + ';',
  '',
].join('\n');

fs.writeFileSync('src/data/takeMakeData.js', out, 'utf8');
console.log('takeMakeData.js escrito: ' + out.length + ' chars');
console.log('TAKE historias: ' + take.stories.length + ' | MAKE historias: ' + make.stories.length);
console.log('validacion OK: 12 lineas por historia, todos los chunks de cada lista aparecen en sus lineas');
