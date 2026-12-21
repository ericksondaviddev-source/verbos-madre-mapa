/**
 * Nivel GO — generado por scripts/generate-go-come.mjs desde el spec aprobado
 * (docs/plan-niveles-go-come.md, chunks e historias aprobados por Erickson 2026-12-12).
 * No editar a mano: editar el generador y volver a correrlo.
 */

export const GO_CHUNKS = [
  {
    "id": "go-home",
    "phrase": "go home",
    "meaning": "ir/volver a casa",
    "note": "Sin preposición: go home, no go to home.",
    "example": "Do you go home for lunch? — Yes, I go home at noon."
  },
  {
    "id": "go-to-work",
    "phrase": "go to work",
    "meaning": "ir al trabajo",
    "note": "La rutina de todos los días.",
    "example": "Do you go to work by bus? — Yes, I go to work by bus."
  },
  {
    "id": "go-out",
    "phrase": "go out",
    "meaning": "salir",
    "note": "Salir de casa, de noche o de paseo.",
    "example": "Shall we go out tonight? — Yes, let's go out at seven."
  },
  {
    "id": "go-on",
    "phrase": "go on",
    "meaning": "seguir / continuar",
    "note": "Seguir haciendo algo sin parar.",
    "example": "Are you ready to go on? — Yes, let's go on."
  },
  {
    "id": "go-away",
    "phrase": "go away",
    "meaning": "irse / escaparse",
    "note": "Alejarse un rato o para siempre.",
    "example": "The rain goes away and the sun comes back."
  },
  {
    "id": "go-back",
    "phrase": "go back",
    "meaning": "volver / regresar",
    "note": "Regresar al lugar donde estabas.",
    "example": "When do we go back? — We go back at six."
  },
  {
    "id": "go-through",
    "phrase": "go through",
    "meaning": "pasar por / atravesar",
    "note": "Cruzar un lugar o un momento difícil.",
    "example": "He goes through the wet street slowly."
  },
  {
    "id": "go-over",
    "phrase": "go over",
    "meaning": "cruzar / pasar a ver",
    "note": "Pasar por encima o acercarse a alguien.",
    "example": "After the rain, I go over to Don Luis's market."
  },
  {
    "id": "go-along",
    "phrase": "go along",
    "meaning": "ir a lo largo de / junto a",
    "note": "Acompañar el camino de un río o una calle.",
    "example": "We go through the trees and go along the river."
  },
  {
    "id": "go-around",
    "phrase": "go around",
    "meaning": "rodear / dar la vuelta",
    "note": "Dar la vuelta a algo.",
    "example": "We go around the puddles with the boxes."
  },
  {
    "id": "go-straight",
    "phrase": "go straight",
    "meaning": "ir derecho / seguir derecho",
    "note": "Sin doblar en las esquinas.",
    "example": "Should we go straight home? — No, let's go straight to the market first."
  },
  {
    "id": "go-together",
    "phrase": "go together",
    "meaning": "ir juntos",
    "note": "El mismo plan, con compañía.",
    "example": "Do we go together to the fair? — Yes, we go together on Saturday."
  },
  {
    "id": "go-ahead",
    "phrase": "go ahead",
    "meaning": "adelante / sigue tú",
    "note": "Dar permiso para seguir o empezar.",
    "example": "\"Go ahead,\" Marta says. \"I am right here.\""
  },
  {
    "id": "go-by",
    "phrase": "go by",
    "meaning": "pasar por / ir en",
    "note": "Pasar cerca o viajar en un medio.",
    "example": "Does the bus go by your house? — Yes, it goes by my house every hour."
  },
  {
    "id": "go-in",
    "phrase": "go in",
    "meaning": "entrar",
    "note": "Entrar por la puerta.",
    "example": "Do we go in through this door? — Yes, we go in here."
  },
  {
    "id": "go-up",
    "phrase": "go up",
    "meaning": "subir",
    "note": "Escaleras, colinas y precios.",
    "example": "Do you go up the hill on Sundays? — Yes, we go up in the morning."
  },
  {
    "id": "go-down",
    "phrase": "go down",
    "meaning": "bajar",
    "note": "Bajar a la calle, al sur o al fondo.",
    "example": "Do you go down to the beach in summer? — Yes, we go down every weekend."
  },
  {
    "id": "go-with",
    "phrase": "go with",
    "meaning": "ir con / acompañar",
    "note": "Acompañar a una persona.",
    "example": "Can I go with you? — Of course, go with Marta and me."
  }
];

export const GO_STORIES = [
  {
    "id": "go-story-1",
    "title": "Going to Work",
    "subtitle": "La mañana camino al trabajo · GO en ruta",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "go-to-work",
        "phrase": "go to work",
        "meaning": "ir al trabajo",
        "note": "La rutina de todos los días.",
        "example": "Every morning, I go to work early."
      },
      {
        "id": "go-out",
        "phrase": "go out",
        "meaning": "salir",
        "note": "Salir de casa, de noche o de paseo.",
        "example": "I go out of my door and go by bus."
      },
      {
        "id": "go-by",
        "phrase": "go by",
        "meaning": "pasar por / ir en",
        "note": "Pasar cerca o viajar en un medio.",
        "example": "I go out of my door and go by bus."
      },
      {
        "id": "go-together",
        "phrase": "go together",
        "meaning": "ir juntos",
        "note": "El mismo plan, con compañía.",
        "example": "Marta and I go together to the stop."
      },
      {
        "id": "go-along",
        "phrase": "go along",
        "meaning": "ir a lo largo de / junto a",
        "note": "Acompañar el camino de un río o una calle.",
        "example": "We go along the river slowly."
      },
      {
        "id": "go-around",
        "phrase": "go around",
        "meaning": "rodear / dar la vuelta",
        "note": "Dar la vuelta a algo.",
        "example": "The bus goes around the old square."
      },
      {
        "id": "go-in",
        "phrase": "go in",
        "meaning": "entrar",
        "note": "Entrar por la puerta.",
        "example": "At the office, I go in with a smile."
      },
      {
        "id": "go-ahead",
        "phrase": "go ahead",
        "meaning": "adelante / sigue tú",
        "note": "Dar permiso para seguir o empezar.",
        "example": "My boss says, \"Go ahead, start your day.\""
      },
      {
        "id": "go-up",
        "phrase": "go up",
        "meaning": "subir",
        "note": "Escaleras, colinas y precios.",
        "example": "I go up the stairs to my desk."
      },
      {
        "id": "go-back",
        "phrase": "go back",
        "meaning": "volver / regresar",
        "note": "Regresar al lugar donde estabas.",
        "example": "At noon, I go back home for lunch."
      },
      {
        "id": "go-through",
        "phrase": "go through",
        "meaning": "pasar por / atravesar",
        "note": "Cruzar un lugar o un momento difícil.",
        "example": "Leo goes through the door with coffee."
      },
      {
        "id": "go-on",
        "phrase": "go on",
        "meaning": "seguir / continuar",
        "note": "Seguir haciendo algo sin parar.",
        "example": "We go on with our work until six."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Every morning, I go to work early.",
        "es": "Cada mañana voy al trabajo temprano.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Every morning, I "
          },
          {
            "type": "chunk",
            "chunkId": "go-to-work",
            "text": "go to work"
          },
          {
            "type": "text",
            "text": " early."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "I go out of my door and go by bus.",
        "es": "Salgo de mi puerta y voy en bus.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "go-out",
            "text": "go out"
          },
          {
            "type": "text",
            "text": " of my door and "
          },
          {
            "type": "chunk",
            "chunkId": "go-by",
            "text": "go by"
          },
          {
            "type": "text",
            "text": " bus."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Marta and I go together to the stop.",
        "es": "Marta y yo vamos juntos a la parada.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta and I "
          },
          {
            "type": "chunk",
            "chunkId": "go-together",
            "text": "go together"
          },
          {
            "type": "text",
            "text": " to the stop."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "We go along the river slowly.",
        "es": "Vamos despacio junto al río.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-along",
            "text": "go along"
          },
          {
            "type": "text",
            "text": " the river slowly."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "The bus goes around the old square.",
        "es": "El bus rodea la plaza vieja.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The bus "
          },
          {
            "type": "chunk",
            "chunkId": "go-around",
            "text": "goes around"
          },
          {
            "type": "text",
            "text": " the old square."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "At the office, I go in with a smile.",
        "es": "En la oficina entro con una sonrisa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At the office, I "
          },
          {
            "type": "chunk",
            "chunkId": "go-in",
            "text": "go in"
          },
          {
            "type": "text",
            "text": " with a smile."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "My boss says, \"Go ahead, start your day.\"",
        "es": "Mi jefe dice «adelante, empieza tu día».",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "My boss says, \""
          },
          {
            "type": "chunk",
            "chunkId": "go-ahead",
            "text": "Go ahead"
          },
          {
            "type": "text",
            "text": ", start your day.\""
          }
        ]
      },
      {
        "id": "l8",
        "plain": "I go up the stairs to my desk.",
        "es": "Subo las escaleras a mi escritorio.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "go-up",
            "text": "go up"
          },
          {
            "type": "text",
            "text": " the stairs to my desk."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "At noon, I go back home for lunch.",
        "es": "Al mediodía vuelvo a casa a almorzar.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At noon, I "
          },
          {
            "type": "chunk",
            "chunkId": "go-back",
            "text": "go back"
          },
          {
            "type": "text",
            "text": " home for lunch."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "After lunch, I go out again and go to work on foot.",
        "es": "Después de almorzar salgo otra vez y voy al trabajo a pie.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "After lunch, I "
          },
          {
            "type": "chunk",
            "chunkId": "go-out",
            "text": "go out"
          },
          {
            "type": "text",
            "text": " again and "
          },
          {
            "type": "chunk",
            "chunkId": "go-to-work",
            "text": "go to work"
          },
          {
            "type": "text",
            "text": " on foot."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Leo goes through the door with coffee.",
        "es": "Leo pasa por la puerta con café.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "go-through",
            "text": "goes through"
          },
          {
            "type": "text",
            "text": " the door with coffee."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "We go on with our work until six.",
        "es": "Seguimos con nuestro trabajo hasta las seis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-on",
            "text": "go on"
          },
          {
            "type": "text",
            "text": " with our work until six."
          }
        ]
      }
    ]
  },
  {
    "id": "go-story-2",
    "title": "A Trip to the Coast",
    "subtitle": "Una escapada a la costa · GO de viaje",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "go-away",
        "phrase": "go away",
        "meaning": "irse / escaparse",
        "note": "Alejarse un rato o para siempre.",
        "example": "On Saturday, we go away for one day."
      },
      {
        "id": "go-with",
        "phrase": "go with",
        "meaning": "ir con / acompañar",
        "note": "Acompañar a una persona.",
        "example": "Leo and I go with Marta to the coast road."
      },
      {
        "id": "go-by",
        "phrase": "go by",
        "meaning": "pasar por / ir en",
        "note": "Pasar cerca o viajar en un medio.",
        "example": "We go by train to the small town."
      },
      {
        "id": "go-through",
        "phrase": "go through",
        "meaning": "pasar por / atravesar",
        "note": "Cruzar un lugar o un momento difícil.",
        "example": "The train goes through green hills."
      },
      {
        "id": "go-over",
        "phrase": "go over",
        "meaning": "cruzar / pasar a ver",
        "note": "Pasar por encima o acercarse a alguien.",
        "example": "We go over a long bridge together."
      },
      {
        "id": "go-along",
        "phrase": "go along",
        "meaning": "ir a lo largo de / junto a",
        "note": "Acompañar el camino de un río o una calle.",
        "example": "We go along the beach all morning."
      },
      {
        "id": "go-around",
        "phrase": "go around",
        "meaning": "rodear / dar la vuelta",
        "note": "Dar la vuelta a algo.",
        "example": "At noon, we go around the little port."
      },
      {
        "id": "go-straight",
        "phrase": "go straight",
        "meaning": "ir derecho / seguir derecho",
        "note": "Sin doblar en las esquinas.",
        "example": "A sign says, \"Go straight to the beach.\""
      },
      {
        "id": "go-out",
        "phrase": "go out",
        "meaning": "salir",
        "note": "Salir de casa, de noche o de paseo.",
        "example": "We go out on a small boat."
      },
      {
        "id": "go-on",
        "phrase": "go on",
        "meaning": "seguir / continuar",
        "note": "Seguir haciendo algo sin parar.",
        "example": "The boat goes on slowly in the sun."
      },
      {
        "id": "go-back",
        "phrase": "go back",
        "meaning": "volver / regresar",
        "note": "Regresar al lugar donde estabas.",
        "example": "At five, we go back to the station."
      },
      {
        "id": "go-home",
        "phrase": "go home",
        "meaning": "ir/volver a casa",
        "note": "Sin preposición: go home, no go to home.",
        "example": "At night, we go home tired and happy."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "On Saturday, we go away for one day.",
        "es": "El sábado nos escapamos por un día.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "On Saturday, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-away",
            "text": "go away"
          },
          {
            "type": "text",
            "text": " for one day."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Leo and I go with Marta to the coast road.",
        "es": "Leo y yo vamos con Marta a la carretera de la costa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo and I "
          },
          {
            "type": "chunk",
            "chunkId": "go-with",
            "text": "go with"
          },
          {
            "type": "text",
            "text": " Marta to the coast road."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We go by train to the small town.",
        "es": "Vamos en tren al pueblo pequeño.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-by",
            "text": "go by"
          },
          {
            "type": "text",
            "text": " train to the small town."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "The train goes through green hills.",
        "es": "El tren pasa por colinas verdes.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The train "
          },
          {
            "type": "chunk",
            "chunkId": "go-through",
            "text": "goes through"
          },
          {
            "type": "text",
            "text": " green hills."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "We go over a long bridge together.",
        "es": "Cruzamos un puente largo juntos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-over",
            "text": "go over"
          },
          {
            "type": "text",
            "text": " a long bridge together."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "We go along the beach all morning.",
        "es": "Caminamos por la playa toda la mañana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-along",
            "text": "go along"
          },
          {
            "type": "text",
            "text": " the beach all morning."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "At noon, we go around the little port.",
        "es": "Al mediodía rodeamos el puerto pequeño.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At noon, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-around",
            "text": "go around"
          },
          {
            "type": "text",
            "text": " the little port."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "A sign says, \"Go straight to the beach.\"",
        "es": "Un letrero dice «sigue derecho a la playa».",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "A sign says, \""
          },
          {
            "type": "chunk",
            "chunkId": "go-straight",
            "text": "Go straight"
          },
          {
            "type": "text",
            "text": " to the beach.\""
          }
        ]
      },
      {
        "id": "l9",
        "plain": "We go out on a small boat.",
        "es": "Salimos en un bote pequeño.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-out",
            "text": "go out"
          },
          {
            "type": "text",
            "text": " on a small boat."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "The boat goes on slowly in the sun.",
        "es": "El bote sigue despacio bajo el sol.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The boat "
          },
          {
            "type": "chunk",
            "chunkId": "go-on",
            "text": "goes on"
          },
          {
            "type": "text",
            "text": " slowly in the sun."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "At five, we go back to the station.",
        "es": "A las cinco volvemos a la estación.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At five, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-back",
            "text": "go back"
          },
          {
            "type": "text",
            "text": " to the station."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "At night, we go home tired and happy.",
        "es": "De noche volvemos a casa cansados y felices.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At night, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-home",
            "text": "go home"
          },
          {
            "type": "text",
            "text": " tired and happy."
          }
        ]
      }
    ]
  },
  {
    "id": "go-story-3",
    "title": "Going Up the Hill",
    "subtitle": "El domingo en la colina · GO de paseo",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "go-out",
        "phrase": "go out",
        "meaning": "salir",
        "note": "Salir de casa, de noche o de paseo.",
        "example": "On Sunday, we go out early to the hill."
      },
      {
        "id": "go-together",
        "phrase": "go together",
        "meaning": "ir juntos",
        "note": "El mismo plan, con compañía.",
        "example": "Leo and I go together with Marta."
      },
      {
        "id": "go-up",
        "phrase": "go up",
        "meaning": "subir",
        "note": "Escaleras, colinas y precios.",
        "example": "We go up the stone steps slowly."
      },
      {
        "id": "go-through",
        "phrase": "go through",
        "meaning": "pasar por / atravesar",
        "note": "Cruzar un lugar o un momento difícil.",
        "example": "We go through the trees and go along the river."
      },
      {
        "id": "go-along",
        "phrase": "go along",
        "meaning": "ir a lo largo de / junto a",
        "note": "Acompañar el camino de un río o una calle.",
        "example": "We go through the trees and go along the river."
      },
      {
        "id": "go-ahead",
        "phrase": "go ahead",
        "meaning": "adelante / sigue tú",
        "note": "Dar permiso para seguir o empezar.",
        "example": "\"Go ahead,\" Marta says. \"I am right here.\""
      },
      {
        "id": "go-straight",
        "phrase": "go straight",
        "meaning": "ir derecho / seguir derecho",
        "note": "Sin doblar en las esquinas.",
        "example": "We go straight to the top of the hill."
      },
      {
        "id": "go-around",
        "phrase": "go around",
        "meaning": "rodear / dar la vuelta",
        "note": "Dar la vuelta a algo.",
        "example": "We go around the old tower and rest."
      },
      {
        "id": "go-down",
        "phrase": "go down",
        "meaning": "bajar",
        "note": "Bajar a la calle, al sur o al fondo.",
        "example": "From the top, we go down to the lake."
      },
      {
        "id": "go-over",
        "phrase": "go over",
        "meaning": "cruzar / pasar a ver",
        "note": "Pasar por encima o acercarse a alguien.",
        "example": "We go over a small wooden bridge."
      },
      {
        "id": "go-on",
        "phrase": "go on",
        "meaning": "seguir / continuar",
        "note": "Seguir haciendo algo sin parar.",
        "example": "The path goes on under the trees."
      },
      {
        "id": "go-back",
        "phrase": "go back",
        "meaning": "volver / regresar",
        "note": "Regresar al lugar donde estabas.",
        "example": "At noon, we go back to the village."
      },
      {
        "id": "go-home",
        "phrase": "go home",
        "meaning": "ir/volver a casa",
        "note": "Sin preposición: go home, no go to home.",
        "example": "We go home with flowers in our hands."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "On Sunday, we go out early to the hill.",
        "es": "El domingo salimos temprano a la colina.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "On Sunday, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-out",
            "text": "go out"
          },
          {
            "type": "text",
            "text": " early to the hill."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Leo and I go together with Marta.",
        "es": "Leo y yo vamos juntos con Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo and I "
          },
          {
            "type": "chunk",
            "chunkId": "go-together",
            "text": "go together"
          },
          {
            "type": "text",
            "text": " with Marta."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We go up the stone steps slowly.",
        "es": "Subimos despacio los escalones de piedra.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-up",
            "text": "go up"
          },
          {
            "type": "text",
            "text": " the stone steps slowly."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "We go through the trees and go along the river.",
        "es": "Pasamos por los árboles y seguimos junto al río.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-through",
            "text": "go through"
          },
          {
            "type": "text",
            "text": " the trees and "
          },
          {
            "type": "chunk",
            "chunkId": "go-along",
            "text": "go along"
          },
          {
            "type": "text",
            "text": " the river."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "\"Go ahead,\" Marta says. \"I am right here.\"",
        "es": "«Adelante», dice Marta. «Estoy justo aquí».",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "\""
          },
          {
            "type": "chunk",
            "chunkId": "go-ahead",
            "text": "Go ahead"
          },
          {
            "type": "text",
            "text": ",\" Marta says. \"I am right here.\""
          }
        ]
      },
      {
        "id": "l6",
        "plain": "We go straight to the top of the hill.",
        "es": "Vamos derecho a la cima de la colina.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-straight",
            "text": "go straight"
          },
          {
            "type": "text",
            "text": " to the top of the hill."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "We go around the old tower and rest.",
        "es": "Rodeamos la torre vieja y descansamos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-around",
            "text": "go around"
          },
          {
            "type": "text",
            "text": " the old tower and rest."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "From the top, we go down to the lake.",
        "es": "Desde la cima bajamos al lago.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "From the top, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-down",
            "text": "go down"
          },
          {
            "type": "text",
            "text": " to the lake."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "We go over a small wooden bridge.",
        "es": "Cruzamos un puente pequeño de madera.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-over",
            "text": "go over"
          },
          {
            "type": "text",
            "text": " a small wooden bridge."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "The path goes on under the trees.",
        "es": "El camino sigue bajo los árboles.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The path "
          },
          {
            "type": "chunk",
            "chunkId": "go-on",
            "text": "goes on"
          },
          {
            "type": "text",
            "text": " under the trees."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "At noon, we go back to the village.",
        "es": "Al mediodía volvemos al pueblo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At noon, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-back",
            "text": "go back"
          },
          {
            "type": "text",
            "text": " to the village."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "We go home with flowers in our hands.",
        "es": "Volvemos a casa con flores en las manos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-home",
            "text": "go home"
          },
          {
            "type": "text",
            "text": " with flowers in our hands."
          }
        ]
      }
    ]
  },
  {
    "id": "go-story-4",
    "title": "After the Rain",
    "subtitle": "Ayudando en el mercado · GO bajo la lluvia",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "go-over",
        "phrase": "go over",
        "meaning": "cruzar / pasar a ver",
        "note": "Pasar por encima o acercarse a alguien.",
        "example": "After the rain, I go over to Don Luis's market."
      },
      {
        "id": "go-in",
        "phrase": "go in",
        "meaning": "entrar",
        "note": "Entrar por la puerta.",
        "example": "I go in and say hello to Marta."
      },
      {
        "id": "go-out",
        "phrase": "go out",
        "meaning": "salir",
        "note": "Salir de casa, de noche o de paseo.",
        "example": "We go out with boxes of fruit."
      },
      {
        "id": "go-by",
        "phrase": "go by",
        "meaning": "pasar por / ir en",
        "note": "Pasar cerca o viajar en un medio.",
        "example": "Leo goes by bike to help us."
      },
      {
        "id": "go-through",
        "phrase": "go through",
        "meaning": "pasar por / atravesar",
        "note": "Cruzar un lugar o un momento difícil.",
        "example": "He goes through the wet street slowly."
      },
      {
        "id": "go-around",
        "phrase": "go around",
        "meaning": "rodear / dar la vuelta",
        "note": "Dar la vuelta a algo.",
        "example": "We go around the puddles with the boxes."
      },
      {
        "id": "go-on",
        "phrase": "go on",
        "meaning": "seguir / continuar",
        "note": "Seguir haciendo algo sin parar.",
        "example": "\"Go on,\" Don Luis says. \"The market opens tomorrow.\""
      },
      {
        "id": "go-with",
        "phrase": "go with",
        "meaning": "ir con / acompañar",
        "note": "Acompañar a una persona.",
        "example": "I go with Leo and carry the last box."
      },
      {
        "id": "go-away",
        "phrase": "go away",
        "meaning": "irse / escaparse",
        "note": "Alejarse un rato o para siempre.",
        "example": "The rain goes away and the sun comes back."
      },
      {
        "id": "go-back",
        "phrase": "go back",
        "meaning": "volver / regresar",
        "note": "Regresar al lugar donde estabas.",
        "example": "At night, we go back home together."
      },
      {
        "id": "go-to-work",
        "phrase": "go to work",
        "meaning": "ir al trabajo",
        "note": "La rutina de todos los días.",
        "example": "Tomorrow, Leo goes to work with us again."
      },
      {
        "id": "go-home",
        "phrase": "go home",
        "meaning": "ir/volver a casa",
        "note": "Sin preposición: go home, no go to home.",
        "example": "And I go home with a big smile."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "After the rain, I go over to Don Luis's market.",
        "es": "Después de la lluvia voy al mercado de Don Luis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "After the rain, I "
          },
          {
            "type": "chunk",
            "chunkId": "go-over",
            "text": "go over"
          },
          {
            "type": "text",
            "text": " to Don Luis's market."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "I go in and say hello to Marta.",
        "es": "Entro y saludo a Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "go-in",
            "text": "go in"
          },
          {
            "type": "text",
            "text": " and say hello to Marta."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We go out with boxes of fruit.",
        "es": "Salimos con cajas de fruta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-out",
            "text": "go out"
          },
          {
            "type": "text",
            "text": " with boxes of fruit."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Leo goes by bike to help us.",
        "es": "Leo viene en bici a ayudarnos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "go-by",
            "text": "goes by"
          },
          {
            "type": "text",
            "text": " bike to help us."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "He goes through the wet street slowly.",
        "es": "Pasa despacio por la calle mojada.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "He "
          },
          {
            "type": "chunk",
            "chunkId": "go-through",
            "text": "goes through"
          },
          {
            "type": "text",
            "text": " the wet street slowly."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "We go around the puddles with the boxes.",
        "es": "Rodeamos los charcos con las cajas.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "go-around",
            "text": "go around"
          },
          {
            "type": "text",
            "text": " the puddles with the boxes."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "\"Go on,\" Don Luis says. \"The market opens tomorrow.\"",
        "es": "«Sigan», dice Don Luis. «El mercado abre mañana».",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "\""
          },
          {
            "type": "chunk",
            "chunkId": "go-on",
            "text": "Go on"
          },
          {
            "type": "text",
            "text": ",\" Don Luis says. \"The market opens tomorrow.\""
          }
        ]
      },
      {
        "id": "l8",
        "plain": "I go with Leo and carry the last box.",
        "es": "Voy con Leo y cargo la última caja.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "go-with",
            "text": "go with"
          },
          {
            "type": "text",
            "text": " Leo and carry the last box."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "The rain goes away and the sun comes back.",
        "es": "La lluvia se va y vuelve el sol.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The rain "
          },
          {
            "type": "chunk",
            "chunkId": "go-away",
            "text": "goes away"
          },
          {
            "type": "text",
            "text": " and the sun comes back."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "At night, we go back home together.",
        "es": "De noche volvemos a casa juntos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At night, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-back",
            "text": "go back"
          },
          {
            "type": "text",
            "text": " home together."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Tomorrow, Leo goes to work with us again.",
        "es": "Mañana Leo va al trabajo con nosotros otra vez.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Tomorrow, Leo "
          },
          {
            "type": "chunk",
            "chunkId": "go-to-work",
            "text": "goes to work"
          },
          {
            "type": "text",
            "text": " with us again."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "And I go home with a big smile.",
        "es": "Y yo llego a casa con una sonrisa grande.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "And I "
          },
          {
            "type": "chunk",
            "chunkId": "go-home",
            "text": "go home"
          },
          {
            "type": "text",
            "text": " with a big smile."
          }
        ]
      }
    ]
  },
  {
    "id": "go-story-5",
    "title": "Going Places",
    "subtitle": "Preguntas y respuestas cotidianas · 12 chunks de GO",
    "duration": "02:20",
    "pattern": "story",
    "chunks": [
      {
        "id": "go-to-work",
        "phrase": "go to work",
        "meaning": "ir al trabajo",
        "note": "La rutina de todos los días.",
        "example": "Do you go to work by bus? — Yes, I go to work by bus."
      },
      {
        "id": "go-home",
        "phrase": "go home",
        "meaning": "ir/volver a casa",
        "note": "Sin preposición: go home, no go to home.",
        "example": "Do you go home for lunch? — Yes, I go home at noon."
      },
      {
        "id": "go-out",
        "phrase": "go out",
        "meaning": "salir",
        "note": "Salir de casa, de noche o de paseo.",
        "example": "Shall we go out tonight? — Yes, let's go out at seven."
      },
      {
        "id": "go-together",
        "phrase": "go together",
        "meaning": "ir juntos",
        "note": "El mismo plan, con compañía.",
        "example": "Do we go together to the fair? — Yes, we go together on Saturday."
      },
      {
        "id": "go-with",
        "phrase": "go with",
        "meaning": "ir con / acompañar",
        "note": "Acompañar a una persona.",
        "example": "Can I go with you? — Of course, go with Marta and me."
      },
      {
        "id": "go-by",
        "phrase": "go by",
        "meaning": "pasar por / ir en",
        "note": "Pasar cerca o viajar en un medio.",
        "example": "Does the bus go by your house? — Yes, it goes by my house every hour."
      },
      {
        "id": "go-straight",
        "phrase": "go straight",
        "meaning": "ir derecho / seguir derecho",
        "note": "Sin doblar en las esquinas.",
        "example": "Should we go straight home? — No, let's go straight to the market first."
      },
      {
        "id": "go-back",
        "phrase": "go back",
        "meaning": "volver / regresar",
        "note": "Regresar al lugar donde estabas.",
        "example": "When do we go back? — We go back at six."
      },
      {
        "id": "go-up",
        "phrase": "go up",
        "meaning": "subir",
        "note": "Escaleras, colinas y precios.",
        "example": "Do you go up the hill on Sundays? — Yes, we go up in the morning."
      },
      {
        "id": "go-down",
        "phrase": "go down",
        "meaning": "bajar",
        "note": "Bajar a la calle, al sur o al fondo.",
        "example": "Do you go down to the beach in summer? — Yes, we go down every weekend."
      },
      {
        "id": "go-on",
        "phrase": "go on",
        "meaning": "seguir / continuar",
        "note": "Seguir haciendo algo sin parar.",
        "example": "Are you ready to go on? — Yes, let's go on."
      },
      {
        "id": "go-in",
        "phrase": "go in",
        "meaning": "entrar",
        "note": "Entrar por la puerta.",
        "example": "Do we go in through this door? — Yes, we go in here."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Do you go to work by bus? — Yes, I go to work by bus.",
        "es": "¿Vas al trabajo en bus? — Sí, voy al trabajo en bus.",
        "pattern": "question",
        "question": "Do you go to work by bus?",
        "answer": "Yes, I go to work by bus.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "go-to-work",
            "text": "go to work"
          },
          {
            "type": "text",
            "text": " by bus? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "go-to-work",
            "text": "go to work"
          },
          {
            "type": "text",
            "text": " by bus."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Do you go home for lunch? — Yes, I go home at noon.",
        "es": "¿Vuelves a casa a almorzar? — Sí, vuelvo a casa al mediodía.",
        "pattern": "question",
        "question": "Do you go home for lunch?",
        "answer": "Yes, I go home at noon.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "go-home",
            "text": "go home"
          },
          {
            "type": "text",
            "text": " for lunch? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "go-home",
            "text": "go home"
          },
          {
            "type": "text",
            "text": " at noon."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Shall we go out tonight? — Yes, let's go out at seven.",
        "es": "¿Salimos esta noche? — Sí, salgamos a las siete.",
        "pattern": "question",
        "question": "Shall we go out tonight?",
        "answer": "Yes, let's go out at seven.",
        "segments": [
          {
            "type": "text",
            "text": "Shall we "
          },
          {
            "type": "chunk",
            "chunkId": "go-out",
            "text": "go out"
          },
          {
            "type": "text",
            "text": " tonight? — Yes, let's "
          },
          {
            "type": "chunk",
            "chunkId": "go-out",
            "text": "go out"
          },
          {
            "type": "text",
            "text": " at seven."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Do we go together to the fair? — Yes, we go together on Saturday.",
        "es": "¿Vamos juntos a la feria? — Sí, vamos juntos el sábado.",
        "pattern": "question",
        "question": "Do we go together to the fair?",
        "answer": "Yes, we go together on Saturday.",
        "segments": [
          {
            "type": "text",
            "text": "Do we "
          },
          {
            "type": "chunk",
            "chunkId": "go-together",
            "text": "go together"
          },
          {
            "type": "text",
            "text": " to the fair? — Yes, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-together",
            "text": "go together"
          },
          {
            "type": "text",
            "text": " on Saturday."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Can I go with you? — Of course, go with Marta and me.",
        "es": "¿Puedo ir contigo? — Claro, ve con Marta y conmigo.",
        "pattern": "question",
        "question": "Can I go with you?",
        "answer": "Of course, go with Marta and me.",
        "segments": [
          {
            "type": "text",
            "text": "Can I "
          },
          {
            "type": "chunk",
            "chunkId": "go-with",
            "text": "go with"
          },
          {
            "type": "text",
            "text": " you? — Of course, "
          },
          {
            "type": "chunk",
            "chunkId": "go-with",
            "text": "go with"
          },
          {
            "type": "text",
            "text": " Marta and me."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Does the bus go by your house? — Yes, it goes by my house every hour.",
        "es": "¿El bus pasa por tu casa? — Sí, pasa por mi casa cada hora.",
        "pattern": "question",
        "question": "Does the bus go by your house?",
        "answer": "Yes, it goes by my house every hour.",
        "segments": [
          {
            "type": "text",
            "text": "Does the bus "
          },
          {
            "type": "chunk",
            "chunkId": "go-by",
            "text": "go by"
          },
          {
            "type": "text",
            "text": " your house? — Yes, it "
          },
          {
            "type": "chunk",
            "chunkId": "go-by",
            "text": "goes by"
          },
          {
            "type": "text",
            "text": " my house every hour."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "When do we go back? — We go back at six.",
        "es": "¿Cuándo volvemos? — Volvemos a las seis.",
        "pattern": "question",
        "question": "When do we go back?",
        "answer": "We go back at six.",
        "segments": [
          {
            "type": "text",
            "text": "When do we "
          },
          {
            "type": "chunk",
            "chunkId": "go-back",
            "text": "go back"
          },
          {
            "type": "text",
            "text": "? — We "
          },
          {
            "type": "chunk",
            "chunkId": "go-back",
            "text": "go back"
          },
          {
            "type": "text",
            "text": " at six."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Should we go straight home? — No, let's go straight to the market first.",
        "es": "¿Vamos directo a casa? — No, vamos primero directo al mercado.",
        "pattern": "question",
        "question": "Should we go straight home?",
        "answer": "No, let's go straight to the market first.",
        "segments": [
          {
            "type": "text",
            "text": "Should we "
          },
          {
            "type": "chunk",
            "chunkId": "go-straight",
            "text": "go straight"
          },
          {
            "type": "text",
            "text": " home? — No, let's "
          },
          {
            "type": "chunk",
            "chunkId": "go-straight",
            "text": "go straight"
          },
          {
            "type": "text",
            "text": " to the market first."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Do you go up the hill on Sundays? — Yes, we go up in the morning.",
        "es": "¿Subes la colina los domingos? — Sí, subimos en la mañana.",
        "pattern": "question",
        "question": "Do you go up the hill on Sundays?",
        "answer": "Yes, we go up in the morning.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "go-up",
            "text": "go up"
          },
          {
            "type": "text",
            "text": " the hill on Sundays? — Yes, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-up",
            "text": "go up"
          },
          {
            "type": "text",
            "text": " in the morning."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Do you go down to the beach in summer? — Yes, we go down every weekend.",
        "es": "¿Bajas a la playa en verano? — Sí, bajamos cada fin de semana.",
        "pattern": "question",
        "question": "Do you go down to the beach in summer?",
        "answer": "Yes, we go down every weekend.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "go-down",
            "text": "go down"
          },
          {
            "type": "text",
            "text": " to the beach in summer? — Yes, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-down",
            "text": "go down"
          },
          {
            "type": "text",
            "text": " every weekend."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Are you ready to go on? — Yes, let's go on.",
        "es": "¿Listo para seguir? — Sí, sigamos.",
        "pattern": "question",
        "question": "Are you ready to go on?",
        "answer": "Yes, let's go on.",
        "segments": [
          {
            "type": "text",
            "text": "Are you ready to "
          },
          {
            "type": "chunk",
            "chunkId": "go-on",
            "text": "go on"
          },
          {
            "type": "text",
            "text": "? — Yes, let's "
          },
          {
            "type": "chunk",
            "chunkId": "go-on",
            "text": "go on"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "Do we go in through this door? — Yes, we go in here.",
        "es": "¿Entramos por esta puerta? — Sí, entramos por aquí.",
        "pattern": "question",
        "question": "Do we go in through this door?",
        "answer": "Yes, we go in here.",
        "segments": [
          {
            "type": "text",
            "text": "Do we "
          },
          {
            "type": "chunk",
            "chunkId": "go-in",
            "text": "go in"
          },
          {
            "type": "text",
            "text": " through this door? — Yes, we "
          },
          {
            "type": "chunk",
            "chunkId": "go-in",
            "text": "go in"
          },
          {
            "type": "text",
            "text": " here."
          }
        ]
      }
    ]
  }
];

export const DO_CHUNKS = [
  {
    "id": "do-the-dishes",
    "phrase": "do the dishes",
    "meaning": "lavar los platos",
    "note": "El ritual de después de comer.",
    "example": "Do you do the dishes after dinner? — Yes, I do the dishes after dinner."
  },
  {
    "id": "do-the-laundry",
    "phrase": "do the laundry",
    "meaning": "lavar la ropa",
    "note": "La ropa de la semana, en una sola tanda.",
    "example": "I do the laundry in the afternoon sun."
  },
  {
    "id": "do-homework",
    "phrase": "do homework",
    "meaning": "hacer la tarea",
    "note": "Estudiantes y también adultos en clase.",
    "example": "Do you do homework every evening? — Yes, I do homework at night."
  },
  {
    "id": "do-the-shopping",
    "phrase": "do the shopping",
    "meaning": "hacer las compras",
    "note": "Comprar lo necesario en el mercado.",
    "example": "Shall we do the shopping on Saturday? — Yes, let's do the shopping together."
  },
  {
    "id": "do-the-cooking",
    "phrase": "do the cooking",
    "meaning": "cocinar",
    "note": "Hacer la comida del día.",
    "example": "Do you do the cooking or the cleaning? — I do the cooking on weekdays."
  },
  {
    "id": "do-the-cleaning",
    "phrase": "do the cleaning",
    "meaning": "limpiar la casa",
    "note": "El orden del sábado en la mañana.",
    "example": "I do the cleaning after lunch."
  },
  {
    "id": "do-exercise",
    "phrase": "do exercise",
    "meaning": "hacer ejercicio",
    "note": "Sin gimnasio: en el parque vale.",
    "example": "Do you do exercise in the morning? — Yes, I do exercise before work."
  },
  {
    "id": "do-nothing",
    "phrase": "do nothing",
    "meaning": "no hacer nada",
    "note": "Descansar sin culpa también cuenta.",
    "example": "Do you ever do nothing on Sundays? — Yes, I do nothing all day."
  },
  {
    "id": "do-something",
    "phrase": "do something",
    "meaning": "hacer algo",
    "note": "Algo bueno, algo especial, algo nuevo.",
    "example": "Leo does something right at last."
  },
  {
    "id": "do-everything",
    "phrase": "do everything",
    "meaning": "hacer todo",
    "note": "Todo lo de la lista, sin dejar nada.",
    "example": "He does everything alone today."
  },
  {
    "id": "do-your-best",
    "phrase": "do your best",
    "meaning": "hacer tu mejor esfuerzo",
    "note": "Sin prometer perfección: solo tu mejor intento.",
    "example": "Do you do your best at work? — Yes, I do my best every day."
  },
  {
    "id": "do-well",
    "phrase": "do well",
    "meaning": "ir bien / hacerlo bien",
    "note": "En la clase, en el trabajo, en la vida.",
    "example": "Marta says, \"You do well, Leo.\""
  },
  {
    "id": "do-without",
    "phrase": "do without",
    "meaning": "pasar sin algo",
    "note": "Vivir sin eso, una semana o una vida.",
    "example": "Can we do without sugar this week? — Yes, we can do without sugar."
  },
  {
    "id": "do-over",
    "phrase": "do over",
    "meaning": "hacer de nuevo",
    "note": "Repetir sin miedo al error.",
    "example": "Do we do it over tomorrow? — Yes, let's do it over."
  },
  {
    "id": "do-me-a-favor",
    "phrase": "do me a favor",
    "meaning": "hacerme un favor",
    "note": "Pedir y recibir ayuda con una sonrisa.",
    "example": "Can you do me a favor today? — Yes, I can do you a favor now."
  },
  {
    "id": "do-the-math",
    "phrase": "do the math",
    "meaning": "hacer los cálculos",
    "note": "Números despacio, con calculadora o a mano.",
    "example": "Do you do the math fast? — No, I do the math slowly."
  },
  {
    "id": "do-it",
    "phrase": "do it",
    "meaning": "hacerlo",
    "note": "La frase corta para terminar cualquier cosa.",
    "example": "Leo does it again tomorrow."
  },
  {
    "id": "do-business",
    "phrase": "do business",
    "meaning": "hacer negocios",
    "note": "Trato serio, en la oficina o en el mercado.",
    "example": "Do you do business with Don Luis? — Yes, I do business at his market."
  }
];

export const DO_STORIES = [
  {
    "id": "do-story-1",
    "title": "At Home",
    "subtitle": "Los oficios de la casa · DO en casa",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "do-the-dishes",
        "phrase": "do the dishes",
        "meaning": "lavar los platos",
        "note": "El ritual de después de comer.",
        "example": "Every morning, I do the dishes after breakfast."
      },
      {
        "id": "do-the-cooking",
        "phrase": "do the cooking",
        "meaning": "cocinar",
        "note": "Hacer la comida del día.",
        "example": "Marta does the cooking at noon."
      },
      {
        "id": "do-homework",
        "phrase": "do homework",
        "meaning": "hacer la tarea",
        "note": "Estudiantes y también adultos en clase.",
        "example": "Leo does homework after his class."
      },
      {
        "id": "do-the-laundry",
        "phrase": "do the laundry",
        "meaning": "lavar la ropa",
        "note": "La ropa de la semana, en una sola tanda.",
        "example": "On Friday, I do the laundry with Marta."
      },
      {
        "id": "do-the-cleaning",
        "phrase": "do the cleaning",
        "meaning": "limpiar la casa",
        "note": "El orden del sábado en la mañana.",
        "example": "We do the cleaning on Saturday morning."
      },
      {
        "id": "do-exercise",
        "phrase": "do exercise",
        "meaning": "hacer ejercicio",
        "note": "Sin gimnasio: en el parque vale.",
        "example": "I do exercise before work every day."
      },
      {
        "id": "do-nothing",
        "phrase": "do nothing",
        "meaning": "no hacer nada",
        "note": "Descansar sin culpa también cuenta.",
        "example": "On Sunday, I do nothing all afternoon."
      },
      {
        "id": "do-something",
        "phrase": "do something",
        "meaning": "hacer algo",
        "note": "Algo bueno, algo especial, algo nuevo.",
        "example": "Marta always does something for Don Luis."
      },
      {
        "id": "do-everything",
        "phrase": "do everything",
        "meaning": "hacer todo",
        "note": "Todo lo de la lista, sin dejar nada.",
        "example": "Don Luis does everything for his market."
      },
      {
        "id": "do-your-best",
        "phrase": "do your best",
        "meaning": "hacer tu mejor esfuerzo",
        "note": "Sin prometer perfección: solo tu mejor intento.",
        "example": "I do my best at work every day."
      },
      {
        "id": "do-well",
        "phrase": "do well",
        "meaning": "ir bien / hacerlo bien",
        "note": "En la clase, en el trabajo, en la vida.",
        "example": "Leo does well in his new class."
      },
      {
        "id": "do-it",
        "phrase": "do it",
        "meaning": "hacerlo",
        "note": "La frase corta para terminar cualquier cosa.",
        "example": "We do it together, slowly and happy."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Every morning, I do the dishes after breakfast.",
        "es": "Cada mañana lavo los platos después del desayuno.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Every morning, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-dishes",
            "text": "do the dishes"
          },
          {
            "type": "text",
            "text": " after breakfast."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Marta does the cooking at noon.",
        "es": "Marta cocina al mediodía.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-cooking",
            "text": "does the cooking"
          },
          {
            "type": "text",
            "text": " at noon."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Leo does homework after his class.",
        "es": "Leo hace la tarea después de su clase.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "do-homework",
            "text": "does homework"
          },
          {
            "type": "text",
            "text": " after his class."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "On Friday, I do the laundry with Marta.",
        "es": "El viernes lavo la ropa con Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "On Friday, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-laundry",
            "text": "do the laundry"
          },
          {
            "type": "text",
            "text": " with Marta."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "We do the cleaning on Saturday morning.",
        "es": "Limpiamos la casa el sábado en la mañana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-cleaning",
            "text": "do the cleaning"
          },
          {
            "type": "text",
            "text": " on Saturday morning."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "I do exercise before work every day.",
        "es": "Hago ejercicio antes del trabajo todos los días.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "do-exercise",
            "text": "do exercise"
          },
          {
            "type": "text",
            "text": " before work every day."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "On Sunday, I do nothing all afternoon.",
        "es": "El domingo no hago nada toda la tarde.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "On Sunday, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-nothing",
            "text": "do nothing"
          },
          {
            "type": "text",
            "text": " all afternoon."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Marta always does something for Don Luis.",
        "es": "Marta siempre hace algo para Don Luis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta always "
          },
          {
            "type": "chunk",
            "chunkId": "do-something",
            "text": "does something"
          },
          {
            "type": "text",
            "text": " for Don Luis."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Don Luis does everything for his market.",
        "es": "Don Luis hace todo por su mercado.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis "
          },
          {
            "type": "chunk",
            "chunkId": "do-everything",
            "text": "does everything"
          },
          {
            "type": "text",
            "text": " for his market."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "I do my best at work every day.",
        "es": "Hago mi mejor esfuerzo en el trabajo todos los días.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "do-your-best",
            "text": "do my best"
          },
          {
            "type": "text",
            "text": " at work every day."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Leo does well in his new class.",
        "es": "A Leo le va bien en su clase nueva.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "do-well",
            "text": "does well"
          },
          {
            "type": "text",
            "text": " in his new class."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "We do it together, slowly and happy.",
        "es": "Lo hacemos juntos, despacio y felices.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "do-it",
            "text": "do it"
          },
          {
            "type": "text",
            "text": " together, slowly and happy."
          }
        ]
      }
    ]
  },
  {
    "id": "do-story-2",
    "title": "At the Office",
    "subtitle": "El trabajo y los numeros · DO en la oficina",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "do-business",
        "phrase": "do business",
        "meaning": "hacer negocios",
        "note": "Trato serio, en la oficina o en el mercado.",
        "example": "At the office, we do business with new clients."
      },
      {
        "id": "do-the-math",
        "phrase": "do the math",
        "meaning": "hacer los cálculos",
        "note": "Números despacio, con calculadora o a mano.",
        "example": "I do the math for the new project."
      },
      {
        "id": "do-your-best",
        "phrase": "do your best",
        "meaning": "hacer tu mejor esfuerzo",
        "note": "Sin prometer perfección: solo tu mejor intento.",
        "example": "The boss says, \"Do your best today.\""
      },
      {
        "id": "do-well",
        "phrase": "do well",
        "meaning": "ir bien / hacerlo bien",
        "note": "En la clase, en el trabajo, en la vida.",
        "example": "Marta does well with the numbers."
      },
      {
        "id": "do-over",
        "phrase": "do over",
        "meaning": "hacer de nuevo",
        "note": "Repetir sin miedo al error.",
        "example": "If there is a mistake, we do it over."
      },
      {
        "id": "do-everything",
        "phrase": "do everything",
        "meaning": "hacer todo",
        "note": "Todo lo de la lista, sin dejar nada.",
        "example": "I do everything on my list before noon."
      },
      {
        "id": "do-something",
        "phrase": "do something",
        "meaning": "hacer algo",
        "note": "Algo bueno, algo especial, algo nuevo.",
        "example": "Marta does something new every Friday."
      },
      {
        "id": "do-the-shopping",
        "phrase": "do the shopping",
        "meaning": "hacer las compras",
        "note": "Comprar lo necesario en el mercado.",
        "example": "We do the shopping for the office party."
      },
      {
        "id": "do-nothing",
        "phrase": "do nothing",
        "meaning": "no hacer nada",
        "note": "Descansar sin culpa también cuenta.",
        "example": "At lunch, I do nothing and drink coffee."
      },
      {
        "id": "do-it",
        "phrase": "do it",
        "meaning": "hacerlo",
        "note": "La frase corta para terminar cualquier cosa.",
        "example": "Leo does it fast and well."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "At the office, we do business with new clients.",
        "es": "En la oficina hacemos negocios con clientes nuevos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At the office, we "
          },
          {
            "type": "chunk",
            "chunkId": "do-business",
            "text": "do business"
          },
          {
            "type": "text",
            "text": " with new clients."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "I do the math for the new project.",
        "es": "Hago los cálculos del proyecto nuevo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-math",
            "text": "do the math"
          },
          {
            "type": "text",
            "text": " for the new project."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Leo does the math with a calculator.",
        "es": "Leo hace los cálculos con una calculadora.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-math",
            "text": "does the math"
          },
          {
            "type": "text",
            "text": " with a calculator."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "The boss says, \"Do your best today.\"",
        "es": "El jefe dice «haz tu mejor esfuerzo hoy».",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The boss says, \""
          },
          {
            "type": "chunk",
            "chunkId": "do-your-best",
            "text": "Do your best"
          },
          {
            "type": "text",
            "text": " today.\""
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Marta does well with the numbers.",
        "es": "A Marta le va bien con los números.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "do-well",
            "text": "does well"
          },
          {
            "type": "text",
            "text": " with the numbers."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "If there is a mistake, we do it over.",
        "es": "Si hay un error, lo hacemos de nuevo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "If there is a mistake, we "
          },
          {
            "type": "chunk",
            "chunkId": "do-over",
            "text": "do it over"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "I do everything on my list before noon.",
        "es": "Hago todo en mi lista antes del mediodía.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "do-everything",
            "text": "do everything"
          },
          {
            "type": "text",
            "text": " on my list before noon."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Marta does something new every Friday.",
        "es": "Marta hace algo nuevo cada viernes.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "do-something",
            "text": "does something"
          },
          {
            "type": "text",
            "text": " new every Friday."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "We do the shopping for the office party.",
        "es": "Compramos las cosas para la fiesta de la oficina.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-shopping",
            "text": "do the shopping"
          },
          {
            "type": "text",
            "text": " for the office party."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "At lunch, I do nothing and drink coffee.",
        "es": "Al almuerzo no hago nada y tomo café.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At lunch, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-nothing",
            "text": "do nothing"
          },
          {
            "type": "text",
            "text": " and drink coffee."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Leo does it fast and well.",
        "es": "Leo lo hace rápido y bien.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "do-it",
            "text": "does it"
          },
          {
            "type": "text",
            "text": " fast and well."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "We do our best until six.",
        "es": "Hacemos nuestro mejor esfuerzo hasta las seis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "do-your-best",
            "text": "do our best"
          },
          {
            "type": "text",
            "text": " until six."
          }
        ]
      }
    ]
  },
  {
    "id": "do-story-3",
    "title": "The Market Day",
    "subtitle": "El sabado de compras · DO en el mercado",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "do-the-shopping",
        "phrase": "do the shopping",
        "meaning": "hacer las compras",
        "note": "Comprar lo necesario en el mercado.",
        "example": "On Saturday, we do the shopping at the market."
      },
      {
        "id": "do-me-a-favor",
        "phrase": "do me a favor",
        "meaning": "hacerme un favor",
        "note": "Pedir y recibir ayuda con una sonrisa.",
        "example": "Don Luis does me a favor with free oranges."
      },
      {
        "id": "do-the-cooking",
        "phrase": "do the cooking",
        "meaning": "cocinar",
        "note": "Hacer la comida del día.",
        "example": "Marta does the cooking at home."
      },
      {
        "id": "do-the-cleaning",
        "phrase": "do the cleaning",
        "meaning": "limpiar la casa",
        "note": "El orden del sábado en la mañana.",
        "example": "I do the cleaning after lunch."
      },
      {
        "id": "do-the-dishes",
        "phrase": "do the dishes",
        "meaning": "lavar los platos",
        "note": "El ritual de después de comer.",
        "example": "Leo does the dishes without a word."
      },
      {
        "id": "do-without",
        "phrase": "do without",
        "meaning": "pasar sin algo",
        "note": "Vivir sin eso, una semana o una vida.",
        "example": "We can do without sugar this week."
      },
      {
        "id": "do-something",
        "phrase": "do something",
        "meaning": "hacer algo",
        "note": "Algo bueno, algo especial, algo nuevo.",
        "example": "Marta does something special for dinner."
      },
      {
        "id": "do-everything",
        "phrase": "do everything",
        "meaning": "hacer todo",
        "note": "Todo lo de la lista, sin dejar nada.",
        "example": "Don Luis does everything for his neighbors."
      },
      {
        "id": "do-nothing",
        "phrase": "do nothing",
        "meaning": "no hacer nada",
        "note": "Descansar sin culpa también cuenta.",
        "example": "On Sunday, I do nothing in the morning."
      },
      {
        "id": "do-the-laundry",
        "phrase": "do the laundry",
        "meaning": "lavar la ropa",
        "note": "La ropa de la semana, en una sola tanda.",
        "example": "I do the laundry in the afternoon sun."
      },
      {
        "id": "do-it",
        "phrase": "do it",
        "meaning": "hacerlo",
        "note": "La frase corta para terminar cualquier cosa.",
        "example": "Leo does it well and sings."
      },
      {
        "id": "do-well",
        "phrase": "do well",
        "meaning": "ir bien / hacerlo bien",
        "note": "En la clase, en el trabajo, en la vida.",
        "example": "We do well with a small happy house."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "On Saturday, we do the shopping at the market.",
        "es": "El sábado compramos en el mercado.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "On Saturday, we "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-shopping",
            "text": "do the shopping"
          },
          {
            "type": "text",
            "text": " at the market."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Don Luis does me a favor with free oranges.",
        "es": "Don Luis me hace un favor con naranjas gratis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis "
          },
          {
            "type": "chunk",
            "chunkId": "do-me-a-favor",
            "text": "does me a favor"
          },
          {
            "type": "text",
            "text": " with free oranges."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Marta does the cooking at home.",
        "es": "Marta cocina en casa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-cooking",
            "text": "does the cooking"
          },
          {
            "type": "text",
            "text": " at home."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "I do the cleaning after lunch.",
        "es": "Limpio la casa después del almuerzo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-cleaning",
            "text": "do the cleaning"
          },
          {
            "type": "text",
            "text": " after lunch."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Leo does the dishes without a word.",
        "es": "Leo lava los platos sin decir una palabra.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-dishes",
            "text": "does the dishes"
          },
          {
            "type": "text",
            "text": " without a word."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "We can do without sugar this week.",
        "es": "Podemos pasar sin azúcar esta semana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We can "
          },
          {
            "type": "chunk",
            "chunkId": "do-without",
            "text": "do without"
          },
          {
            "type": "text",
            "text": " sugar this week."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Marta does something special for dinner.",
        "es": "Marta hace algo especial para la cena.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "do-something",
            "text": "does something"
          },
          {
            "type": "text",
            "text": " special for dinner."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Don Luis does everything for his neighbors.",
        "es": "Don Luis hace todo por sus vecinos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis "
          },
          {
            "type": "chunk",
            "chunkId": "do-everything",
            "text": "does everything"
          },
          {
            "type": "text",
            "text": " for his neighbors."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "On Sunday, I do nothing in the morning.",
        "es": "El domingo en la mañana no hago nada.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "On Sunday, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-nothing",
            "text": "do nothing"
          },
          {
            "type": "text",
            "text": " in the morning."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "I do the laundry in the afternoon sun.",
        "es": "Lavo la ropa bajo el sol de la tarde.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-laundry",
            "text": "do the laundry"
          },
          {
            "type": "text",
            "text": " in the afternoon sun."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Leo does it well and sings.",
        "es": "Leo lo hace bien y canta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "do-it",
            "text": "does it"
          },
          {
            "type": "text",
            "text": " well and sings."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "We do well with a small happy house.",
        "es": "Nos va bien con una casa pequeña y feliz.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "do-well",
            "text": "do well"
          },
          {
            "type": "text",
            "text": " with a small happy house."
          }
        ]
      }
    ]
  },
  {
    "id": "do-story-4",
    "title": "Leo's Homework",
    "subtitle": "Leo estudia en las tardes · DO aprendiendo",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "do-homework",
        "phrase": "do homework",
        "meaning": "hacer la tarea",
        "note": "Estudiantes y también adultos en clase.",
        "example": "Leo does his homework every evening."
      },
      {
        "id": "do-the-math",
        "phrase": "do the math",
        "meaning": "hacer los cálculos",
        "note": "Números despacio, con calculadora o a mano.",
        "example": "He does the math with Marta."
      },
      {
        "id": "do-your-best",
        "phrase": "do your best",
        "meaning": "hacer tu mejor esfuerzo",
        "note": "Sin prometer perfección: solo tu mejor intento.",
        "example": "\"Do your best,\" Marta says."
      },
      {
        "id": "do-over",
        "phrase": "do over",
        "meaning": "hacer de nuevo",
        "note": "Repetir sin miedo al error.",
        "example": "Leo does it over again."
      },
      {
        "id": "do-me-a-favor",
        "phrase": "do me a favor",
        "meaning": "hacerme un favor",
        "note": "Pedir y recibir ayuda con una sonrisa.",
        "example": "Marta does me a favor with the difficult numbers."
      },
      {
        "id": "do-nothing",
        "phrase": "do nothing",
        "meaning": "no hacer nada",
        "note": "Descansar sin culpa también cuenta.",
        "example": "I do nothing but watch and smile."
      },
      {
        "id": "do-something",
        "phrase": "do something",
        "meaning": "hacer algo",
        "note": "Algo bueno, algo especial, algo nuevo.",
        "example": "Leo does something right at last."
      },
      {
        "id": "do-everything",
        "phrase": "do everything",
        "meaning": "hacer todo",
        "note": "Todo lo de la lista, sin dejar nada.",
        "example": "He does everything alone today."
      },
      {
        "id": "do-well",
        "phrase": "do well",
        "meaning": "ir bien / hacerlo bien",
        "note": "En la clase, en el trabajo, en la vida.",
        "example": "Marta says, \"You do well, Leo.\""
      },
      {
        "id": "do-exercise",
        "phrase": "do exercise",
        "meaning": "hacer ejercicio",
        "note": "Sin gimnasio: en el parque vale.",
        "example": "At night, we do exercise in the park."
      },
      {
        "id": "do-it",
        "phrase": "do it",
        "meaning": "hacerlo",
        "note": "La frase corta para terminar cualquier cosa.",
        "example": "Leo does it again tomorrow."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Leo does his homework every evening.",
        "es": "Leo hace su tarea todas las tardes.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "do-homework",
            "text": "does his homework"
          },
          {
            "type": "text",
            "text": " every evening."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "He does the math with Marta.",
        "es": "Hace los cálculos con Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "He "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-math",
            "text": "does the math"
          },
          {
            "type": "text",
            "text": " with Marta."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "\"Do your best,\" Marta says.",
        "es": "«Haz tu mejor esfuerzo», dice Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "\""
          },
          {
            "type": "chunk",
            "chunkId": "do-your-best",
            "text": "Do your best"
          },
          {
            "type": "text",
            "text": ",\" Marta says."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Leo does it over again.",
        "es": "Leo lo hace de nuevo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "do-over",
            "text": "does it over"
          },
          {
            "type": "text",
            "text": " again."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Marta does me a favor with the difficult numbers.",
        "es": "Marta me hace un favor con los números difíciles.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "do-me-a-favor",
            "text": "does me a favor"
          },
          {
            "type": "text",
            "text": " with the difficult numbers."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "I do nothing but watch and smile.",
        "es": "Yo no hago nada más que mirar y sonreír.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "do-nothing",
            "text": "do nothing"
          },
          {
            "type": "text",
            "text": " but watch and smile."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Leo does something right at last.",
        "es": "Leo al fin hace algo bien.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "do-something",
            "text": "does something"
          },
          {
            "type": "text",
            "text": " right at last."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "He does everything alone today.",
        "es": "Hoy hace todo solo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "He "
          },
          {
            "type": "chunk",
            "chunkId": "do-everything",
            "text": "does everything"
          },
          {
            "type": "text",
            "text": " alone today."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Marta says, \"You do well, Leo.\"",
        "es": "Marta dice «te va bien, Leo».",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta says, \"You "
          },
          {
            "type": "chunk",
            "chunkId": "do-well",
            "text": "do well"
          },
          {
            "type": "text",
            "text": ", Leo.\""
          }
        ]
      },
      {
        "id": "l10",
        "plain": "At night, we do exercise in the park.",
        "es": "De noche hacemos ejercicio en el parque.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At night, we "
          },
          {
            "type": "chunk",
            "chunkId": "do-exercise",
            "text": "do exercise"
          },
          {
            "type": "text",
            "text": " in the park."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Leo does it again tomorrow.",
        "es": "Leo lo hace otra vez mañana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "do-it",
            "text": "does it"
          },
          {
            "type": "text",
            "text": " again tomorrow."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "We all do our best, every day.",
        "es": "Todos hacemos nuestro mejor esfuerzo, todos los días.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We all "
          },
          {
            "type": "chunk",
            "chunkId": "do-your-best",
            "text": "do our best"
          },
          {
            "type": "text",
            "text": ", every day."
          }
        ]
      }
    ]
  },
  {
    "id": "do-story-5",
    "title": "Do It Today",
    "subtitle": "Preguntas y respuestas cotidianas · 12 chunks de DO",
    "duration": "02:20",
    "pattern": "story",
    "chunks": [
      {
        "id": "do-the-dishes",
        "phrase": "do the dishes",
        "meaning": "lavar los platos",
        "note": "El ritual de después de comer.",
        "example": "Do you do the dishes after dinner? — Yes, I do the dishes after dinner."
      },
      {
        "id": "do-homework",
        "phrase": "do homework",
        "meaning": "hacer la tarea",
        "note": "Estudiantes y también adultos en clase.",
        "example": "Do you do homework every evening? — Yes, I do homework at night."
      },
      {
        "id": "do-the-shopping",
        "phrase": "do the shopping",
        "meaning": "hacer las compras",
        "note": "Comprar lo necesario en el mercado.",
        "example": "Shall we do the shopping on Saturday? — Yes, let's do the shopping together."
      },
      {
        "id": "do-the-cooking",
        "phrase": "do the cooking",
        "meaning": "cocinar",
        "note": "Hacer la comida del día.",
        "example": "Do you do the cooking or the cleaning? — I do the cooking on weekdays."
      },
      {
        "id": "do-exercise",
        "phrase": "do exercise",
        "meaning": "hacer ejercicio",
        "note": "Sin gimnasio: en el parque vale.",
        "example": "Do you do exercise in the morning? — Yes, I do exercise before work."
      },
      {
        "id": "do-nothing",
        "phrase": "do nothing",
        "meaning": "no hacer nada",
        "note": "Descansar sin culpa también cuenta.",
        "example": "Do you ever do nothing on Sundays? — Yes, I do nothing all day."
      },
      {
        "id": "do-me-a-favor",
        "phrase": "do me a favor",
        "meaning": "hacerme un favor",
        "note": "Pedir y recibir ayuda con una sonrisa.",
        "example": "Can you do me a favor today? — Yes, I can do you a favor now."
      },
      {
        "id": "do-your-best",
        "phrase": "do your best",
        "meaning": "hacer tu mejor esfuerzo",
        "note": "Sin prometer perfección: solo tu mejor intento.",
        "example": "Do you do your best at work? — Yes, I do my best every day."
      },
      {
        "id": "do-over",
        "phrase": "do over",
        "meaning": "hacer de nuevo",
        "note": "Repetir sin miedo al error.",
        "example": "Do we do it over tomorrow? — Yes, let's do it over."
      },
      {
        "id": "do-without",
        "phrase": "do without",
        "meaning": "pasar sin algo",
        "note": "Vivir sin eso, una semana o una vida.",
        "example": "Can we do without sugar this week? — Yes, we can do without sugar."
      },
      {
        "id": "do-the-math",
        "phrase": "do the math",
        "meaning": "hacer los cálculos",
        "note": "Números despacio, con calculadora o a mano.",
        "example": "Do you do the math fast? — No, I do the math slowly."
      },
      {
        "id": "do-business",
        "phrase": "do business",
        "meaning": "hacer negocios",
        "note": "Trato serio, en la oficina o en el mercado.",
        "example": "Do you do business with Don Luis? — Yes, I do business at his market."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Do you do the dishes after dinner? — Yes, I do the dishes after dinner.",
        "es": "¿Lavas los platos después de cenar? — Sí, lavo los platos después de cenar.",
        "pattern": "question",
        "question": "Do you do the dishes after dinner?",
        "answer": "Yes, I do the dishes after dinner.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-dishes",
            "text": "do the dishes"
          },
          {
            "type": "text",
            "text": " after dinner? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-dishes",
            "text": "do the dishes"
          },
          {
            "type": "text",
            "text": " after dinner."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Do you do homework every evening? — Yes, I do homework at night.",
        "es": "¿Haces la tarea todas las tardes? — Sí, hago la tarea de noche.",
        "pattern": "question",
        "question": "Do you do homework every evening?",
        "answer": "Yes, I do homework at night.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "do-homework",
            "text": "do homework"
          },
          {
            "type": "text",
            "text": " every evening? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-homework",
            "text": "do homework"
          },
          {
            "type": "text",
            "text": " at night."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Shall we do the shopping on Saturday? — Yes, let's do the shopping together.",
        "es": "¿Compramos el sábado? — Sí, compremos juntos.",
        "pattern": "question",
        "question": "Shall we do the shopping on Saturday?",
        "answer": "Yes, let's do the shopping together.",
        "segments": [
          {
            "type": "text",
            "text": "Shall we "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-shopping",
            "text": "do the shopping"
          },
          {
            "type": "text",
            "text": " on Saturday? — Yes, let's "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-shopping",
            "text": "do the shopping"
          },
          {
            "type": "text",
            "text": " together."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Do you do the cooking or the cleaning? — I do the cooking on weekdays.",
        "es": "¿Cocinas o limpias? — Cocino entre semana.",
        "pattern": "question",
        "question": "Do you do the cooking or the cleaning?",
        "answer": "I do the cooking on weekdays.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-cooking",
            "text": "do the cooking"
          },
          {
            "type": "text",
            "text": " or the cleaning? — I "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-cooking",
            "text": "do the cooking"
          },
          {
            "type": "text",
            "text": " on weekdays."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Do you do exercise in the morning? — Yes, I do exercise before work.",
        "es": "¿Haces ejercicio en la mañana? — Sí, hago ejercicio antes del trabajo.",
        "pattern": "question",
        "question": "Do you do exercise in the morning?",
        "answer": "Yes, I do exercise before work.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "do-exercise",
            "text": "do exercise"
          },
          {
            "type": "text",
            "text": " in the morning? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-exercise",
            "text": "do exercise"
          },
          {
            "type": "text",
            "text": " before work."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Do you ever do nothing on Sundays? — Yes, I do nothing all day.",
        "es": "¿Alguna vez no haces nada los domingos? — Sí, no hago nada todo el día.",
        "pattern": "question",
        "question": "Do you ever do nothing on Sundays?",
        "answer": "Yes, I do nothing all day.",
        "segments": [
          {
            "type": "text",
            "text": "Do you ever "
          },
          {
            "type": "chunk",
            "chunkId": "do-nothing",
            "text": "do nothing"
          },
          {
            "type": "text",
            "text": " on Sundays? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-nothing",
            "text": "do nothing"
          },
          {
            "type": "text",
            "text": " all day."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Can you do me a favor today? — Yes, I can do you a favor now.",
        "es": "¿Puedes hacerme un favor hoy? — Sí, te hago un favor ahora.",
        "pattern": "question",
        "question": "Can you do me a favor today?",
        "answer": "Yes, I can do you a favor now.",
        "segments": [
          {
            "type": "text",
            "text": "Can you "
          },
          {
            "type": "chunk",
            "chunkId": "do-me-a-favor",
            "text": "do me a favor"
          },
          {
            "type": "text",
            "text": " today? — Yes, I can "
          },
          {
            "type": "chunk",
            "chunkId": "do-me-a-favor",
            "text": "do you a favor"
          },
          {
            "type": "text",
            "text": " now."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Do you do your best at work? — Yes, I do my best every day.",
        "es": "¿Haces tu mejor esfuerzo en el trabajo? — Sí, hago mi mejor esfuerzo todos los días.",
        "pattern": "question",
        "question": "Do you do your best at work?",
        "answer": "Yes, I do my best every day.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "do-your-best",
            "text": "do your best"
          },
          {
            "type": "text",
            "text": " at work? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-your-best",
            "text": "do my best"
          },
          {
            "type": "text",
            "text": " every day."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Do we do it over tomorrow? — Yes, let's do it over.",
        "es": "¿Lo hacemos de nuevo mañana? — Sí, hagámoslo de nuevo.",
        "pattern": "question",
        "question": "Do we do it over tomorrow?",
        "answer": "Yes, let's do it over.",
        "segments": [
          {
            "type": "text",
            "text": "Do we "
          },
          {
            "type": "chunk",
            "chunkId": "do-over",
            "text": "do it over"
          },
          {
            "type": "text",
            "text": " tomorrow? — Yes, let's "
          },
          {
            "type": "chunk",
            "chunkId": "do-over",
            "text": "do it over"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Can we do without sugar this week? — Yes, we can do without sugar.",
        "es": "¿Podemos pasar sin azúcar esta semana? — Sí, podemos pasar sin azúcar.",
        "pattern": "question",
        "question": "Can we do without sugar this week?",
        "answer": "Yes, we can do without sugar.",
        "segments": [
          {
            "type": "text",
            "text": "Can we "
          },
          {
            "type": "chunk",
            "chunkId": "do-without",
            "text": "do without"
          },
          {
            "type": "text",
            "text": " sugar this week? — Yes, we can "
          },
          {
            "type": "chunk",
            "chunkId": "do-without",
            "text": "do without"
          },
          {
            "type": "text",
            "text": " sugar."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Do you do the math fast? — No, I do the math slowly.",
        "es": "¿Haces los cálculos rápido? — No, los hago despacio.",
        "pattern": "question",
        "question": "Do you do the math fast?",
        "answer": "No, I do the math slowly.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-math",
            "text": "do the math"
          },
          {
            "type": "text",
            "text": " fast? — No, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-the-math",
            "text": "do the math"
          },
          {
            "type": "text",
            "text": " slowly."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "Do you do business with Don Luis? — Yes, I do business at his market.",
        "es": "¿Haces negocios con Don Luis? — Sí, hago negocios en su mercado.",
        "pattern": "question",
        "question": "Do you do business with Don Luis?",
        "answer": "Yes, I do business at his market.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "do-business",
            "text": "do business"
          },
          {
            "type": "text",
            "text": " with Don Luis? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "do-business",
            "text": "do business"
          },
          {
            "type": "text",
            "text": " at his market."
          }
        ]
      }
    ]
  }
];

export const PUT_CHUNKS = [
  {
    "id": "put-on",
    "phrase": "put on",
    "meaning": "ponerse (ropa) / poner (música, luz)",
    "note": "La chaqueta en invierno y la música en la fiesta: el mismo chunk.",
    "example": "Do you put on your jacket in winter? — Yes, I put on my jacket every day."
  },
  {
    "id": "put-off",
    "phrase": "put off",
    "meaning": "aplazar / posponer",
    "note": "Dejar para mañana lo de hoy.",
    "example": "Can we put the meeting off? — Yes, let's put it off until Monday."
  },
  {
    "id": "put-away",
    "phrase": "put away",
    "meaning": "guardar en su sitio",
    "note": "Cada cosa en su lugar, cada noche.",
    "example": "Do we put away the dishes after dinner? — Yes, we put away the dishes together."
  },
  {
    "id": "put-down",
    "phrase": "put down",
    "meaning": "dejar / bajar",
    "note": "Dejar la taza, el teléfono o el nombre en la lista.",
    "example": "Do you put your phone down at meals? — Yes, I put my phone down at lunch."
  },
  {
    "id": "put-up",
    "phrase": "put up",
    "meaning": "montar / levantar",
    "note": "Montar un estante, una tienda o una foto.",
    "example": "Today we put up a small shelf for Leo."
  },
  {
    "id": "put-out",
    "phrase": "put out",
    "meaning": "apagar (luz) / poner (comida)",
    "note": "Apagar la luz y poner el pan: dos caras.",
    "example": "Shall we put out the lights? — Yes, let's put out the lights now."
  },
  {
    "id": "put-in",
    "phrase": "put in",
    "meaning": "meter / introducir",
    "note": "El teléfono en el bolso, las horas en el trabajo.",
    "example": "Marta puts in her hours at the office."
  },
  {
    "id": "put-together",
    "phrase": "put together",
    "meaning": "armar / unir piezas",
    "note": "Un estante, un plan o un informe.",
    "example": "We put together Leo's small bed."
  },
  {
    "id": "put-back",
    "phrase": "put back",
    "meaning": "devolver a su sitio",
    "note": "Las sillas y las cosas vuelven a su lugar.",
    "example": "Do we put the chairs back? — Yes, we put the chairs back now."
  },
  {
    "id": "put-up-with",
    "phrase": "put up with",
    "meaning": "aguantar / soportar",
    "note": "El ruido de la calle, con paciencia.",
    "example": "The street noise is hard, but we put up with it."
  },
  {
    "id": "put-aside",
    "phrase": "put aside",
    "meaning": "apartar",
    "note": "Apartar algo para después o para alguien.",
    "example": "Did you put your books aside? — Yes, I put my books aside yesterday."
  },
  {
    "id": "put-through",
    "phrase": "put through",
    "meaning": "pasar (una llamada)",
    "note": "La secretaria pasa tu llamada.",
    "example": "Leo puts through the call to Marta."
  },
  {
    "id": "put-in-order",
    "phrase": "put in order",
    "meaning": "poner en orden",
    "note": "Papeles, planes y fotos ordenaditos.",
    "example": "Do you put your photos in order? — Yes, I put my photos in order every Sunday."
  },
  {
    "id": "put-on-hold",
    "phrase": "put on hold",
    "meaning": "poner en pausa / dejar en espera",
    "note": "El proyecto espera, sin cancelarse.",
    "example": "We put our trip on hold for a week."
  },
  {
    "id": "put-your-hand-up",
    "phrase": "put your hand up",
    "meaning": "levantar la mano",
    "note": "En clase y en la reunión: quiero hablar.",
    "example": "Do you put your hand up in class? — Yes, I put my hand up very often."
  },
  {
    "id": "put-in-touch",
    "phrase": "put in touch",
    "meaning": "poner en contacto",
    "note": "Presentar a dos personas que deben conocerse.",
    "example": "Can you put me in touch with Don Luis? — Yes, I'll put you in touch with him."
  },
  {
    "id": "put-in-charge",
    "phrase": "put in charge",
    "meaning": "poner a cargo",
    "note": "Confiar una tarea a una persona.",
    "example": "Will Marta put Leo in charge? — Yes, she'll put Leo in charge."
  },
  {
    "id": "put-down-roots",
    "phrase": "put down roots",
    "meaning": "echar raíces",
    "note": "Quedarse a vivir y a querer un lugar.",
    "example": "Do you put down roots here? — Yes, I put down roots in this street."
  }
];

export const PUT_STORIES = [
  {
    "id": "put-story-1",
    "title": "Getting Ready",
    "subtitle": "La mañana en casa · PUT poniéndome listo",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "put-on",
        "phrase": "put on",
        "meaning": "ponerse (ropa) / poner (música, luz)",
        "note": "La chaqueta en invierno y la música en la fiesta: el mismo chunk.",
        "example": "I put on my jacket every morning."
      },
      {
        "id": "put-away",
        "phrase": "put away",
        "meaning": "guardar en su sitio",
        "note": "Cada cosa en su lugar, cada noche.",
        "example": "We put away the clean dishes together."
      },
      {
        "id": "put-down",
        "phrase": "put down",
        "meaning": "dejar / bajar",
        "note": "Dejar la taza, el teléfono o el nombre en la lista.",
        "example": "I put down my cup and open the window."
      },
      {
        "id": "put-in",
        "phrase": "put in",
        "meaning": "meter / introducir",
        "note": "El teléfono en el bolso, las horas en el trabajo.",
        "example": "I put my phone in my bag."
      },
      {
        "id": "put-out",
        "phrase": "put out",
        "meaning": "apagar (luz) / poner (comida)",
        "note": "Apagar la luz y poner el pan: dos caras.",
        "example": "We put out the lights at night."
      },
      {
        "id": "put-in-order",
        "phrase": "put in order",
        "meaning": "poner en orden",
        "note": "Papeles, planes y fotos ordenaditos.",
        "example": "Marta puts her plans in order."
      },
      {
        "id": "put-aside",
        "phrase": "put aside",
        "meaning": "apartar",
        "note": "Apartar algo para después o para alguien.",
        "example": "I put the box aside for Don Luis."
      },
      {
        "id": "put-together",
        "phrase": "put together",
        "meaning": "armar / unir piezas",
        "note": "Un estante, un plan o un informe.",
        "example": "Leo puts together a small shelf."
      },
      {
        "id": "put-back",
        "phrase": "put back",
        "meaning": "devolver a su sitio",
        "note": "Las sillas y las cosas vuelven a su lugar.",
        "example": "We put the chairs back in their place."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "I put on my jacket every morning.",
        "es": "Me pongo la chaqueta cada mañana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-on",
            "text": "put on"
          },
          {
            "type": "text",
            "text": " my jacket every morning."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "I put on my shoes by the door.",
        "es": "Me pongo los zapatos junto a la puerta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-on",
            "text": "put on"
          },
          {
            "type": "text",
            "text": " my shoes by the door."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We put away the clean dishes together.",
        "es": "Guardamos juntos los platos limpios.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-away",
            "text": "put away"
          },
          {
            "type": "text",
            "text": " the clean dishes together."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "I put down my cup and open the window.",
        "es": "Dejo mi taza y abro la ventana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-down",
            "text": "put down"
          },
          {
            "type": "text",
            "text": " my cup and open the window."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "I put my phone in my bag.",
        "es": "Guardo el teléfono en mi bolso.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-in",
            "text": "put my phone in"
          },
          {
            "type": "text",
            "text": " my bag."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "We put out the lights at night.",
        "es": "Apagamos las luces de noche.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-out",
            "text": "put out"
          },
          {
            "type": "text",
            "text": " the lights at night."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Marta puts her plans in order.",
        "es": "Marta ordena sus planes.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-order",
            "text": "puts her plans in order"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "I put the box aside for Don Luis.",
        "es": "Aparto la caja para Don Luis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-aside",
            "text": "put the box aside"
          },
          {
            "type": "text",
            "text": " for Don Luis."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Leo puts together a small shelf.",
        "es": "Leo arma un estante pequeño.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "put-together",
            "text": "puts together"
          },
          {
            "type": "text",
            "text": " a small shelf."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "We put the chairs back in their place.",
        "es": "Devolvemos las sillas a su sitio.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-back",
            "text": "put the chairs back"
          },
          {
            "type": "text",
            "text": " in their place."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Marta puts out bread for breakfast.",
        "es": "Marta pone pan para el desayuno.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "put-out",
            "text": "puts out"
          },
          {
            "type": "text",
            "text": " bread for breakfast."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "I put on my coat and go to work.",
        "es": "Me pongo el abrigo y voy al trabajo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-on",
            "text": "put on"
          },
          {
            "type": "text",
            "text": " my coat and go to work."
          }
        ]
      }
    ]
  },
  {
    "id": "put-story-2",
    "title": "At the Office",
    "subtitle": "La oficina y las llamadas · PUT trabajando",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "put-together",
        "phrase": "put together",
        "meaning": "armar / unir piezas",
        "note": "Un estante, un plan o un informe.",
        "example": "At the office, we put together a new plan."
      },
      {
        "id": "put-in-order",
        "phrase": "put in order",
        "meaning": "poner en orden",
        "note": "Papeles, planes y fotos ordenaditos.",
        "example": "Marta puts the papers in order."
      },
      {
        "id": "put-in-charge",
        "phrase": "put in charge",
        "meaning": "poner a cargo",
        "note": "Confiar una tarea a una persona.",
        "example": "The boss puts Leo in charge of the list."
      },
      {
        "id": "put-in-touch",
        "phrase": "put in touch",
        "meaning": "poner en contacto",
        "note": "Presentar a dos personas que deben conocerse.",
        "example": "I put Don Luis in touch with the boss."
      },
      {
        "id": "put-through",
        "phrase": "put through",
        "meaning": "pasar (una llamada)",
        "note": "La secretaria pasa tu llamada.",
        "example": "The secretary puts through my call to Marta."
      },
      {
        "id": "put-off",
        "phrase": "put off",
        "meaning": "aplazar / posponer",
        "note": "Dejar para mañana lo de hoy.",
        "example": "We put the meeting off until Monday."
      },
      {
        "id": "put-away",
        "phrase": "put away",
        "meaning": "guardar en su sitio",
        "note": "Cada cosa en su lugar, cada noche.",
        "example": "I put the files away in the drawer."
      },
      {
        "id": "put-your-hand-up",
        "phrase": "put your hand up",
        "meaning": "levantar la mano",
        "note": "En clase y en la reunión: quiero hablar.",
        "example": "Leo puts his hand up in the meeting."
      },
      {
        "id": "put-on-hold",
        "phrase": "put on hold",
        "meaning": "poner en pausa / dejar en espera",
        "note": "El proyecto espera, sin cancelarse.",
        "example": "The boss puts our project on hold for a week."
      },
      {
        "id": "put-down",
        "phrase": "put down",
        "meaning": "dejar / bajar",
        "note": "Dejar la taza, el teléfono o el nombre en la lista.",
        "example": "I put my phone down and listen."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "At the office, we put together a new plan.",
        "es": "En la oficina armamos un plan nuevo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At the office, we "
          },
          {
            "type": "chunk",
            "chunkId": "put-together",
            "text": "put together"
          },
          {
            "type": "text",
            "text": " a new plan."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Marta puts the papers in order.",
        "es": "Marta ordena los papeles.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-order",
            "text": "puts the papers in order"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "The boss puts Leo in charge of the list.",
        "es": "El jefe pone a Leo a cargo de la lista.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The boss "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-charge",
            "text": "puts Leo in charge"
          },
          {
            "type": "text",
            "text": " of the list."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "I put Don Luis in touch with the boss.",
        "es": "Pongo a Don Luis en contacto con el jefe.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-touch",
            "text": "put Don Luis in touch"
          },
          {
            "type": "text",
            "text": " with the boss."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "The secretary puts through my call to Marta.",
        "es": "La secretaria pasa mi llamada a Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The secretary "
          },
          {
            "type": "chunk",
            "chunkId": "put-through",
            "text": "puts through"
          },
          {
            "type": "text",
            "text": " my call to Marta."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "We put the meeting off until Monday.",
        "es": "Aplazamos la reunión hasta el lunes.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-off",
            "text": "put the meeting off"
          },
          {
            "type": "text",
            "text": " until Monday."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "I put the files away in the drawer.",
        "es": "Guardo los archivos en el cajón.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-away",
            "text": "put the files away"
          },
          {
            "type": "text",
            "text": " in the drawer."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Leo puts his hand up in the meeting.",
        "es": "Leo levanta la mano en la reunión.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "put-your-hand-up",
            "text": "puts his hand up"
          },
          {
            "type": "text",
            "text": " in the meeting."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "The boss puts our project on hold for a week.",
        "es": "El jefe deja nuestro proyecto en pausa por una semana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The boss "
          },
          {
            "type": "chunk",
            "chunkId": "put-on-hold",
            "text": "puts our project on hold"
          },
          {
            "type": "text",
            "text": " for a week."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Marta puts together the final report.",
        "es": "Marta arma el informe final.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "put-together",
            "text": "puts together"
          },
          {
            "type": "text",
            "text": " the final report."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "I put my phone down and listen.",
        "es": "Dejo el teléfono y escucho.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-down",
            "text": "put my phone down"
          },
          {
            "type": "text",
            "text": " and listen."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "We put everything in order before lunch.",
        "es": "Ordenamos todo antes del almuerzo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-order",
            "text": "put everything in order"
          },
          {
            "type": "text",
            "text": " before lunch."
          }
        ]
      }
    ]
  },
  {
    "id": "put-story-3",
    "title": "Moving Day",
    "subtitle": "La mudanza de Leo · PUT armando su casa",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "put-up",
        "phrase": "put up",
        "meaning": "montar / levantar",
        "note": "Montar un estante, una tienda o una foto.",
        "example": "Today we put up a small shelf for Leo."
      },
      {
        "id": "put-down-roots",
        "phrase": "put down roots",
        "meaning": "echar raíces",
        "note": "Quedarse a vivir y a querer un lugar.",
        "example": "Leo puts down roots in his new street."
      },
      {
        "id": "put-in",
        "phrase": "put in",
        "meaning": "meter / introducir",
        "note": "El teléfono en el bolso, las horas en el trabajo.",
        "example": "We put the boxes in the corner."
      },
      {
        "id": "put-away",
        "phrase": "put away",
        "meaning": "guardar en su sitio",
        "note": "Cada cosa en su lugar, cada noche.",
        "example": "Marta puts away Leo's books."
      },
      {
        "id": "put-back",
        "phrase": "put back",
        "meaning": "devolver a su sitio",
        "note": "Las sillas y las cosas vuelven a su lugar.",
        "example": "I put back the chairs in their place."
      },
      {
        "id": "put-on",
        "phrase": "put on",
        "meaning": "ponerse (ropa) / poner (música, luz)",
        "note": "La chaqueta en invierno y la música en la fiesta: el mismo chunk.",
        "example": "We put on music and work happily."
      },
      {
        "id": "put-aside",
        "phrase": "put aside",
        "meaning": "apartar",
        "note": "Apartar algo para después o para alguien.",
        "example": "Leo puts some old photos aside."
      },
      {
        "id": "put-in-order",
        "phrase": "put in order",
        "meaning": "poner en orden",
        "note": "Papeles, planes y fotos ordenaditos.",
        "example": "Marta puts her plants in order by the window."
      },
      {
        "id": "put-out",
        "phrase": "put out",
        "meaning": "apagar (luz) / poner (comida)",
        "note": "Apagar la luz y poner el pan: dos caras.",
        "example": "Don Luis puts out bread and cheese for us."
      },
      {
        "id": "put-down",
        "phrase": "put down",
        "meaning": "dejar / bajar",
        "note": "Dejar la taza, el teléfono o el nombre en la lista.",
        "example": "Leo puts down his new key with a smile."
      },
      {
        "id": "put-together",
        "phrase": "put together",
        "meaning": "armar / unir piezas",
        "note": "Un estante, un plan o un informe.",
        "example": "We put together Leo's small bed."
      },
      {
        "id": "put-your-hand-up",
        "phrase": "put your hand up",
        "meaning": "levantar la mano",
        "note": "En clase y en la reunión: quiero hablar.",
        "example": "Leo puts his hand up: \"Thank you, friends!\""
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Today we put up a small shelf for Leo.",
        "es": "Hoy montamos un estante pequeño para Leo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Today we "
          },
          {
            "type": "chunk",
            "chunkId": "put-up",
            "text": "put up"
          },
          {
            "type": "text",
            "text": " a small shelf for Leo."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Leo puts down roots in his new street.",
        "es": "Leo echa raíces en su calle nueva.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "put-down-roots",
            "text": "puts down roots"
          },
          {
            "type": "text",
            "text": " in his new street."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We put the boxes in the corner.",
        "es": "Ponemos las cajas en la esquina.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-in",
            "text": "put the boxes in"
          },
          {
            "type": "text",
            "text": " the corner."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Marta puts away Leo's books.",
        "es": "Marta guarda los libros de Leo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "put-away",
            "text": "puts away"
          },
          {
            "type": "text",
            "text": " Leo's books."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "I put back the chairs in their place.",
        "es": "Devuelvo las sillas a su sitio.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-back",
            "text": "put back"
          },
          {
            "type": "text",
            "text": " the chairs in their place."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "We put on music and work happily.",
        "es": "Ponemos música y trabajamos felices.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-on",
            "text": "put on"
          },
          {
            "type": "text",
            "text": " music and work happily."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Leo puts some old photos aside.",
        "es": "Leo aparta unas fotos viejas.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "put-aside",
            "text": "puts some old photos aside"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Marta puts her plants in order by the window.",
        "es": "Marta ordena sus plantas junto a la ventana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-order",
            "text": "puts her plants in order"
          },
          {
            "type": "text",
            "text": " by the window."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Don Luis puts out bread and cheese for us.",
        "es": "Don Luis pone pan y queso para nosotros.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis "
          },
          {
            "type": "chunk",
            "chunkId": "put-out",
            "text": "puts out"
          },
          {
            "type": "text",
            "text": " bread and cheese for us."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Leo puts down his new key with a smile.",
        "es": "Leo deja su llave nueva con una sonrisa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "put-down",
            "text": "puts down"
          },
          {
            "type": "text",
            "text": " his new key with a smile."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "We put together Leo's small bed.",
        "es": "Armamos la cama pequeña de Leo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-together",
            "text": "put together"
          },
          {
            "type": "text",
            "text": " Leo's small bed."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "Leo puts his hand up: \"Thank you, friends!\"",
        "es": "Leo levanta la mano: «¡Gracias, amigos!».",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "put-your-hand-up",
            "text": "puts his hand up"
          },
          {
            "type": "text",
            "text": ": \"Thank you, friends!\""
          }
        ]
      }
    ]
  },
  {
    "id": "put-story-4",
    "title": "A Busy Week",
    "subtitle": "Una semana llena · PUT sin parar",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "put-off",
        "phrase": "put off",
        "meaning": "aplazar / posponer",
        "note": "Dejar para mañana lo de hoy.",
        "example": "This week, we put off our trip to the coast."
      },
      {
        "id": "put-up-with",
        "phrase": "put up with",
        "meaning": "aguantar / soportar",
        "note": "El ruido de la calle, con paciencia.",
        "example": "The street noise is hard, but we put up with it."
      },
      {
        "id": "put-on-hold",
        "phrase": "put on hold",
        "meaning": "poner en pausa / dejar en espera",
        "note": "El proyecto espera, sin cancelarse.",
        "example": "We put our trip on hold for a week."
      },
      {
        "id": "put-in-charge",
        "phrase": "put in charge",
        "meaning": "poner a cargo",
        "note": "Confiar una tarea a una persona.",
        "example": "Marta puts Leo in charge of the market list."
      },
      {
        "id": "put-in-touch",
        "phrase": "put in touch",
        "meaning": "poner en contacto",
        "note": "Presentar a dos personas que deben conocerse.",
        "example": "I put Don Luis in touch with Leo."
      },
      {
        "id": "put-through",
        "phrase": "put through",
        "meaning": "pasar (una llamada)",
        "note": "La secretaria pasa tu llamada.",
        "example": "Leo puts through the call to Marta."
      },
      {
        "id": "put-away",
        "phrase": "put away",
        "meaning": "guardar en su sitio",
        "note": "Cada cosa en su lugar, cada noche.",
        "example": "We put away the market boxes together."
      },
      {
        "id": "put-down",
        "phrase": "put down",
        "meaning": "dejar / bajar",
        "note": "Dejar la taza, el teléfono o el nombre en la lista.",
        "example": "I put my name down for the evening class."
      },
      {
        "id": "put-in",
        "phrase": "put in",
        "meaning": "meter / introducir",
        "note": "El teléfono en el bolso, las horas en el trabajo.",
        "example": "Marta puts in her hours at the office."
      },
      {
        "id": "put-on",
        "phrase": "put on",
        "meaning": "ponerse (ropa) / poner (música, luz)",
        "note": "La chaqueta en invierno y la música en la fiesta: el mismo chunk.",
        "example": "Leo puts on his best shirt for the fair."
      },
      {
        "id": "put-back",
        "phrase": "put back",
        "meaning": "devolver a su sitio",
        "note": "Las sillas y las cosas vuelven a su lugar.",
        "example": "We put everything back in its place."
      },
      {
        "id": "put-down-roots",
        "phrase": "put down roots",
        "meaning": "echar raíces",
        "note": "Quedarse a vivir y a querer un lugar.",
        "example": "At last, we put down roots in this happy street."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "This week, we put off our trip to the coast.",
        "es": "Esta semana aplazamos nuestro viaje a la costa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "This week, we "
          },
          {
            "type": "chunk",
            "chunkId": "put-off",
            "text": "put off"
          },
          {
            "type": "text",
            "text": " our trip to the coast."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "The street noise is hard, but we put up with it.",
        "es": "El ruido de la calle es fuerte, pero lo aguantamos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The street noise is hard, but we "
          },
          {
            "type": "chunk",
            "chunkId": "put-up-with",
            "text": "put up with"
          },
          {
            "type": "text",
            "text": " it."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We put our trip on hold for a week.",
        "es": "Dejamos nuestro viaje en pausa por una semana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-on-hold",
            "text": "put our trip on hold"
          },
          {
            "type": "text",
            "text": " for a week."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Marta puts Leo in charge of the market list.",
        "es": "Marta pone a Leo a cargo de la lista del mercado.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-charge",
            "text": "puts Leo in charge"
          },
          {
            "type": "text",
            "text": " of the market list."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "I put Don Luis in touch with Leo.",
        "es": "Pongo a Don Luis en contacto con Leo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-touch",
            "text": "put Don Luis in touch"
          },
          {
            "type": "text",
            "text": " with Leo."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Leo puts through the call to Marta.",
        "es": "Leo pasa la llamada a Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "put-through",
            "text": "puts through"
          },
          {
            "type": "text",
            "text": " the call to Marta."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "We put away the market boxes together.",
        "es": "Guardamos juntos las cajas del mercado.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-away",
            "text": "put away"
          },
          {
            "type": "text",
            "text": " the market boxes together."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "I put my name down for the evening class.",
        "es": "Me apunto en la clase de la tarde.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "put-down",
            "text": "put my name down"
          },
          {
            "type": "text",
            "text": " for the evening class."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Marta puts in her hours at the office.",
        "es": "Marta cumple sus horas en la oficina.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "put-in",
            "text": "puts in"
          },
          {
            "type": "text",
            "text": " her hours at the office."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Leo puts on his best shirt for the fair.",
        "es": "Leo se pone su mejor camisa para la feria.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "put-on",
            "text": "puts on"
          },
          {
            "type": "text",
            "text": " his best shirt for the fair."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "We put everything back in its place.",
        "es": "Devolvemos todo a su sitio.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "put-back",
            "text": "put everything back"
          },
          {
            "type": "text",
            "text": " in its place."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "At last, we put down roots in this happy street.",
        "es": "Al fin echamos raíces en esta calle feliz.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At last, we "
          },
          {
            "type": "chunk",
            "chunkId": "put-down-roots",
            "text": "put down roots"
          },
          {
            "type": "text",
            "text": " in this happy street."
          }
        ]
      }
    ]
  },
  {
    "id": "put-story-5",
    "title": "Put It There",
    "subtitle": "Preguntas y respuestas cotidianas · 12 chunks de PUT",
    "duration": "02:20",
    "pattern": "story",
    "chunks": [
      {
        "id": "put-on",
        "phrase": "put on",
        "meaning": "ponerse (ropa) / poner (música, luz)",
        "note": "La chaqueta en invierno y la música en la fiesta: el mismo chunk.",
        "example": "Do you put on your jacket in winter? — Yes, I put on my jacket every day."
      },
      {
        "id": "put-away",
        "phrase": "put away",
        "meaning": "guardar en su sitio",
        "note": "Cada cosa en su lugar, cada noche.",
        "example": "Do we put away the dishes after dinner? — Yes, we put away the dishes together."
      },
      {
        "id": "put-down",
        "phrase": "put down",
        "meaning": "dejar / bajar",
        "note": "Dejar la taza, el teléfono o el nombre en la lista.",
        "example": "Do you put your phone down at meals? — Yes, I put my phone down at lunch."
      },
      {
        "id": "put-out",
        "phrase": "put out",
        "meaning": "apagar (luz) / poner (comida)",
        "note": "Apagar la luz y poner el pan: dos caras.",
        "example": "Shall we put out the lights? — Yes, let's put out the lights now."
      },
      {
        "id": "put-in-order",
        "phrase": "put in order",
        "meaning": "poner en orden",
        "note": "Papeles, planes y fotos ordenaditos.",
        "example": "Do you put your photos in order? — Yes, I put my photos in order every Sunday."
      },
      {
        "id": "put-off",
        "phrase": "put off",
        "meaning": "aplazar / posponer",
        "note": "Dejar para mañana lo de hoy.",
        "example": "Can we put the meeting off? — Yes, let's put it off until Monday."
      },
      {
        "id": "put-your-hand-up",
        "phrase": "put your hand up",
        "meaning": "levantar la mano",
        "note": "En clase y en la reunión: quiero hablar.",
        "example": "Do you put your hand up in class? — Yes, I put my hand up very often."
      },
      {
        "id": "put-in-charge",
        "phrase": "put in charge",
        "meaning": "poner a cargo",
        "note": "Confiar una tarea a una persona.",
        "example": "Will Marta put Leo in charge? — Yes, she'll put Leo in charge."
      },
      {
        "id": "put-in-touch",
        "phrase": "put in touch",
        "meaning": "poner en contacto",
        "note": "Presentar a dos personas que deben conocerse.",
        "example": "Can you put me in touch with Don Luis? — Yes, I'll put you in touch with him."
      },
      {
        "id": "put-back",
        "phrase": "put back",
        "meaning": "devolver a su sitio",
        "note": "Las sillas y las cosas vuelven a su lugar.",
        "example": "Do we put the chairs back? — Yes, we put the chairs back now."
      },
      {
        "id": "put-aside",
        "phrase": "put aside",
        "meaning": "apartar",
        "note": "Apartar algo para después o para alguien.",
        "example": "Did you put your books aside? — Yes, I put my books aside yesterday."
      },
      {
        "id": "put-down-roots",
        "phrase": "put down roots",
        "meaning": "echar raíces",
        "note": "Quedarse a vivir y a querer un lugar.",
        "example": "Do you put down roots here? — Yes, I put down roots in this street."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Do you put on your jacket in winter? — Yes, I put on my jacket every day.",
        "es": "¿Te pones la chaqueta en invierno? — Sí, me la pongo todos los días.",
        "pattern": "question",
        "question": "Do you put on your jacket in winter?",
        "answer": "Yes, I put on my jacket every day.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "put-on",
            "text": "put on"
          },
          {
            "type": "text",
            "text": " your jacket in winter? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "put-on",
            "text": "put on"
          },
          {
            "type": "text",
            "text": " my jacket every day."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Do we put away the dishes after dinner? — Yes, we put away the dishes together.",
        "es": "¿Guardamos los platos después de cenar? — Sí, los guardamos juntos.",
        "pattern": "question",
        "question": "Do we put away the dishes after dinner?",
        "answer": "Yes, we put away the dishes together.",
        "segments": [
          {
            "type": "text",
            "text": "Do we "
          },
          {
            "type": "chunk",
            "chunkId": "put-away",
            "text": "put away"
          },
          {
            "type": "text",
            "text": " the dishes after dinner? — Yes, we "
          },
          {
            "type": "chunk",
            "chunkId": "put-away",
            "text": "put away"
          },
          {
            "type": "text",
            "text": " the dishes together."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Do you put your phone down at meals? — Yes, I put my phone down at lunch.",
        "es": "¿Dejas el teléfono en las comidas? — Sí, lo dejo en el almuerzo.",
        "pattern": "question",
        "question": "Do you put your phone down at meals?",
        "answer": "Yes, I put my phone down at lunch.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "put-down",
            "text": "put your phone down"
          },
          {
            "type": "text",
            "text": " at meals? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "put-down",
            "text": "put my phone down"
          },
          {
            "type": "text",
            "text": " at lunch."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Shall we put out the lights? — Yes, let's put out the lights now.",
        "es": "¿Apagamos las luces? — Sí, apaguémoslas ahora.",
        "pattern": "question",
        "question": "Shall we put out the lights?",
        "answer": "Yes, let's put out the lights now.",
        "segments": [
          {
            "type": "text",
            "text": "Shall we "
          },
          {
            "type": "chunk",
            "chunkId": "put-out",
            "text": "put out"
          },
          {
            "type": "text",
            "text": " the lights? — Yes, let's "
          },
          {
            "type": "chunk",
            "chunkId": "put-out",
            "text": "put out"
          },
          {
            "type": "text",
            "text": " the lights now."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Do you put your photos in order? — Yes, I put my photos in order every Sunday.",
        "es": "¿Ordenas tus fotos? — Sí, las ordeno cada domingo.",
        "pattern": "question",
        "question": "Do you put your photos in order?",
        "answer": "Yes, I put my photos in order every Sunday.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-order",
            "text": "put your photos in order"
          },
          {
            "type": "text",
            "text": "? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-order",
            "text": "put my photos in order"
          },
          {
            "type": "text",
            "text": " every Sunday."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Can we put the meeting off? — Yes, let's put it off until Monday.",
        "es": "¿Podemos aplazar la reunión? — Sí, aplazémosla hasta el lunes.",
        "pattern": "question",
        "question": "Can we put the meeting off?",
        "answer": "Yes, let's put it off until Monday.",
        "segments": [
          {
            "type": "text",
            "text": "Can we "
          },
          {
            "type": "chunk",
            "chunkId": "put-off",
            "text": "put the meeting off"
          },
          {
            "type": "text",
            "text": "? — Yes, let's "
          },
          {
            "type": "chunk",
            "chunkId": "put-off",
            "text": "put it off"
          },
          {
            "type": "text",
            "text": " until Monday."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Do you put your hand up in class? — Yes, I put my hand up very often.",
        "es": "¿Levantas la mano en clase? — Sí, levanto la mano muy seguido.",
        "pattern": "question",
        "question": "Do you put your hand up in class?",
        "answer": "Yes, I put my hand up very often.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "put-your-hand-up",
            "text": "put your hand up"
          },
          {
            "type": "text",
            "text": " in class? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "put-your-hand-up",
            "text": "put my hand up"
          },
          {
            "type": "text",
            "text": " very often."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Will Marta put Leo in charge? — Yes, she'll put Leo in charge.",
        "es": "¿Marta pondrá a Leo a cargo? — Sí, lo pondrá a cargo.",
        "pattern": "question",
        "question": "Will Marta put Leo in charge?",
        "answer": "Yes, she'll put Leo in charge.",
        "segments": [
          {
            "type": "text",
            "text": "Will Marta "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-charge",
            "text": "put Leo in charge"
          },
          {
            "type": "text",
            "text": "? — Yes, she'll "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-charge",
            "text": "put Leo in charge"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Can you put me in touch with Don Luis? — Yes, I'll put you in touch with him.",
        "es": "¿Puedes ponerme en contacto con Don Luis? — Sí, te pongo en contacto con él.",
        "pattern": "question",
        "question": "Can you put me in touch with Don Luis?",
        "answer": "Yes, I'll put you in touch with him.",
        "segments": [
          {
            "type": "text",
            "text": "Can you "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-touch",
            "text": "put me in touch"
          },
          {
            "type": "text",
            "text": " with Don Luis? — Yes, I'll "
          },
          {
            "type": "chunk",
            "chunkId": "put-in-touch",
            "text": "put you in touch"
          },
          {
            "type": "text",
            "text": " with him."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Do we put the chairs back? — Yes, we put the chairs back now.",
        "es": "¿Devolvemos las sillas? — Sí, devolvámoslas ahora.",
        "pattern": "question",
        "question": "Do we put the chairs back?",
        "answer": "Yes, we put the chairs back now.",
        "segments": [
          {
            "type": "text",
            "text": "Do we "
          },
          {
            "type": "chunk",
            "chunkId": "put-back",
            "text": "put the chairs back"
          },
          {
            "type": "text",
            "text": "? — Yes, we "
          },
          {
            "type": "chunk",
            "chunkId": "put-back",
            "text": "put the chairs back"
          },
          {
            "type": "text",
            "text": " now."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Did you put your books aside? — Yes, I put my books aside yesterday.",
        "es": "¿Apartaste tus libros? — Sí, los aparté ayer.",
        "pattern": "question",
        "question": "Did you put your books aside?",
        "answer": "Yes, I put my books aside yesterday.",
        "segments": [
          {
            "type": "text",
            "text": "Did you "
          },
          {
            "type": "chunk",
            "chunkId": "put-aside",
            "text": "put your books aside"
          },
          {
            "type": "text",
            "text": "? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "put-aside",
            "text": "put my books aside"
          },
          {
            "type": "text",
            "text": " yesterday."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "Do you put down roots here? — Yes, I put down roots in this street.",
        "es": "¿Echas raíces aquí? — Sí, echo raíces en esta calle.",
        "pattern": "question",
        "question": "Do you put down roots here?",
        "answer": "Yes, I put down roots in this street.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "put-down-roots",
            "text": "put down roots"
          },
          {
            "type": "text",
            "text": " here? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "put-down-roots",
            "text": "put down roots"
          },
          {
            "type": "text",
            "text": " in this street."
          }
        ]
      }
    ]
  }
];

export const HAVE_CHUNKS = [
  {
    "id": "have-breakfast",
    "phrase": "have breakfast",
    "meaning": "desayunar / tomar el desayuno",
    "note": "La primera comida, sin preposición.",
    "example": "Do you have breakfast every morning? — Yes, I have breakfast at seven."
  },
  {
    "id": "have-lunch",
    "phrase": "have lunch",
    "meaning": "almorzar",
    "note": "La comida del mediodía.",
    "example": "Do you have lunch at the office? — Yes, I have lunch with Marta."
  },
  {
    "id": "have-dinner",
    "phrase": "have dinner",
    "meaning": "cenar",
    "note": "La comida de la noche, en casa o fuera.",
    "example": "Shall we have dinner tonight? — Yes, let's have dinner at eight."
  },
  {
    "id": "have-coffee",
    "phrase": "have coffee",
    "meaning": "tomar café",
    "note": "Después de comer o con amigos.",
    "example": "Do you have coffee after lunch? — Yes, I have coffee every day."
  },
  {
    "id": "have-a-shower",
    "phrase": "have a shower",
    "meaning": "ducharse",
    "note": "La ducha de cada mañana.",
    "example": "Do you have a shower in the morning? — Yes, I have a shower before work."
  },
  {
    "id": "have-a-seat",
    "phrase": "have a seat",
    "meaning": "sentarse / tomar asiento",
    "note": "Invitación cortés: toma asiento.",
    "example": "Can I have a seat here? — Of course, have a seat by the window."
  },
  {
    "id": "have-a-look",
    "phrase": "have a look",
    "meaning": "echar un vistazo",
    "note": "Mirar algo rápido, sin compromiso.",
    "example": "I have coffee and have a look at his numbers."
  },
  {
    "id": "have-a-break",
    "phrase": "have a break",
    "meaning": "hacer una pausa / descansar",
    "note": "Un respiro corto en medio del día.",
    "example": "Marta has a break after lunch."
  },
  {
    "id": "have-a-meeting",
    "phrase": "have a meeting",
    "meaning": "tener una reunión",
    "note": "En la oficina, a las diez todos los días.",
    "example": "Do we have a meeting today? — Yes, we have a meeting at ten."
  },
  {
    "id": "have-a-party",
    "phrase": "have a party",
    "meaning": "tener una fiesta / hacer una fiesta",
    "note": "Celebrar con amigos, en la calle o en casa.",
    "example": "Are you going to have a party? — Yes, we'll have a party on Saturday."
  },
  {
    "id": "have-a-day-off",
    "phrase": "have a day-off",
    "meaning": "tener el día libre",
    "note": "Sin trabajo: domingo o fiesta.",
    "example": "Today I have a day off."
  },
  {
    "id": "have-fun",
    "phrase": "have fun",
    "meaning": "divertirse",
    "note": "Pasarla bien sin complicarse.",
    "example": "Leo has fun in the park."
  },
  {
    "id": "have-a-good-time",
    "phrase": "have a good time",
    "meaning": "pasar un buen rato",
    "note": "El rato feliz de cada semana.",
    "example": "Marta has a good time in the sun."
  },
  {
    "id": "have-time",
    "phrase": "have time",
    "meaning": "tener tiempo",
    "note": "Tiempo para caminar, leer o ayudar.",
    "example": "Do you have time tomorrow? — Yes, I have time in the afternoon."
  },
  {
    "id": "have-a-question",
    "phrase": "have a question",
    "meaning": "tener una pregunta",
    "note": "Levantar la mano y preguntar.",
    "example": "Do you have a question for me? — Yes, I have a question about today."
  },
  {
    "id": "have-a-problem",
    "phrase": "have a problem",
    "meaning": "tener un problema",
    "note": "Algo que resolver, con ayuda si hace falta.",
    "example": "Do you have a problem with the car? — No, I have no problem."
  },
  {
    "id": "have-to",
    "phrase": "have to",
    "meaning": "tener que",
    "note": "La obligación de todos los días.",
    "example": "Do we have to go now? — Yes, we have to go at six."
  },
  {
    "id": "have-a-chance",
    "phrase": "have a chance",
    "meaning": "tener una oportunidad",
    "note": "La oportunidad de hacerlo bien.",
    "example": "He has a chance to do it well."
  }
];

export const HAVE_STORIES = [
  {
    "id": "have-story-1",
    "title": "A Normal Day",
    "subtitle": "La rutina de todos los dias · HAVE cada dia",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "have-a-shower",
        "phrase": "have a shower",
        "meaning": "ducharse",
        "note": "La ducha de cada mañana.",
        "example": "Every morning, I have a shower and have breakfast early."
      },
      {
        "id": "have-breakfast",
        "phrase": "have breakfast",
        "meaning": "desayunar / tomar el desayuno",
        "note": "La primera comida, sin preposición.",
        "example": "Every morning, I have a shower and have breakfast early."
      },
      {
        "id": "have-lunch",
        "phrase": "have lunch",
        "meaning": "almorzar",
        "note": "La comida del mediodía.",
        "example": "Marta has lunch at the office with Leo."
      },
      {
        "id": "have-coffee",
        "phrase": "have coffee",
        "meaning": "tomar café",
        "note": "Después de comer o con amigos.",
        "example": "We have coffee after lunch together."
      },
      {
        "id": "have-a-meeting",
        "phrase": "have a meeting",
        "meaning": "tener una reunión",
        "note": "En la oficina, a las diez todos los días.",
        "example": "I have a meeting at ten every day."
      },
      {
        "id": "have-a-question",
        "phrase": "have a question",
        "meaning": "tener una pregunta",
        "note": "Levantar la mano y preguntar.",
        "example": "Leo has a question for the boss."
      },
      {
        "id": "have-a-problem",
        "phrase": "have a problem",
        "meaning": "tener un problema",
        "note": "Algo que resolver, con ayuda si hace falta.",
        "example": "Marta has a problem with the printer."
      },
      {
        "id": "have-a-break",
        "phrase": "have a break",
        "meaning": "hacer una pausa / descansar",
        "note": "Un respiro corto en medio del día.",
        "example": "We have a break at noon."
      },
      {
        "id": "have-time",
        "phrase": "have time",
        "meaning": "tener tiempo",
        "note": "Tiempo para caminar, leer o ayudar.",
        "example": "I have time for a walk after work."
      },
      {
        "id": "have-dinner",
        "phrase": "have dinner",
        "meaning": "cenar",
        "note": "La comida de la noche, en casa o fuera.",
        "example": "At night, we have dinner at home."
      },
      {
        "id": "have-a-chance",
        "phrase": "have a chance",
        "meaning": "tener una oportunidad",
        "note": "La oportunidad de hacerlo bien.",
        "example": "Leo has a chance with his new project."
      },
      {
        "id": "have-a-good-time",
        "phrase": "have a good time",
        "meaning": "pasar un buen rato",
        "note": "El rato feliz de cada semana.",
        "example": "We have a good time at the small market."
      },
      {
        "id": "have-to",
        "phrase": "have to",
        "meaning": "tener que",
        "note": "La obligación de todos los días.",
        "example": "I have to go home at six."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Every morning, I have a shower and have breakfast early.",
        "es": "Cada mañana me ducho y desayuno temprano.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Every morning, I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-shower",
            "text": "have a shower"
          },
          {
            "type": "text",
            "text": " and "
          },
          {
            "type": "chunk",
            "chunkId": "have-breakfast",
            "text": "have breakfast"
          },
          {
            "type": "text",
            "text": " early."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Marta has lunch at the office with Leo.",
        "es": "Marta almuerza en la oficina con Leo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "have-lunch",
            "text": "has lunch"
          },
          {
            "type": "text",
            "text": " at the office with Leo."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We have coffee after lunch together.",
        "es": "Tomamos café juntos después del almuerzo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-coffee",
            "text": "have coffee"
          },
          {
            "type": "text",
            "text": " after lunch together."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "I have a meeting at ten every day.",
        "es": "Tengo una reunión a las diez todos los días.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-meeting",
            "text": "have a meeting"
          },
          {
            "type": "text",
            "text": " at ten every day."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Leo has a question for the boss.",
        "es": "Leo tiene una pregunta para el jefe.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-question",
            "text": "has a question"
          },
          {
            "type": "text",
            "text": " for the boss."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Marta has a problem with the printer.",
        "es": "Marta tiene un problema con la impresora.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-problem",
            "text": "has a problem"
          },
          {
            "type": "text",
            "text": " with the printer."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "We have a break at noon.",
        "es": "Hacemos una pausa al mediodía.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-break",
            "text": "have a break"
          },
          {
            "type": "text",
            "text": " at noon."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "I have time for a walk after work.",
        "es": "Tengo tiempo para caminar después del trabajo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "have-time",
            "text": "have time"
          },
          {
            "type": "text",
            "text": " for a walk after work."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "At night, we have dinner at home.",
        "es": "De noche cenamos en casa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At night, we "
          },
          {
            "type": "chunk",
            "chunkId": "have-dinner",
            "text": "have dinner"
          },
          {
            "type": "text",
            "text": " at home."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Leo has a chance with his new project.",
        "es": "Leo tiene una oportunidad con su proyecto nuevo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-chance",
            "text": "has a chance"
          },
          {
            "type": "text",
            "text": " with his new project."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "We have a good time at the small market.",
        "es": "Pasamos un buen rato en el mercado pequeño.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-good-time",
            "text": "have a good time"
          },
          {
            "type": "text",
            "text": " at the small market."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "I have to go home at six.",
        "es": "Tengo que irme a casa a las seis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "have-to",
            "text": "have to"
          },
          {
            "type": "text",
            "text": " go home at six."
          }
        ]
      }
    ]
  },
  {
    "id": "have-story-2",
    "title": "The Weekend Party",
    "subtitle": "La fiesta de la calle · HAVE celebrando",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "have-a-party",
        "phrase": "have a party",
        "meaning": "tener una fiesta / hacer una fiesta",
        "note": "Celebrar con amigos, en la calle o en casa.",
        "example": "On Saturday, we have a party in the street."
      },
      {
        "id": "have-a-day-off",
        "phrase": "have a day-off",
        "meaning": "tener el día libre",
        "note": "Sin trabajo: domingo o fiesta.",
        "example": "Don Luis has a day off today."
      },
      {
        "id": "have-lunch",
        "phrase": "have lunch",
        "meaning": "almorzar",
        "note": "La comida del mediodía.",
        "example": "We have lunch together in the square."
      },
      {
        "id": "have-a-good-time",
        "phrase": "have a good time",
        "meaning": "pasar un buen rato",
        "note": "El rato feliz de cada semana.",
        "example": "Marta has a good time with the music."
      },
      {
        "id": "have-fun",
        "phrase": "have fun",
        "meaning": "divertirse",
        "note": "Pasarla bien sin complicarse.",
        "example": "Leo has fun with the children."
      },
      {
        "id": "have-coffee",
        "phrase": "have coffee",
        "meaning": "tomar café",
        "note": "Después de comer o con amigos.",
        "example": "I have coffee with Don Luis."
      },
      {
        "id": "have-a-look",
        "phrase": "have a look",
        "meaning": "echar un vistazo",
        "note": "Mirar algo rápido, sin compromiso.",
        "example": "We have a look at the old photos."
      },
      {
        "id": "have-a-seat",
        "phrase": "have a seat",
        "meaning": "sentarse / tomar asiento",
        "note": "Invitación cortés: toma asiento.",
        "example": "Marta has a seat by the band."
      },
      {
        "id": "have-a-break",
        "phrase": "have a break",
        "meaning": "hacer una pausa / descansar",
        "note": "Un respiro corto en medio del día.",
        "example": "Leo has a break after dancing."
      },
      {
        "id": "have-time",
        "phrase": "have time",
        "meaning": "tener tiempo",
        "note": "Tiempo para caminar, leer o ayudar.",
        "example": "We have time for dinner together."
      },
      {
        "id": "have-a-chance",
        "phrase": "have a chance",
        "meaning": "tener una oportunidad",
        "note": "La oportunidad de hacerlo bien.",
        "example": "I have a chance to sing one song."
      },
      {
        "id": "have-dinner",
        "phrase": "have dinner",
        "meaning": "cenar",
        "note": "La comida de la noche, en casa o fuera.",
        "example": "We have dinner at Don Luis's house."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "On Saturday, we have a party in the street.",
        "es": "El sábado tenemos una fiesta en la calle.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "On Saturday, we "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-party",
            "text": "have a party"
          },
          {
            "type": "text",
            "text": " in the street."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Don Luis has a day off today.",
        "es": "Don Luis tiene el día libre hoy.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-day-off",
            "text": "has a day off"
          },
          {
            "type": "text",
            "text": " today."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We have lunch together in the square.",
        "es": "Almorzamos juntos en la plaza.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-lunch",
            "text": "have lunch"
          },
          {
            "type": "text",
            "text": " together in the square."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Marta has a good time with the music.",
        "es": "Marta pasa un buen rato con la música.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-good-time",
            "text": "has a good time"
          },
          {
            "type": "text",
            "text": " with the music."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Leo has fun with the children.",
        "es": "Leo se divierte con los niños.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "have-fun",
            "text": "has fun"
          },
          {
            "type": "text",
            "text": " with the children."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "I have coffee with Don Luis.",
        "es": "Tomo café con Don Luis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "have-coffee",
            "text": "have coffee"
          },
          {
            "type": "text",
            "text": " with Don Luis."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "We have a look at the old photos.",
        "es": "Miramos las fotos viejas.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-look",
            "text": "have a look"
          },
          {
            "type": "text",
            "text": " at the old photos."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Marta has a seat by the band.",
        "es": "Marta se sienta junto a la banda.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-seat",
            "text": "has a seat"
          },
          {
            "type": "text",
            "text": " by the band."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Leo has a break after dancing.",
        "es": "Leo descansa un rato después de bailar.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-break",
            "text": "has a break"
          },
          {
            "type": "text",
            "text": " after dancing."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "We have time for dinner together.",
        "es": "Tenemos tiempo para cenar juntos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-time",
            "text": "have time"
          },
          {
            "type": "text",
            "text": " for dinner together."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "I have a chance to sing one song.",
        "es": "Tengo la oportunidad de cantar una canción.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-chance",
            "text": "have a chance"
          },
          {
            "type": "text",
            "text": " to sing one song."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "We have dinner at Don Luis's house.",
        "es": "Cenamos en casa de Don Luis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-dinner",
            "text": "have dinner"
          },
          {
            "type": "text",
            "text": " at Don Luis's house."
          }
        ]
      }
    ]
  },
  {
    "id": "have-story-3",
    "title": "At the Corner Café",
    "subtitle": "El cafe de la esquina · HAVE ayudando a Leo",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "have-a-problem",
        "phrase": "have a problem",
        "meaning": "tener un problema",
        "note": "Algo que resolver, con ayuda si hace falta.",
        "example": "This morning, Leo has a problem with homework."
      },
      {
        "id": "have-a-question",
        "phrase": "have a question",
        "meaning": "tener una pregunta",
        "note": "Levantar la mano y preguntar.",
        "example": "He has a question for Marta."
      },
      {
        "id": "have-breakfast",
        "phrase": "have breakfast",
        "meaning": "desayunar / tomar el desayuno",
        "note": "La primera comida, sin preposición.",
        "example": "We have breakfast at the corner café."
      },
      {
        "id": "have-coffee",
        "phrase": "have coffee",
        "meaning": "tomar café",
        "note": "Después de comer o con amigos.",
        "example": "I have coffee and have a look at his numbers."
      },
      {
        "id": "have-a-look",
        "phrase": "have a look",
        "meaning": "echar un vistazo",
        "note": "Mirar algo rápido, sin compromiso.",
        "example": "I have coffee and have a look at his numbers."
      },
      {
        "id": "have-a-seat",
        "phrase": "have a seat",
        "meaning": "sentarse / tomar asiento",
        "note": "Invitación cortés: toma asiento.",
        "example": "Marta has a seat with us."
      },
      {
        "id": "have-a-meeting",
        "phrase": "have a meeting",
        "meaning": "tener una reunión",
        "note": "En la oficina, a las diez todos los días.",
        "example": "Leo has a meeting with his teacher."
      },
      {
        "id": "have-to",
        "phrase": "have to",
        "meaning": "tener que",
        "note": "La obligación de todos los días.",
        "example": "He has to finish the work today."
      },
      {
        "id": "have-time",
        "phrase": "have time",
        "meaning": "tener tiempo",
        "note": "Tiempo para caminar, leer o ayudar.",
        "example": "Marta has time to help him."
      },
      {
        "id": "have-a-break",
        "phrase": "have a break",
        "meaning": "hacer una pausa / descansar",
        "note": "Un respiro corto en medio del día.",
        "example": "We have a break at eleven."
      },
      {
        "id": "have-lunch",
        "phrase": "have lunch",
        "meaning": "almorzar",
        "note": "La comida del mediodía.",
        "example": "Leo has lunch with his classmates."
      },
      {
        "id": "have-a-chance",
        "phrase": "have a chance",
        "meaning": "tener una oportunidad",
        "note": "La oportunidad de hacerlo bien.",
        "example": "He has a chance to do it well."
      },
      {
        "id": "have-a-good-time",
        "phrase": "have a good time",
        "meaning": "pasar un buen rato",
        "note": "El rato feliz de cada semana.",
        "example": "I have a good time with my friends."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "This morning, Leo has a problem with homework.",
        "es": "Esta mañana Leo tiene un problema con la tarea.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "This morning, Leo "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-problem",
            "text": "has a problem"
          },
          {
            "type": "text",
            "text": " with homework."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "He has a question for Marta.",
        "es": "Tiene una pregunta para Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "He "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-question",
            "text": "has a question"
          },
          {
            "type": "text",
            "text": " for Marta."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We have breakfast at the corner café.",
        "es": "Desayunamos en el café de la esquina.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-breakfast",
            "text": "have breakfast"
          },
          {
            "type": "text",
            "text": " at the corner café."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "I have coffee and have a look at his numbers.",
        "es": "Tomo café y miro sus números.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "have-coffee",
            "text": "have coffee"
          },
          {
            "type": "text",
            "text": " and "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-look",
            "text": "have a look"
          },
          {
            "type": "text",
            "text": " at his numbers."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Marta has a seat with us.",
        "es": "Marta se sienta con nosotros.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-seat",
            "text": "has a seat"
          },
          {
            "type": "text",
            "text": " with us."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Leo has a meeting with his teacher.",
        "es": "Leo tiene una reunión con su maestro.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-meeting",
            "text": "has a meeting"
          },
          {
            "type": "text",
            "text": " with his teacher."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "He has to finish the work today.",
        "es": "Tiene que terminar el trabajo hoy.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "He "
          },
          {
            "type": "chunk",
            "chunkId": "have-to",
            "text": "has to"
          },
          {
            "type": "text",
            "text": " finish the work today."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Marta has time to help him.",
        "es": "Marta tiene tiempo para ayudarlo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "have-time",
            "text": "has time"
          },
          {
            "type": "text",
            "text": " to help him."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "We have a break at eleven.",
        "es": "Hacemos una pausa a las once.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-break",
            "text": "have a break"
          },
          {
            "type": "text",
            "text": " at eleven."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Leo has lunch with his classmates.",
        "es": "Leo almuerza con sus compañeros.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "have-lunch",
            "text": "has lunch"
          },
          {
            "type": "text",
            "text": " with his classmates."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "He has a chance to do it well.",
        "es": "Tiene la oportunidad de hacerlo bien.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "He "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-chance",
            "text": "has a chance"
          },
          {
            "type": "text",
            "text": " to do it well."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "I have a good time with my friends.",
        "es": "Paso un buen rato con mis amigos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-good-time",
            "text": "have a good time"
          },
          {
            "type": "text",
            "text": " with my friends."
          }
        ]
      }
    ]
  },
  {
    "id": "have-story-4",
    "title": "A Day Off",
    "subtitle": "El domingo sin trabajo · HAVE descansando",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "have-a-day-off",
        "phrase": "have a day-off",
        "meaning": "tener el día libre",
        "note": "Sin trabajo: domingo o fiesta.",
        "example": "Today I have a day off."
      },
      {
        "id": "have-a-shower",
        "phrase": "have a shower",
        "meaning": "ducharse",
        "note": "La ducha de cada mañana.",
        "example": "I have a shower slowly this morning."
      },
      {
        "id": "have-breakfast",
        "phrase": "have breakfast",
        "meaning": "desayunar / tomar el desayuno",
        "note": "La primera comida, sin preposición.",
        "example": "We have breakfast on the balcony."
      },
      {
        "id": "have-a-good-time",
        "phrase": "have a good time",
        "meaning": "pasar un buen rato",
        "note": "El rato feliz de cada semana.",
        "example": "Marta has a good time in the sun."
      },
      {
        "id": "have-fun",
        "phrase": "have fun",
        "meaning": "divertirse",
        "note": "Pasarla bien sin complicarse.",
        "example": "Leo has fun in the park."
      },
      {
        "id": "have-lunch",
        "phrase": "have lunch",
        "meaning": "almorzar",
        "note": "La comida del mediodía.",
        "example": "We have lunch by the river."
      },
      {
        "id": "have-time",
        "phrase": "have time",
        "meaning": "tener tiempo",
        "note": "Tiempo para caminar, leer o ayudar.",
        "example": "I have time to read a book."
      },
      {
        "id": "have-a-break",
        "phrase": "have a break",
        "meaning": "hacer una pausa / descansar",
        "note": "Un respiro corto en medio del día.",
        "example": "Marta has a break after lunch."
      },
      {
        "id": "have-to",
        "phrase": "have to",
        "meaning": "tener que",
        "note": "La obligación de todos los días.",
        "example": "We have to go home at five."
      },
      {
        "id": "have-a-party",
        "phrase": "have a party",
        "meaning": "tener una fiesta / hacer una fiesta",
        "note": "Celebrar con amigos, en la calle o en casa.",
        "example": "Leo has a party with his cousins."
      },
      {
        "id": "have-dinner",
        "phrase": "have dinner",
        "meaning": "cenar",
        "note": "La comida de la noche, en casa o fuera.",
        "example": "We have dinner together at night."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Today I have a day off.",
        "es": "Hoy tengo el día libre.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Today I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-day-off",
            "text": "have a day off"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "I have a shower slowly this morning.",
        "es": "Me ducho despacio esta mañana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-shower",
            "text": "have a shower"
          },
          {
            "type": "text",
            "text": " slowly this morning."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We have breakfast on the balcony.",
        "es": "Desayunamos en el balcón.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-breakfast",
            "text": "have breakfast"
          },
          {
            "type": "text",
            "text": " on the balcony."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Marta has a good time in the sun.",
        "es": "Marta pasa un buen rato bajo el sol.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-good-time",
            "text": "has a good time"
          },
          {
            "type": "text",
            "text": " in the sun."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Leo has fun in the park.",
        "es": "Leo se divierte en el parque.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "have-fun",
            "text": "has fun"
          },
          {
            "type": "text",
            "text": " in the park."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "We have lunch by the river.",
        "es": "Almorzamos junto al río.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-lunch",
            "text": "have lunch"
          },
          {
            "type": "text",
            "text": " by the river."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "I have time to read a book.",
        "es": "Tengo tiempo para leer un libro.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "have-time",
            "text": "have time"
          },
          {
            "type": "text",
            "text": " to read a book."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Marta has a break after lunch.",
        "es": "Marta descansa un rato después del almuerzo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-break",
            "text": "has a break"
          },
          {
            "type": "text",
            "text": " after lunch."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "We have to go home at five.",
        "es": "Tenemos que irnos a casa a las cinco.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-to",
            "text": "have to"
          },
          {
            "type": "text",
            "text": " go home at five."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Leo has a party with his cousins.",
        "es": "Leo tiene una fiesta con sus primos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-party",
            "text": "has a party"
          },
          {
            "type": "text",
            "text": " with his cousins."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "We have dinner together at night.",
        "es": "Cenamos juntos de noche.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "have-dinner",
            "text": "have dinner"
          },
          {
            "type": "text",
            "text": " together at night."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "I have a good time every Sunday.",
        "es": "Paso un buen rato cada domingo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-good-time",
            "text": "have a good time"
          },
          {
            "type": "text",
            "text": " every Sunday."
          }
        ]
      }
    ]
  },
  {
    "id": "have-story-5",
    "title": "Have a Nice Day",
    "subtitle": "Preguntas y respuestas cotidianas · 12 chunks de HAVE",
    "duration": "02:20",
    "pattern": "story",
    "chunks": [
      {
        "id": "have-breakfast",
        "phrase": "have breakfast",
        "meaning": "desayunar / tomar el desayuno",
        "note": "La primera comida, sin preposición.",
        "example": "Do you have breakfast every morning? — Yes, I have breakfast at seven."
      },
      {
        "id": "have-lunch",
        "phrase": "have lunch",
        "meaning": "almorzar",
        "note": "La comida del mediodía.",
        "example": "Do you have lunch at the office? — Yes, I have lunch with Marta."
      },
      {
        "id": "have-dinner",
        "phrase": "have dinner",
        "meaning": "cenar",
        "note": "La comida de la noche, en casa o fuera.",
        "example": "Shall we have dinner tonight? — Yes, let's have dinner at eight."
      },
      {
        "id": "have-coffee",
        "phrase": "have coffee",
        "meaning": "tomar café",
        "note": "Después de comer o con amigos.",
        "example": "Do you have coffee after lunch? — Yes, I have coffee every day."
      },
      {
        "id": "have-a-shower",
        "phrase": "have a shower",
        "meaning": "ducharse",
        "note": "La ducha de cada mañana.",
        "example": "Do you have a shower in the morning? — Yes, I have a shower before work."
      },
      {
        "id": "have-a-seat",
        "phrase": "have a seat",
        "meaning": "sentarse / tomar asiento",
        "note": "Invitación cortés: toma asiento.",
        "example": "Can I have a seat here? — Of course, have a seat by the window."
      },
      {
        "id": "have-a-meeting",
        "phrase": "have a meeting",
        "meaning": "tener una reunión",
        "note": "En la oficina, a las diez todos los días.",
        "example": "Do we have a meeting today? — Yes, we have a meeting at ten."
      },
      {
        "id": "have-a-question",
        "phrase": "have a question",
        "meaning": "tener una pregunta",
        "note": "Levantar la mano y preguntar.",
        "example": "Do you have a question for me? — Yes, I have a question about today."
      },
      {
        "id": "have-a-problem",
        "phrase": "have a problem",
        "meaning": "tener un problema",
        "note": "Algo que resolver, con ayuda si hace falta.",
        "example": "Do you have a problem with the car? — No, I have no problem."
      },
      {
        "id": "have-time",
        "phrase": "have time",
        "meaning": "tener tiempo",
        "note": "Tiempo para caminar, leer o ayudar.",
        "example": "Do you have time tomorrow? — Yes, I have time in the afternoon."
      },
      {
        "id": "have-to",
        "phrase": "have to",
        "meaning": "tener que",
        "note": "La obligación de todos los días.",
        "example": "Do we have to go now? — Yes, we have to go at six."
      },
      {
        "id": "have-a-party",
        "phrase": "have a party",
        "meaning": "tener una fiesta / hacer una fiesta",
        "note": "Celebrar con amigos, en la calle o en casa.",
        "example": "Are you going to have a party? — Yes, we'll have a party on Saturday."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Do you have breakfast every morning? — Yes, I have breakfast at seven.",
        "es": "¿Desayunas todas las mañanas? — Sí, desayuno a las siete.",
        "pattern": "question",
        "question": "Do you have breakfast every morning?",
        "answer": "Yes, I have breakfast at seven.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "have-breakfast",
            "text": "have breakfast"
          },
          {
            "type": "text",
            "text": " every morning? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "have-breakfast",
            "text": "have breakfast"
          },
          {
            "type": "text",
            "text": " at seven."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Do you have lunch at the office? — Yes, I have lunch with Marta.",
        "es": "¿Almuerzas en la oficina? — Sí, almuerzo con Marta.",
        "pattern": "question",
        "question": "Do you have lunch at the office?",
        "answer": "Yes, I have lunch with Marta.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "have-lunch",
            "text": "have lunch"
          },
          {
            "type": "text",
            "text": " at the office? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "have-lunch",
            "text": "have lunch"
          },
          {
            "type": "text",
            "text": " with Marta."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Shall we have dinner tonight? — Yes, let's have dinner at eight.",
        "es": "¿Cenamos esta noche? — Sí, cenemos a las ocho.",
        "pattern": "question",
        "question": "Shall we have dinner tonight?",
        "answer": "Yes, let's have dinner at eight.",
        "segments": [
          {
            "type": "text",
            "text": "Shall we "
          },
          {
            "type": "chunk",
            "chunkId": "have-dinner",
            "text": "have dinner"
          },
          {
            "type": "text",
            "text": " tonight? — Yes, let's "
          },
          {
            "type": "chunk",
            "chunkId": "have-dinner",
            "text": "have dinner"
          },
          {
            "type": "text",
            "text": " at eight."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Do you have coffee after lunch? — Yes, I have coffee every day.",
        "es": "¿Tomas café después del almuerzo? — Sí, tomo café todos los días.",
        "pattern": "question",
        "question": "Do you have coffee after lunch?",
        "answer": "Yes, I have coffee every day.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "have-coffee",
            "text": "have coffee"
          },
          {
            "type": "text",
            "text": " after lunch? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "have-coffee",
            "text": "have coffee"
          },
          {
            "type": "text",
            "text": " every day."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Do you have a shower in the morning? — Yes, I have a shower before work.",
        "es": "¿Te duchas en la mañana? — Sí, me ducho antes del trabajo.",
        "pattern": "question",
        "question": "Do you have a shower in the morning?",
        "answer": "Yes, I have a shower before work.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-shower",
            "text": "have a shower"
          },
          {
            "type": "text",
            "text": " in the morning? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-shower",
            "text": "have a shower"
          },
          {
            "type": "text",
            "text": " before work."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Can I have a seat here? — Of course, have a seat by the window.",
        "es": "¿Puedo sentarme aquí? — Claro, siéntate junto a la ventana.",
        "pattern": "question",
        "question": "Can I have a seat here?",
        "answer": "Of course, have a seat by the window.",
        "segments": [
          {
            "type": "text",
            "text": "Can I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-seat",
            "text": "have a seat"
          },
          {
            "type": "text",
            "text": " here? — Of course, "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-seat",
            "text": "have a seat"
          },
          {
            "type": "text",
            "text": " by the window."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Do we have a meeting today? — Yes, we have a meeting at ten.",
        "es": "¿Tenemos reunión hoy? — Sí, tenemos reunión a las diez.",
        "pattern": "question",
        "question": "Do we have a meeting today?",
        "answer": "Yes, we have a meeting at ten.",
        "segments": [
          {
            "type": "text",
            "text": "Do we "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-meeting",
            "text": "have a meeting"
          },
          {
            "type": "text",
            "text": " today? — Yes, we "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-meeting",
            "text": "have a meeting"
          },
          {
            "type": "text",
            "text": " at ten."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Do you have a question for me? — Yes, I have a question about today.",
        "es": "¿Tienes una pregunta para mí? — Sí, tengo una pregunta sobre hoy.",
        "pattern": "question",
        "question": "Do you have a question for me?",
        "answer": "Yes, I have a question about today.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-question",
            "text": "have a question"
          },
          {
            "type": "text",
            "text": " for me? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-question",
            "text": "have a question"
          },
          {
            "type": "text",
            "text": " about today."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Do you have a problem with the car? — No, I have no problem.",
        "es": "¿Tienes un problema con el coche? — No, no tengo ningún problema.",
        "pattern": "question",
        "question": "Do you have a problem with the car?",
        "answer": "No, I have no problem.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-problem",
            "text": "have a problem"
          },
          {
            "type": "text",
            "text": " with the car? — No, I "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-problem",
            "text": "have no problem"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Do you have time tomorrow? — Yes, I have time in the afternoon.",
        "es": "¿Tienes tiempo mañana? — Sí, tengo tiempo en la tarde.",
        "pattern": "question",
        "question": "Do you have time tomorrow?",
        "answer": "Yes, I have time in the afternoon.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "have-time",
            "text": "have time"
          },
          {
            "type": "text",
            "text": " tomorrow? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "have-time",
            "text": "have time"
          },
          {
            "type": "text",
            "text": " in the afternoon."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Do we have to go now? — Yes, we have to go at six.",
        "es": "¿Tenemos que irnos ahora? — Sí, tenemos que irnos a las seis.",
        "pattern": "question",
        "question": "Do we have to go now?",
        "answer": "Yes, we have to go at six.",
        "segments": [
          {
            "type": "text",
            "text": "Do we "
          },
          {
            "type": "chunk",
            "chunkId": "have-to",
            "text": "have to"
          },
          {
            "type": "text",
            "text": " go now? — Yes, we "
          },
          {
            "type": "chunk",
            "chunkId": "have-to",
            "text": "have to"
          },
          {
            "type": "text",
            "text": " go at six."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "Are you going to have a party? — Yes, we'll have a party on Saturday.",
        "es": "¿Vas a hacer una fiesta? — Sí, tendremos una fiesta el sábado.",
        "pattern": "question",
        "question": "Are you going to have a party?",
        "answer": "Yes, we'll have a party on Saturday.",
        "segments": [
          {
            "type": "text",
            "text": "Are you going to "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-party",
            "text": "have a party"
          },
          {
            "type": "text",
            "text": "? — Yes, we'll "
          },
          {
            "type": "chunk",
            "chunkId": "have-a-party",
            "text": "have a party"
          },
          {
            "type": "text",
            "text": " on Saturday."
          }
        ]
      }
    ]
  }
];

export const COME_CHUNKS = [
  {
    "id": "come-home",
    "phrase": "come home",
    "meaning": "llegar/volver a casa",
    "note": "Sin preposición: come home, no come to home.",
    "example": "Do you come home at six? — Yes, I come home at six."
  },
  {
    "id": "come-to-work",
    "phrase": "come to work",
    "meaning": "llegar al trabajo / ir al trabajo",
    "note": "La llegada de cada mañana.",
    "example": "Do you come to work by bus? — Yes, I come to work by bus."
  },
  {
    "id": "come-in",
    "phrase": "come in",
    "meaning": "entrar",
    "note": "Pasar la puerta, con saludo.",
    "example": "Shall we come in? — Yes, come in, please."
  },
  {
    "id": "come-out",
    "phrase": "come out",
    "meaning": "salir (de un lugar)",
    "note": "Salir del café, de la casa, del cine.",
    "example": "She comes out of the café with juice."
  },
  {
    "id": "come-back",
    "phrase": "come back",
    "meaning": "volver / regresar",
    "note": "Regresar al lugar de antes.",
    "example": "When do we come back? — We come back at five."
  },
  {
    "id": "come-over",
    "phrase": "come over",
    "meaning": "venirse de visita / pasarse",
    "note": "La visita breve y alegre.",
    "example": "Should we come over tomorrow? — Yes, come over at noon."
  },
  {
    "id": "come-along",
    "phrase": "come along",
    "meaning": "venir a lo largo de / acompañar en el camino",
    "note": "Acompañar el camino de alguien.",
    "example": "Anna comes along to the park with us."
  },
  {
    "id": "come-through",
    "phrase": "come through",
    "meaning": "pasar por",
    "note": "Pasar por una puerta o una calle.",
    "example": "Marta comes through with a full bag."
  },
  {
    "id": "come-up",
    "phrase": "come up",
    "meaning": "subir / ocurrírsele a alguien",
    "note": "Subir escaleras y también idear (come up with).",
    "example": "She comes up the stairs with Leo."
  },
  {
    "id": "come-down",
    "phrase": "come down",
    "meaning": "bajar",
    "note": "Bajar con té, con papeles o con noticias.",
    "example": "Marta comes down to open the door."
  },
  {
    "id": "come-together",
    "phrase": "come together",
    "meaning": "reunirse / venir juntos",
    "note": "Juntarse en un mismo sitio.",
    "example": "Do we come together on Saturdays? — Yes, we come together every week."
  },
  {
    "id": "come-with",
    "phrase": "come with",
    "meaning": "venir con / acompañar",
    "note": "Acompañar a una persona.",
    "example": "Can I come with you? — Of course, come with Marta and me."
  },
  {
    "id": "come-here",
    "phrase": "come here",
    "meaning": "venir aquí",
    "note": "El aquí de cada día.",
    "example": "Do you come here every day? — Yes, I come here every morning."
  },
  {
    "id": "come-early",
    "phrase": "come early",
    "meaning": "llegar temprano",
    "note": "Antes que todos, con café.",
    "example": "Do you come early on Fridays? — Yes, I come early with Leo."
  },
  {
    "id": "come-late",
    "phrase": "come late",
    "meaning": "llegar tarde",
    "note": "Lo que tratamos de evitar.",
    "example": "Do you ever come late? — No, I never come late."
  },
  {
    "id": "come-on",
    "phrase": "come on",
    "meaning": "vamos / ánimo",
    "note": "El empujón amable para seguir.",
    "example": "Come on, are you ready? — Yes, let's go."
  },
  {
    "id": "come-first",
    "phrase": "come first",
    "meaning": "llegar primero",
    "note": "El primero de la reunión.",
    "example": "The boss comes first to the meeting."
  },
  {
    "id": "come-to-mind",
    "phrase": "come to mind",
    "meaning": "ocurrirse / venir a la mente",
    "note": "Una idea o un nombre que aparece solo.",
    "example": "What comes to mind? — A good idea comes to mind."
  }
];

export const COME_STORIES = [
  {
    "id": "come-story-1",
    "title": "Coming Home",
    "subtitle": "La tarde al volver · COME llegando",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "come-home",
        "phrase": "come home",
        "meaning": "llegar/volver a casa",
        "note": "Sin preposición: come home, no come to home.",
        "example": "Every evening, I come home at six."
      },
      {
        "id": "come-in",
        "phrase": "come in",
        "meaning": "entrar",
        "note": "Pasar la puerta, con saludo.",
        "example": "Marta comes in with Leo."
      },
      {
        "id": "come-together",
        "phrase": "come together",
        "meaning": "reunirse / venir juntos",
        "note": "Juntarse en un mismo sitio.",
        "example": "We come together to the door."
      },
      {
        "id": "come-with",
        "phrase": "come with",
        "meaning": "venir con / acompañar",
        "note": "Acompañar a una persona.",
        "example": "Leo comes with a big box."
      },
      {
        "id": "come-here",
        "phrase": "come here",
        "meaning": "venir aquí",
        "note": "El aquí de cada día.",
        "example": "I come here with Marta every day."
      },
      {
        "id": "come-through",
        "phrase": "come through",
        "meaning": "pasar por",
        "note": "Pasar por una puerta o una calle.",
        "example": "The bus comes through the old street."
      },
      {
        "id": "come-along",
        "phrase": "come along",
        "meaning": "venir a lo largo de / acompañar en el camino",
        "note": "Acompañar el camino de alguien.",
        "example": "We come along the river slowly."
      },
      {
        "id": "come-up",
        "phrase": "come up",
        "meaning": "subir / ocurrírsele a alguien",
        "note": "Subir escaleras y también idear (come up with).",
        "example": "I come up the stairs tired but happy."
      },
      {
        "id": "come-down",
        "phrase": "come down",
        "meaning": "bajar",
        "note": "Bajar con té, con papeles o con noticias.",
        "example": "Marta comes down with a warm tea."
      },
      {
        "id": "come-early",
        "phrase": "come early",
        "meaning": "llegar temprano",
        "note": "Antes que todos, con café.",
        "example": "Leo comes early on Fridays."
      },
      {
        "id": "come-late",
        "phrase": "come late",
        "meaning": "llegar tarde",
        "note": "Lo que tratamos de evitar.",
        "example": "I never come late to dinner."
      },
      {
        "id": "come-back",
        "phrase": "come back",
        "meaning": "volver / regresar",
        "note": "Regresar al lugar de antes.",
        "example": "We come back home together at night."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Every evening, I come home at six.",
        "es": "Cada tarde llego a casa a las seis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Every evening, I "
          },
          {
            "type": "chunk",
            "chunkId": "come-home",
            "text": "come home"
          },
          {
            "type": "text",
            "text": " at six."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Marta comes in with Leo.",
        "es": "Marta entra con Leo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "come-in",
            "text": "comes in"
          },
          {
            "type": "text",
            "text": " with Leo."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "We come together to the door.",
        "es": "Llegamos juntos a la puerta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "come-together",
            "text": "come together"
          },
          {
            "type": "text",
            "text": " to the door."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Leo comes with a big box.",
        "es": "Leo viene con una caja grande.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "come-with",
            "text": "comes with"
          },
          {
            "type": "text",
            "text": " a big box."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "I come here with Marta every day.",
        "es": "Vengo aquí con Marta todos los días.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "come-here",
            "text": "come here"
          },
          {
            "type": "text",
            "text": " with Marta every day."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "The bus comes through the old street.",
        "es": "El bus pasa por la calle vieja.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The bus "
          },
          {
            "type": "chunk",
            "chunkId": "come-through",
            "text": "comes through"
          },
          {
            "type": "text",
            "text": " the old street."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "We come along the river slowly.",
        "es": "Vamos despacio junto al río.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "come-along",
            "text": "come along"
          },
          {
            "type": "text",
            "text": " the river slowly."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "I come up the stairs tired but happy.",
        "es": "Subo las escaleras cansado pero feliz.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "come-up",
            "text": "come up"
          },
          {
            "type": "text",
            "text": " the stairs tired but happy."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Marta comes down with a warm tea.",
        "es": "Marta baja con un té caliente.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "come-down",
            "text": "comes down"
          },
          {
            "type": "text",
            "text": " with a warm tea."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Leo comes early on Fridays.",
        "es": "Leo llega temprano los viernes.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "come-early",
            "text": "comes early"
          },
          {
            "type": "text",
            "text": " on Fridays."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "I never come late to dinner.",
        "es": "Nunca llego tarde a cenar.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I never "
          },
          {
            "type": "chunk",
            "chunkId": "come-late",
            "text": "come late"
          },
          {
            "type": "text",
            "text": " to dinner."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "We come back home together at night.",
        "es": "Volvemos a casa juntos de noche.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "come-back",
            "text": "come back"
          },
          {
            "type": "text",
            "text": " home together at night."
          }
        ]
      }
    ]
  },
  {
    "id": "come-story-2",
    "title": "At the Office",
    "subtitle": "Las llegadas de la mañana · COME en la oficina",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "come-to-work",
        "phrase": "come to work",
        "meaning": "llegar al trabajo / ir al trabajo",
        "note": "La llegada de cada mañana.",
        "example": "Every morning, Leo comes to work before eight."
      },
      {
        "id": "come-in",
        "phrase": "come in",
        "meaning": "entrar",
        "note": "Pasar la puerta, con saludo.",
        "example": "Marta comes in with coffee for everyone."
      },
      {
        "id": "come-first",
        "phrase": "come first",
        "meaning": "llegar primero",
        "note": "El primero de la reunión.",
        "example": "The boss comes first to the meeting."
      },
      {
        "id": "come-here",
        "phrase": "come here",
        "meaning": "venir aquí",
        "note": "El aquí de cada día.",
        "example": "I come here at nine with Leo."
      },
      {
        "id": "come-over",
        "phrase": "come over",
        "meaning": "venirse de visita / pasarse",
        "note": "La visita breve y alegre.",
        "example": "Leo comes over to my desk with the list."
      },
      {
        "id": "come-through",
        "phrase": "come through",
        "meaning": "pasar por",
        "note": "Pasar por una puerta o una calle.",
        "example": "Marta comes through the glass door smiling."
      },
      {
        "id": "come-together",
        "phrase": "come together",
        "meaning": "reunirse / venir juntos",
        "note": "Juntarse en un mismo sitio.",
        "example": "We come together for the morning meeting."
      },
      {
        "id": "come-up",
        "phrase": "come up",
        "meaning": "subir / ocurrírsele a alguien",
        "note": "Subir escaleras y también idear (come up with).",
        "example": "Leo comes up with a new idea."
      },
      {
        "id": "come-on",
        "phrase": "come on",
        "meaning": "vamos / ánimo",
        "note": "El empujón amable para seguir.",
        "example": "\"Come on, Leo, you can do it,\" Marta says."
      },
      {
        "id": "come-to-mind",
        "phrase": "come to mind",
        "meaning": "ocurrirse / venir a la mente",
        "note": "Una idea o un nombre que aparece solo.",
        "example": "A good name comes to mind at last."
      },
      {
        "id": "come-late",
        "phrase": "come late",
        "meaning": "llegar tarde",
        "note": "Lo que tratamos de evitar.",
        "example": "I never come late to work."
      },
      {
        "id": "come-home",
        "phrase": "come home",
        "meaning": "llegar/volver a casa",
        "note": "Sin preposición: come home, no come to home.",
        "example": "At six, we all come home together."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Every morning, Leo comes to work before eight.",
        "es": "Cada mañana Leo llega al trabajo antes de las ocho.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Every morning, Leo "
          },
          {
            "type": "chunk",
            "chunkId": "come-to-work",
            "text": "comes to work"
          },
          {
            "type": "text",
            "text": " before eight."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Marta comes in with coffee for everyone.",
        "es": "Marta entra con café para todos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "come-in",
            "text": "comes in"
          },
          {
            "type": "text",
            "text": " with coffee for everyone."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "The boss comes first to the meeting.",
        "es": "El jefe llega primero a la reunión.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The boss "
          },
          {
            "type": "chunk",
            "chunkId": "come-first",
            "text": "comes first"
          },
          {
            "type": "text",
            "text": " to the meeting."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "I come here at nine with Leo.",
        "es": "Llego aquí a las nueve con Leo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "come-here",
            "text": "come here"
          },
          {
            "type": "text",
            "text": " at nine with Leo."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Leo comes over to my desk with the list.",
        "es": "Leo se acerca a mi escritorio con la lista.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "come-over",
            "text": "comes over"
          },
          {
            "type": "text",
            "text": " to my desk with the list."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Marta comes through the glass door smiling.",
        "es": "Marta pasa por la puerta de vidrio sonriendo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "come-through",
            "text": "comes through"
          },
          {
            "type": "text",
            "text": " the glass door smiling."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "We come together for the morning meeting.",
        "es": "Nos reunimos para la reunión de la mañana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "come-together",
            "text": "come together"
          },
          {
            "type": "text",
            "text": " for the morning meeting."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Leo comes up with a new idea.",
        "es": "A Leo se le ocurre una idea nueva.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "come-up",
            "text": "comes up"
          },
          {
            "type": "text",
            "text": " with a new idea."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "\"Come on, Leo, you can do it,\" Marta says.",
        "es": "«Vamos, Leo, tú puedes», dice Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "\""
          },
          {
            "type": "chunk",
            "chunkId": "come-on",
            "text": "Come on"
          },
          {
            "type": "text",
            "text": ", Leo, you can do it,\" Marta says."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "A good name comes to mind at last.",
        "es": "Al fin se nos ocurre un buen nombre.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "A good name "
          },
          {
            "type": "chunk",
            "chunkId": "come-to-mind",
            "text": "comes to mind"
          },
          {
            "type": "text",
            "text": " at last."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "I never come late to work.",
        "es": "Nunca llego tarde al trabajo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I never "
          },
          {
            "type": "chunk",
            "chunkId": "come-late",
            "text": "come late"
          },
          {
            "type": "text",
            "text": " to work."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "At six, we all come home together.",
        "es": "A las seis todos volvemos a casa juntos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At six, we all "
          },
          {
            "type": "chunk",
            "chunkId": "come-home",
            "text": "come home"
          },
          {
            "type": "text",
            "text": " together."
          }
        ]
      }
    ]
  },
  {
    "id": "come-story-3",
    "title": "Visit to Don Luis",
    "subtitle": "La visita al mercado · COME de visita",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "come-over",
        "phrase": "come over",
        "meaning": "venirse de visita / pasarse",
        "note": "La visita breve y alegre.",
        "example": "On Saturday, Don Luis says, \"Come over to my market.\""
      },
      {
        "id": "come-in",
        "phrase": "come in",
        "meaning": "entrar",
        "note": "Pasar la puerta, con saludo.",
        "example": "We come in through the side door."
      },
      {
        "id": "come-with",
        "phrase": "come with",
        "meaning": "venir con / acompañar",
        "note": "Acompañar a una persona.",
        "example": "Marta comes with Leo and me."
      },
      {
        "id": "come-along",
        "phrase": "come along",
        "meaning": "venir a lo largo de / acompañar en el camino",
        "note": "Acompañar el camino de alguien.",
        "example": "We come along the fruit stalls slowly."
      },
      {
        "id": "come-here",
        "phrase": "come here",
        "meaning": "venir aquí",
        "note": "El aquí de cada día.",
        "example": "Don Luis comes here with oranges for us."
      },
      {
        "id": "come-on",
        "phrase": "come on",
        "meaning": "vamos / ánimo",
        "note": "El empujón amable para seguir.",
        "example": "\"Come on, try one,\" he says."
      },
      {
        "id": "come-together",
        "phrase": "come together",
        "meaning": "reunirse / venir juntos",
        "note": "Juntarse en un mismo sitio.",
        "example": "We come together at his small table."
      },
      {
        "id": "come-early",
        "phrase": "come early",
        "meaning": "llegar temprano",
        "note": "Antes que todos, con café.",
        "example": "Leo comes early to help Don Luis."
      },
      {
        "id": "come-late",
        "phrase": "come late",
        "meaning": "llegar tarde",
        "note": "Lo que tratamos de evitar.",
        "example": "I never come late on Saturdays."
      },
      {
        "id": "come-back",
        "phrase": "come back",
        "meaning": "volver / regresar",
        "note": "Regresar al lugar de antes.",
        "example": "At noon, we come back to the table."
      },
      {
        "id": "come-through",
        "phrase": "come through",
        "meaning": "pasar por",
        "note": "Pasar por una puerta o una calle.",
        "example": "Marta comes through with a full bag."
      },
      {
        "id": "come-home",
        "phrase": "come home",
        "meaning": "llegar/volver a casa",
        "note": "Sin preposición: come home, no come to home.",
        "example": "At night, we come home happy and full."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "On Saturday, Don Luis says, \"Come over to my market.\"",
        "es": "El sábado Don Luis dice «pasen por mi mercado».",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "On Saturday, Don Luis says, \""
          },
          {
            "type": "chunk",
            "chunkId": "come-over",
            "text": "Come over"
          },
          {
            "type": "text",
            "text": " to my market.\""
          }
        ]
      },
      {
        "id": "l2",
        "plain": "We come in through the side door.",
        "es": "Entramos por la puerta lateral.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "come-in",
            "text": "come in"
          },
          {
            "type": "text",
            "text": " through the side door."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Marta comes with Leo and me.",
        "es": "Marta viene con Leo y conmigo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "come-with",
            "text": "comes with"
          },
          {
            "type": "text",
            "text": " Leo and me."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "We come along the fruit stalls slowly.",
        "es": "Vamos despacio a lo largo de los puestos de fruta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "come-along",
            "text": "come along"
          },
          {
            "type": "text",
            "text": " the fruit stalls slowly."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Don Luis comes here with oranges for us.",
        "es": "Don Luis viene aquí con naranjas para nosotros.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis "
          },
          {
            "type": "chunk",
            "chunkId": "come-here",
            "text": "comes here"
          },
          {
            "type": "text",
            "text": " with oranges for us."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "\"Come on, try one,\" he says.",
        "es": "«Vamos, prueba una», dice.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "\""
          },
          {
            "type": "chunk",
            "chunkId": "come-on",
            "text": "Come on"
          },
          {
            "type": "text",
            "text": ", try one,\" he says."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "We come together at his small table.",
        "es": "Nos reunimos en su mesa pequeña.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "come-together",
            "text": "come together"
          },
          {
            "type": "text",
            "text": " at his small table."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Leo comes early to help Don Luis.",
        "es": "Leo llega temprano a ayudar a Don Luis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo "
          },
          {
            "type": "chunk",
            "chunkId": "come-early",
            "text": "comes early"
          },
          {
            "type": "text",
            "text": " to help Don Luis."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "I never come late on Saturdays.",
        "es": "Nunca llego tarde los sábados.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I never "
          },
          {
            "type": "chunk",
            "chunkId": "come-late",
            "text": "come late"
          },
          {
            "type": "text",
            "text": " on Saturdays."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "At noon, we come back to the table.",
        "es": "Al mediodía volvemos a la mesa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At noon, we "
          },
          {
            "type": "chunk",
            "chunkId": "come-back",
            "text": "come back"
          },
          {
            "type": "text",
            "text": " to the table."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Marta comes through with a full bag.",
        "es": "Marta pasa con una bolsa llena.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "come-through",
            "text": "comes through"
          },
          {
            "type": "text",
            "text": " with a full bag."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "At night, we come home happy and full.",
        "es": "De noche volvemos a casa felices y llenos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At night, we "
          },
          {
            "type": "chunk",
            "chunkId": "come-home",
            "text": "come home"
          },
          {
            "type": "text",
            "text": " happy and full."
          }
        ]
      }
    ]
  },
  {
    "id": "come-story-4",
    "title": "Anna Comes to Visit",
    "subtitle": "La visita de Anna · COME en visita",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "come-over",
        "phrase": "come over",
        "meaning": "venirse de visita / pasarse",
        "note": "La visita breve y alegre.",
        "example": "This week, Marta's sister comes over to visit."
      },
      {
        "id": "come-in",
        "phrase": "come in",
        "meaning": "entrar",
        "note": "Pasar la puerta, con saludo.",
        "example": "She comes in with a small suitcase."
      },
      {
        "id": "come-up",
        "phrase": "come up",
        "meaning": "subir / ocurrírsele a alguien",
        "note": "Subir escaleras y también idear (come up with).",
        "example": "She comes up the stairs with Leo."
      },
      {
        "id": "come-down",
        "phrase": "come down",
        "meaning": "bajar",
        "note": "Bajar con té, con papeles o con noticias.",
        "example": "Marta comes down to open the door."
      },
      {
        "id": "come-together",
        "phrase": "come together",
        "meaning": "reunirse / venir juntos",
        "note": "Juntarse en un mismo sitio.",
        "example": "We come together in the kitchen."
      },
      {
        "id": "come-here",
        "phrase": "come here",
        "meaning": "venir aquí",
        "note": "El aquí de cada día.",
        "example": "Anna comes here every Thursday."
      },
      {
        "id": "come-on",
        "phrase": "come on",
        "meaning": "vamos / ánimo",
        "note": "El empujón amable para seguir.",
        "example": "\"Come on, Anna, sit with us,\" Marta says."
      },
      {
        "id": "come-along",
        "phrase": "come along",
        "meaning": "venir a lo largo de / acompañar en el camino",
        "note": "Acompañar el camino de alguien.",
        "example": "Anna comes along to the park with us."
      },
      {
        "id": "come-out",
        "phrase": "come out",
        "meaning": "salir (de un lugar)",
        "note": "Salir del café, de la casa, del cine.",
        "example": "She comes out of the café with juice."
      },
      {
        "id": "come-to-mind",
        "phrase": "come to mind",
        "meaning": "ocurrirse / venir a la mente",
        "note": "Una idea o un nombre que aparece solo.",
        "example": "A funny story comes to mind for Leo."
      },
      {
        "id": "come-to-work",
        "phrase": "come to work",
        "meaning": "llegar al trabajo / ir al trabajo",
        "note": "La llegada de cada mañana.",
        "example": "Tomorrow, we all come to work together early."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "This week, Marta's sister comes over to visit.",
        "es": "Esta semana la hermana de Marta viene de visita.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "This week, Marta's sister "
          },
          {
            "type": "chunk",
            "chunkId": "come-over",
            "text": "comes over"
          },
          {
            "type": "text",
            "text": " to visit."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "She comes in with a small suitcase.",
        "es": "Entra con una maleta pequeña.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "She "
          },
          {
            "type": "chunk",
            "chunkId": "come-in",
            "text": "comes in"
          },
          {
            "type": "text",
            "text": " with a small suitcase."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "She comes up the stairs with Leo.",
        "es": "Sube las escaleras con Leo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "She "
          },
          {
            "type": "chunk",
            "chunkId": "come-up",
            "text": "comes up"
          },
          {
            "type": "text",
            "text": " the stairs with Leo."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Marta comes down to open the door.",
        "es": "Marta baja a abrir la puerta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta "
          },
          {
            "type": "chunk",
            "chunkId": "come-down",
            "text": "comes down"
          },
          {
            "type": "text",
            "text": " to open the door."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "We come together in the kitchen.",
        "es": "Nos reunimos en la cocina.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "come-together",
            "text": "come together"
          },
          {
            "type": "text",
            "text": " in the kitchen."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Anna comes here every Thursday.",
        "es": "Anna viene aquí cada jueves.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Anna "
          },
          {
            "type": "chunk",
            "chunkId": "come-here",
            "text": "comes here"
          },
          {
            "type": "text",
            "text": " every Thursday."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "A good idea comes up at dinner.",
        "es": "En la cena surge una buena idea.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "A good idea "
          },
          {
            "type": "chunk",
            "chunkId": "come-up",
            "text": "comes up"
          },
          {
            "type": "text",
            "text": " at dinner."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "\"Come on, Anna, sit with us,\" Marta says.",
        "es": "«Vamos, Anna, siéntate con nosotros», dice Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "\""
          },
          {
            "type": "chunk",
            "chunkId": "come-on",
            "text": "Come on"
          },
          {
            "type": "text",
            "text": ", Anna, sit with us,\" Marta says."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Anna comes along to the park with us.",
        "es": "Anna viene con nosotros al parque.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Anna "
          },
          {
            "type": "chunk",
            "chunkId": "come-along",
            "text": "comes along"
          },
          {
            "type": "text",
            "text": " to the park with us."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "She comes out of the café with juice.",
        "es": "Sale del café con jugo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "She "
          },
          {
            "type": "chunk",
            "chunkId": "come-out",
            "text": "comes out"
          },
          {
            "type": "text",
            "text": " of the café with juice."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "A funny story comes to mind for Leo.",
        "es": "A Leo se le ocurre una historia graciosa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "A funny story "
          },
          {
            "type": "chunk",
            "chunkId": "come-to-mind",
            "text": "comes to mind"
          },
          {
            "type": "text",
            "text": " for Leo."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "Tomorrow, we all come to work together early.",
        "es": "Mañana todos vamos temprano al trabajo juntos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Tomorrow, we all "
          },
          {
            "type": "chunk",
            "chunkId": "come-to-work",
            "text": "come to work"
          },
          {
            "type": "text",
            "text": " together early."
          }
        ]
      }
    ]
  },
  {
    "id": "come-story-5",
    "title": "Come on In",
    "subtitle": "Preguntas y respuestas cotidianas · 12 chunks de COME",
    "duration": "02:20",
    "pattern": "story",
    "chunks": [
      {
        "id": "come-home",
        "phrase": "come home",
        "meaning": "llegar/volver a casa",
        "note": "Sin preposición: come home, no come to home.",
        "example": "Do you come home at six? — Yes, I come home at six."
      },
      {
        "id": "come-to-work",
        "phrase": "come to work",
        "meaning": "llegar al trabajo / ir al trabajo",
        "note": "La llegada de cada mañana.",
        "example": "Do you come to work by bus? — Yes, I come to work by bus."
      },
      {
        "id": "come-in",
        "phrase": "come in",
        "meaning": "entrar",
        "note": "Pasar la puerta, con saludo.",
        "example": "Shall we come in? — Yes, come in, please."
      },
      {
        "id": "come-together",
        "phrase": "come together",
        "meaning": "reunirse / venir juntos",
        "note": "Juntarse en un mismo sitio.",
        "example": "Do we come together on Saturdays? — Yes, we come together every week."
      },
      {
        "id": "come-with",
        "phrase": "come with",
        "meaning": "venir con / acompañar",
        "note": "Acompañar a una persona.",
        "example": "Can I come with you? — Of course, come with Marta and me."
      },
      {
        "id": "come-here",
        "phrase": "come here",
        "meaning": "venir aquí",
        "note": "El aquí de cada día.",
        "example": "Do you come here every day? — Yes, I come here every morning."
      },
      {
        "id": "come-back",
        "phrase": "come back",
        "meaning": "volver / regresar",
        "note": "Regresar al lugar de antes.",
        "example": "When do we come back? — We come back at five."
      },
      {
        "id": "come-over",
        "phrase": "come over",
        "meaning": "venirse de visita / pasarse",
        "note": "La visita breve y alegre.",
        "example": "Should we come over tomorrow? — Yes, come over at noon."
      },
      {
        "id": "come-early",
        "phrase": "come early",
        "meaning": "llegar temprano",
        "note": "Antes que todos, con café.",
        "example": "Do you come early on Fridays? — Yes, I come early with Leo."
      },
      {
        "id": "come-late",
        "phrase": "come late",
        "meaning": "llegar tarde",
        "note": "Lo que tratamos de evitar.",
        "example": "Do you ever come late? — No, I never come late."
      },
      {
        "id": "come-on",
        "phrase": "come on",
        "meaning": "vamos / ánimo",
        "note": "El empujón amable para seguir.",
        "example": "Come on, are you ready? — Yes, let's go."
      },
      {
        "id": "come-to-mind",
        "phrase": "come to mind",
        "meaning": "ocurrirse / venir a la mente",
        "note": "Una idea o un nombre que aparece solo.",
        "example": "What comes to mind? — A good idea comes to mind."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Do you come home at six? — Yes, I come home at six.",
        "es": "¿Llegas a casa a las seis? — Sí, llego a casa a las seis.",
        "pattern": "question",
        "question": "Do you come home at six?",
        "answer": "Yes, I come home at six.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "come-home",
            "text": "come home"
          },
          {
            "type": "text",
            "text": " at six? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "come-home",
            "text": "come home"
          },
          {
            "type": "text",
            "text": " at six."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Do you come to work by bus? — Yes, I come to work by bus.",
        "es": "¿Vas al trabajo en bus? — Sí, voy al trabajo en bus.",
        "pattern": "question",
        "question": "Do you come to work by bus?",
        "answer": "Yes, I come to work by bus.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "come-to-work",
            "text": "come to work"
          },
          {
            "type": "text",
            "text": " by bus? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "come-to-work",
            "text": "come to work"
          },
          {
            "type": "text",
            "text": " by bus."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Shall we come in? — Yes, come in, please.",
        "es": "¿Entramos? — Sí, entren, por favor.",
        "pattern": "question",
        "question": "Shall we come in?",
        "answer": "Yes, come in, please.",
        "segments": [
          {
            "type": "text",
            "text": "Shall we "
          },
          {
            "type": "chunk",
            "chunkId": "come-in",
            "text": "come in"
          },
          {
            "type": "text",
            "text": "? — Yes, "
          },
          {
            "type": "chunk",
            "chunkId": "come-in",
            "text": "come in"
          },
          {
            "type": "text",
            "text": ", please."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Do we come together on Saturdays? — Yes, we come together every week.",
        "es": "¿Venimos juntos los sábados? — Sí, venimos juntos cada semana.",
        "pattern": "question",
        "question": "Do we come together on Saturdays?",
        "answer": "Yes, we come together every week.",
        "segments": [
          {
            "type": "text",
            "text": "Do we "
          },
          {
            "type": "chunk",
            "chunkId": "come-together",
            "text": "come together"
          },
          {
            "type": "text",
            "text": " on Saturdays? — Yes, we "
          },
          {
            "type": "chunk",
            "chunkId": "come-together",
            "text": "come together"
          },
          {
            "type": "text",
            "text": " every week."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Can I come with you? — Of course, come with Marta and me.",
        "es": "¿Puedo ir contigo? — Claro, ven con Marta y conmigo.",
        "pattern": "question",
        "question": "Can I come with you?",
        "answer": "Of course, come with Marta and me.",
        "segments": [
          {
            "type": "text",
            "text": "Can I "
          },
          {
            "type": "chunk",
            "chunkId": "come-with",
            "text": "come with"
          },
          {
            "type": "text",
            "text": " you? — Of course, "
          },
          {
            "type": "chunk",
            "chunkId": "come-with",
            "text": "come with"
          },
          {
            "type": "text",
            "text": " Marta and me."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Do you come here every day? — Yes, I come here every morning.",
        "es": "¿Vienes aquí todos los días? — Sí, vengo aquí cada mañana.",
        "pattern": "question",
        "question": "Do you come here every day?",
        "answer": "Yes, I come here every morning.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "come-here",
            "text": "come here"
          },
          {
            "type": "text",
            "text": " every day? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "come-here",
            "text": "come here"
          },
          {
            "type": "text",
            "text": " every morning."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "When do we come back? — We come back at five.",
        "es": "¿Cuándo volvemos? — Volvemos a las cinco.",
        "pattern": "question",
        "question": "When do we come back?",
        "answer": "We come back at five.",
        "segments": [
          {
            "type": "text",
            "text": "When do we "
          },
          {
            "type": "chunk",
            "chunkId": "come-back",
            "text": "come back"
          },
          {
            "type": "text",
            "text": "? — We "
          },
          {
            "type": "chunk",
            "chunkId": "come-back",
            "text": "come back"
          },
          {
            "type": "text",
            "text": " at five."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Should we come over tomorrow? — Yes, come over at noon.",
        "es": "¿Pasamos mañana? — Sí, pasen al mediodía.",
        "pattern": "question",
        "question": "Should we come over tomorrow?",
        "answer": "Yes, come over at noon.",
        "segments": [
          {
            "type": "text",
            "text": "Should we "
          },
          {
            "type": "chunk",
            "chunkId": "come-over",
            "text": "come over"
          },
          {
            "type": "text",
            "text": " tomorrow? — Yes, "
          },
          {
            "type": "chunk",
            "chunkId": "come-over",
            "text": "come over"
          },
          {
            "type": "text",
            "text": " at noon."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Do you come early on Fridays? — Yes, I come early with Leo.",
        "es": "¿Llegas temprano los viernes? — Sí, llego temprano con Leo.",
        "pattern": "question",
        "question": "Do you come early on Fridays?",
        "answer": "Yes, I come early with Leo.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "come-early",
            "text": "come early"
          },
          {
            "type": "text",
            "text": " on Fridays? — Yes, I "
          },
          {
            "type": "chunk",
            "chunkId": "come-early",
            "text": "come early"
          },
          {
            "type": "text",
            "text": " with Leo."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Do you ever come late? — No, I never come late.",
        "es": "¿Alguna vez llegas tarde? — No, nunca llego tarde.",
        "pattern": "question",
        "question": "Do you ever come late?",
        "answer": "No, I never come late.",
        "segments": [
          {
            "type": "text",
            "text": "Do you ever "
          },
          {
            "type": "chunk",
            "chunkId": "come-late",
            "text": "come late"
          },
          {
            "type": "text",
            "text": "? — No, I never "
          },
          {
            "type": "chunk",
            "chunkId": "come-late",
            "text": "come late"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Come on, are you ready? — Yes, let's go.",
        "es": "¿Vamos, estás listo? — Sí, vámonos.",
        "pattern": "question",
        "question": "Come on, are you ready?",
        "answer": "Yes, let's go.",
        "segments": [
          {
            "type": "chunk",
            "chunkId": "come-on",
            "text": "Come on"
          },
          {
            "type": "text",
            "text": ", are you ready? — Yes, let's go."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "What comes to mind? — A good idea comes to mind.",
        "es": "¿Qué se te ocurre? — Se me ocurre una buena idea.",
        "pattern": "question",
        "question": "What comes to mind?",
        "answer": "A good idea comes to mind.",
        "segments": [
          {
            "type": "text",
            "text": "What "
          },
          {
            "type": "chunk",
            "chunkId": "come-to-mind",
            "text": "comes to mind"
          },
          {
            "type": "text",
            "text": "? — A good idea "
          },
          {
            "type": "chunk",
            "chunkId": "come-to-mind",
            "text": "comes to mind"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      }
    ]
  }
];

export const CONTRACTIONS_CHUNKS = [
  {
    "id": "gonna-take",
    "phrase": "gonna take",
    "meaning": "voy a tomar",
    "note": "going to, en sonido rápido: gonna.",
    "example": "Marta says, \"We're gonna take the early train.\""
  },
  {
    "id": "gonna-go",
    "phrase": "gonna go",
    "meaning": "voy a ir",
    "note": "El plan inmediato de la tarde.",
    "example": "Are we gonna go home now? — Yeah, let's go home."
  },
  {
    "id": "gonna-be",
    "phrase": "gonna be",
    "meaning": "voy a ser/estar",
    "note": "Llegar tarde, estar listo, ser bueno.",
    "example": "Leo says, \"I'm gonna be late today.\""
  },
  {
    "id": "wanna-go",
    "phrase": "wanna go",
    "meaning": "quiero ir",
    "note": "want to, hablado: wanna.",
    "example": "Leo says, \"I wanna go now, not tomorrow!\""
  },
  {
    "id": "wanna-eat",
    "phrase": "wanna eat",
    "meaning": "quiero comer",
    "note": "El antojo de la noche.",
    "example": "Do you wanna eat something? — Yeah, I wanna eat now."
  },
  {
    "id": "gotta-go",
    "phrase": "gotta go",
    "meaning": "tengo que ir",
    "note": "got to, hablado: gotta.",
    "example": "Do we gotta go to work today? — Yeah, we gotta go at nine."
  },
  {
    "id": "gotta-be",
    "phrase": "gotta be",
    "meaning": "tengo que estar/ser",
    "note": "A tiempo, listo, en la estación.",
    "example": "I say, \"We gotta be at the station at eight.\""
  },
  {
    "id": "gotta-have",
    "phrase": "gotta have",
    "meaning": "tengo que tener",
    "note": "Dinero, boleto y lo necesario.",
    "example": "I say, \"You gotta have your ticket ready.\""
  },
  {
    "id": "kinda-tired",
    "phrase": "kinda tired",
    "meaning": "medio cansado",
    "note": "kind of, suavizando: kinda.",
    "example": "Are you kinda tired? — Yeah, I'm kinda tired."
  },
  {
    "id": "kinda-like",
    "phrase": "kinda like",
    "meaning": "gustar bastante / medio gustar",
    "note": "Me gusta, mas o menos.",
    "example": "Do you kinda like this song? — Yeah, I kinda like it."
  },
  {
    "id": "sorta-ready",
    "phrase": "sorta ready",
    "meaning": "mas o menos listo",
    "note": "sort of, hablado: sorta.",
    "example": "Is Leo sorta ready? — Yeah, he's sorta ready."
  },
  {
    "id": "a-lotta",
    "phrase": "a lotta",
    "meaning": "un monton de",
    "note": "lot of, muy rapido: a lotta.",
    "example": "Do we need a lotta bread? — Yeah, a lotta bread."
  },
  {
    "id": "outta-here",
    "phrase": "outta here",
    "meaning": "fuera de aqui",
    "note": "out of here, hablado: outta.",
    "example": "Do we get outta here at six? — Yeah, let's get outta here."
  },
  {
    "id": "gimme-a-break",
    "phrase": "gimme a break",
    "meaning": "dame un respiro",
    "note": "give me, hablado: gimme.",
    "example": "Will you gimme a break now? — Yeah, let's rest five minutes."
  },
  {
    "id": "lemme-see",
    "phrase": "lemme see",
    "meaning": "dejame ver",
    "note": "let me, hablado: lemme.",
    "example": "Lemme see that photo. — Sure, lemme see it tonight."
  },
  {
    "id": "i-dunno",
    "phrase": "I dunno",
    "meaning": "no se",
    "note": "do not know, hablado: dunno.",
    "example": "Do you know the answer? — I dunno, sorry."
  },
  {
    "id": "aint-got",
    "phrase": "ain't got",
    "meaning": "no tengo",
    "note": "ain't got: la forma hablada de no tener.",
    "example": "Has Leo got time? — He ain't got time today."
  },
  {
    "id": "yeah-lets",
    "phrase": "yeah, let's",
    "meaning": "si, vamos",
    "note": "La respuesta rapida y de acuerdo.",
    "example": "Are we gonna go home now? — Yeah, let's go home."
  }
];

export const CONTRACTIONS_STORIES = [
  {
    "id": "contractions-story-1",
    "title": "After Work",
    "subtitle": "Despues del trabajo, planes de tarde · CONTRACTIONS salida",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "gonna-take",
        "phrase": "gonna take",
        "meaning": "voy a tomar",
        "note": "going to, en sonido rápido: gonna.",
        "example": "At six, Marta says, \"I'm gonna take the bus with you.\""
      },
      {
        "id": "wanna-go",
        "phrase": "wanna go",
        "meaning": "quiero ir",
        "note": "want to, hablado: wanna.",
        "example": "Leo says, \"I wanna go home first.\""
      },
      {
        "id": "gotta-go",
        "phrase": "gotta go",
        "meaning": "tengo que ir",
        "note": "got to, hablado: gotta.",
        "example": "I say, \"I gotta go to the market too.\""
      },
      {
        "id": "kinda-tired",
        "phrase": "kinda tired",
        "meaning": "medio cansado",
        "note": "kind of, suavizando: kinda.",
        "example": "Marta is kinda tired after work."
      },
      {
        "id": "kinda-like",
        "phrase": "kinda like",
        "meaning": "gustar bastante / medio gustar",
        "note": "Me gusta, mas o menos.",
        "example": "I kinda like this street at night."
      },
      {
        "id": "sorta-ready",
        "phrase": "sorta ready",
        "meaning": "mas o menos listo",
        "note": "sort of, hablado: sorta.",
        "example": "Leo is sorta ready to leave."
      },
      {
        "id": "a-lotta",
        "phrase": "a lotta",
        "meaning": "un monton de",
        "note": "lot of, muy rapido: a lotta.",
        "example": "We need a lotta bread for dinner."
      },
      {
        "id": "outta-here",
        "phrase": "outta here",
        "meaning": "fuera de aqui",
        "note": "out of here, hablado: outta.",
        "example": "Leo laughs, \"Get outta here! The bus is here!\""
      },
      {
        "id": "wanna-eat",
        "phrase": "wanna eat",
        "meaning": "quiero comer",
        "note": "El antojo de la noche.",
        "example": "At home, I wanna eat something warm."
      },
      {
        "id": "gimme-a-break",
        "phrase": "gimme a break",
        "meaning": "dame un respiro",
        "note": "give me, hablado: gimme.",
        "example": "Marta says, \"Gimme a break, I cooked all day.\""
      },
      {
        "id": "lemme-see",
        "phrase": "lemme see",
        "meaning": "dejame ver",
        "note": "let me, hablado: lemme.",
        "example": "Leo says, \"Lemme see the list, please.\""
      },
      {
        "id": "i-dunno",
        "phrase": "I dunno",
        "meaning": "no se",
        "note": "do not know, hablado: dunno.",
        "example": "I dunno what's for dinner yet."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "At six, Marta says, \"I'm gonna take the bus with you.\"",
        "es": "A las seis Marta dice voy a tomar el bus contigo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At six, Marta says, \"I'm "
          },
          {
            "type": "chunk",
            "chunkId": "gonna-take",
            "text": "gonna take"
          },
          {
            "type": "text",
            "text": " the bus with you.\""
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Leo says, \"I wanna go home first.\"",
        "es": "Leo dice quiero ir a casa primero.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo says, \"I "
          },
          {
            "type": "chunk",
            "chunkId": "wanna-go",
            "text": "wanna go"
          },
          {
            "type": "text",
            "text": " home first.\""
          }
        ]
      },
      {
        "id": "l3",
        "plain": "I say, \"I gotta go to the market too.\"",
        "es": "Yo digo también tengo que ir al mercado.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I say, \"I "
          },
          {
            "type": "chunk",
            "chunkId": "gotta-go",
            "text": "gotta go"
          },
          {
            "type": "text",
            "text": " to the market too.\""
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Marta is kinda tired after work.",
        "es": "Marta está medio cansada después del trabajo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta is "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-tired",
            "text": "kinda tired"
          },
          {
            "type": "text",
            "text": " after work."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "I kinda like this street at night.",
        "es": "Me gusta bastante esta calle de noche.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-like",
            "text": "kinda like"
          },
          {
            "type": "text",
            "text": " this street at night."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Leo is sorta ready to leave.",
        "es": "Leo está más o menos listo para irse.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo is "
          },
          {
            "type": "chunk",
            "chunkId": "sorta-ready",
            "text": "sorta ready"
          },
          {
            "type": "text",
            "text": " to leave."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "We need a lotta bread for dinner.",
        "es": "Necesitamos un montón de pan para cenar.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We need "
          },
          {
            "type": "chunk",
            "chunkId": "a-lotta",
            "text": "a lotta"
          },
          {
            "type": "text",
            "text": " bread for dinner."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Leo laughs, \"Get outta here! The bus is here!\"",
        "es": "Leo se ríe: fuera de aquí, llegó el bus.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo laughs, \"Get "
          },
          {
            "type": "chunk",
            "chunkId": "outta-here",
            "text": "outta here"
          },
          {
            "type": "text",
            "text": "! The bus is here!\""
          }
        ]
      },
      {
        "id": "l9",
        "plain": "At home, I wanna eat something warm.",
        "es": "En casa quiero comer algo caliente.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At home, I "
          },
          {
            "type": "chunk",
            "chunkId": "wanna-eat",
            "text": "wanna eat"
          },
          {
            "type": "text",
            "text": " something warm."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Marta says, \"Gimme a break, I cooked all day.\"",
        "es": "Marta dice dame un respiro, cociné todo el día.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta says, \""
          },
          {
            "type": "chunk",
            "chunkId": "gimme-a-break",
            "text": "Gimme a break"
          },
          {
            "type": "text",
            "text": ", I cooked all day.\""
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Leo says, \"Lemme see the list, please.\"",
        "es": "Leo dice déjame ver la lista, por favor.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo says, \""
          },
          {
            "type": "chunk",
            "chunkId": "lemme-see",
            "text": "Lemme see"
          },
          {
            "type": "text",
            "text": " the list, please.\""
          }
        ]
      },
      {
        "id": "l12",
        "plain": "I dunno what's for dinner yet.",
        "es": "Todavía no sé qué hay para cenar.",
        "pattern": "story",
        "segments": [
          {
            "type": "chunk",
            "chunkId": "i-dunno",
            "text": "I dunno"
          },
          {
            "type": "text",
            "text": " what's for dinner yet."
          }
        ]
      }
    ]
  },
  {
    "id": "contractions-story-2",
    "title": "At the Market",
    "subtitle": "Comprando rapido el sabado · CONTRACTIONS compras",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "wanna-go",
        "phrase": "wanna go",
        "meaning": "quiero ir",
        "note": "want to, hablado: wanna.",
        "example": "On Saturday, we wanna go to the market early."
      },
      {
        "id": "gonna-take",
        "phrase": "gonna take",
        "meaning": "voy a tomar",
        "note": "going to, en sonido rápido: gonna.",
        "example": "Marta is gonna take her big bag."
      },
      {
        "id": "gotta-have",
        "phrase": "gotta have",
        "meaning": "tengo que tener",
        "note": "Dinero, boleto y lo necesario.",
        "example": "I gotta have money for the fish."
      },
      {
        "id": "lemme-see",
        "phrase": "lemme see",
        "meaning": "dejame ver",
        "note": "let me, hablado: lemme.",
        "example": "Don Luis says, \"Lemme see your bag.\""
      },
      {
        "id": "a-lotta",
        "phrase": "a lotta",
        "meaning": "un monton de",
        "note": "lot of, muy rapido: a lotta.",
        "example": "Don Luis has a lotta oranges today."
      },
      {
        "id": "gimme-a-break",
        "phrase": "gimme a break",
        "meaning": "dame un respiro",
        "note": "give me, hablado: gimme.",
        "example": "\"Gimme a break, I can't carry more!\" Marta laughs."
      },
      {
        "id": "kinda-tired",
        "phrase": "kinda tired",
        "meaning": "medio cansado",
        "note": "kind of, suavizando: kinda.",
        "example": "Leo is kinda tired after three bags."
      },
      {
        "id": "kinda-like",
        "phrase": "kinda like",
        "meaning": "gustar bastante / medio gustar",
        "note": "Me gusta, mas o menos.",
        "example": "I kinda like the smell of bread here."
      },
      {
        "id": "sorta-ready",
        "phrase": "sorta ready",
        "meaning": "mas o menos listo",
        "note": "sort of, hablado: sorta.",
        "example": "Marta is sorta ready to pay."
      },
      {
        "id": "gotta-go",
        "phrase": "gotta go",
        "meaning": "tengo que ir",
        "note": "got to, hablado: gotta.",
        "example": "We gotta go, the bread is hot."
      },
      {
        "id": "outta-here",
        "phrase": "outta here",
        "meaning": "fuera de aqui",
        "note": "out of here, hablado: outta.",
        "example": "Don Luis says to the cat, \"Get outta here!\""
      },
      {
        "id": "i-dunno",
        "phrase": "I dunno",
        "meaning": "no se",
        "note": "do not know, hablado: dunno.",
        "example": "I dunno how much everything is."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "On Saturday, we wanna go to the market early.",
        "es": "El sábado queremos ir temprano al mercado.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "On Saturday, we "
          },
          {
            "type": "chunk",
            "chunkId": "wanna-go",
            "text": "wanna go"
          },
          {
            "type": "text",
            "text": " to the market early."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Marta is gonna take her big bag.",
        "es": "Marta va a llevar su bolsa grande.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta is "
          },
          {
            "type": "chunk",
            "chunkId": "gonna-take",
            "text": "gonna take"
          },
          {
            "type": "text",
            "text": " her big bag."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "I gotta have money for the fish.",
        "es": "Tengo que tener dinero para el pescado.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "gotta-have",
            "text": "gotta have"
          },
          {
            "type": "text",
            "text": " money for the fish."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Don Luis says, \"Lemme see your bag.\"",
        "es": "Don Luis dice déjame ver tu bolsa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis says, \""
          },
          {
            "type": "chunk",
            "chunkId": "lemme-see",
            "text": "Lemme see"
          },
          {
            "type": "text",
            "text": " your bag.\""
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Don Luis has a lotta oranges today.",
        "es": "Don Luis tiene un montón de naranjas hoy.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis has "
          },
          {
            "type": "chunk",
            "chunkId": "a-lotta",
            "text": "a lotta"
          },
          {
            "type": "text",
            "text": " oranges today."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "\"Gimme a break, I can't carry more!\" Marta laughs.",
        "es": "Dame un respiro, no puedo cargar más, se ríe Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "\""
          },
          {
            "type": "chunk",
            "chunkId": "gimme-a-break",
            "text": "Gimme a break"
          },
          {
            "type": "text",
            "text": ", I can't carry more!\" Marta laughs."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Leo is kinda tired after three bags.",
        "es": "Leo está medio cansado después de tres bolsas.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo is "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-tired",
            "text": "kinda tired"
          },
          {
            "type": "text",
            "text": " after three bags."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "I kinda like the smell of bread here.",
        "es": "Me gusta bastante el olor del pan aquí.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-like",
            "text": "kinda like"
          },
          {
            "type": "text",
            "text": " the smell of bread here."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Marta is sorta ready to pay.",
        "es": "Marta está más o menos lista para pagar.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta is "
          },
          {
            "type": "chunk",
            "chunkId": "sorta-ready",
            "text": "sorta ready"
          },
          {
            "type": "text",
            "text": " to pay."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "We gotta go, the bread is hot.",
        "es": "Tenemos que irnos, el pan está caliente.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We "
          },
          {
            "type": "chunk",
            "chunkId": "gotta-go",
            "text": "gotta go"
          },
          {
            "type": "text",
            "text": ", the bread is hot."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Don Luis says to the cat, \"Get outta here!\"",
        "es": "Don Luis le dice al gato fuera de aquí.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis says to the cat, \"Get "
          },
          {
            "type": "chunk",
            "chunkId": "outta-here",
            "text": "outta here"
          },
          {
            "type": "text",
            "text": "!\""
          }
        ]
      },
      {
        "id": "l12",
        "plain": "I dunno how much everything is.",
        "es": "No sé cuánto cuesta todo.",
        "pattern": "story",
        "segments": [
          {
            "type": "chunk",
            "chunkId": "i-dunno",
            "text": "I dunno"
          },
          {
            "type": "text",
            "text": " how much everything is."
          }
        ]
      }
    ]
  },
  {
    "id": "contractions-story-3",
    "title": "A Small Problem",
    "subtitle": "Leo casi pierde el bus · CONTRACTIONS apuro",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "gonna-be",
        "phrase": "gonna be",
        "meaning": "voy a ser/estar",
        "note": "Llegar tarde, estar listo, ser bueno.",
        "example": "Leo says, \"I'm gonna be late today.\""
      },
      {
        "id": "gonna-go",
        "phrase": "gonna go",
        "meaning": "voy a ir",
        "note": "El plan inmediato de la tarde.",
        "example": "The bus is gonna go without him."
      },
      {
        "id": "gotta-be",
        "phrase": "gotta be",
        "meaning": "tengo que estar/ser",
        "note": "A tiempo, listo, en la estación.",
        "example": "Leo says, \"I gotta be on time for my boss.\""
      },
      {
        "id": "gotta-have",
        "phrase": "gotta have",
        "meaning": "tengo que tener",
        "note": "Dinero, boleto y lo necesario.",
        "example": "I say, \"You gotta have your ticket ready.\""
      },
      {
        "id": "kinda-tired",
        "phrase": "kinda tired",
        "meaning": "medio cansado",
        "note": "kind of, suavizando: kinda.",
        "example": "Marta is kinda tired this morning."
      },
      {
        "id": "i-dunno",
        "phrase": "I dunno",
        "meaning": "no se",
        "note": "do not know, hablado: dunno.",
        "example": "Leo jokes, \"I dunno, maybe the bus hates me.\""
      },
      {
        "id": "outta-here",
        "phrase": "outta here",
        "meaning": "fuera de aqui",
        "note": "out of here, hablado: outta.",
        "example": "Don Luis says, \"Get outta here, run, Leo!\""
      },
      {
        "id": "yeah-lets",
        "phrase": "yeah, let's",
        "meaning": "si, vamos",
        "note": "La respuesta rapida y de acuerdo.",
        "example": "Leo says, \"Yeah, let's run to the stop!\""
      },
      {
        "id": "aint-got",
        "phrase": "ain't got",
        "meaning": "no tengo",
        "note": "ain't got: la forma hablada de no tener.",
        "example": "He ain't got money for a taxi."
      },
      {
        "id": "lemme-see",
        "phrase": "lemme see",
        "meaning": "dejame ver",
        "note": "let me, hablado: lemme.",
        "example": "Marta says, \"Lemme see, I have some coins.\""
      },
      {
        "id": "sorta-ready",
        "phrase": "sorta ready",
        "meaning": "mas o menos listo",
        "note": "sort of, hablado: sorta.",
        "example": "Leo is sorta ready to run."
      },
      {
        "id": "gonna-take",
        "phrase": "gonna take",
        "meaning": "voy a tomar",
        "note": "going to, en sonido rápido: gonna.",
        "example": "At the bus stop he says, \"Thanks, I'm gonna take the next one.\""
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Leo says, \"I'm gonna be late today.\"",
        "es": "Leo dice hoy voy a llegar tarde.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo says, \"I'm "
          },
          {
            "type": "chunk",
            "chunkId": "gonna-be",
            "text": "gonna be"
          },
          {
            "type": "text",
            "text": " late today.\""
          }
        ]
      },
      {
        "id": "l2",
        "plain": "The bus is gonna go without him.",
        "es": "El bus se va a ir sin él.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "The bus is "
          },
          {
            "type": "chunk",
            "chunkId": "gonna-go",
            "text": "gonna go"
          },
          {
            "type": "text",
            "text": " without him."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Leo says, \"I gotta be on time for my boss.\"",
        "es": "Leo dice tengo que estar a tiempo para mi jefe.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo says, \"I "
          },
          {
            "type": "chunk",
            "chunkId": "gotta-be",
            "text": "gotta be"
          },
          {
            "type": "text",
            "text": " on time for my boss.\""
          }
        ]
      },
      {
        "id": "l4",
        "plain": "I say, \"You gotta have your ticket ready.\"",
        "es": "Yo digo tienes que tener tu boleto listo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I say, \"You "
          },
          {
            "type": "chunk",
            "chunkId": "gotta-have",
            "text": "gotta have"
          },
          {
            "type": "text",
            "text": " your ticket ready.\""
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Marta is kinda tired this morning.",
        "es": "Marta está medio cansada esta mañana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta is "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-tired",
            "text": "kinda tired"
          },
          {
            "type": "text",
            "text": " this morning."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Leo jokes, \"I dunno, maybe the bus hates me.\"",
        "es": "Leo bromea no sé, quizá el bus me odia.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo jokes, \""
          },
          {
            "type": "chunk",
            "chunkId": "i-dunno",
            "text": "I dunno"
          },
          {
            "type": "text",
            "text": ", maybe the bus hates me.\""
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Don Luis says, \"Get outta here, run, Leo!\"",
        "es": "Don Luis dice fuera de aquí, corre, Leo.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis says, \"Get "
          },
          {
            "type": "chunk",
            "chunkId": "outta-here",
            "text": "outta here"
          },
          {
            "type": "text",
            "text": ", run, Leo!\""
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Leo says, \"Yeah, let's run to the stop!\"",
        "es": "Leo dice sí, corramos a la parada.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo says, \""
          },
          {
            "type": "chunk",
            "chunkId": "yeah-lets",
            "text": "Yeah, let's"
          },
          {
            "type": "text",
            "text": " run to the stop!\""
          }
        ]
      },
      {
        "id": "l9",
        "plain": "He ain't got money for a taxi.",
        "es": "Él no tiene dinero para un taxi.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "He "
          },
          {
            "type": "chunk",
            "chunkId": "aint-got",
            "text": "ain't got"
          },
          {
            "type": "text",
            "text": " money for a taxi."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Marta says, \"Lemme see, I have some coins.\"",
        "es": "Marta dice déjame ver, tengo unas monedas.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta says, \""
          },
          {
            "type": "chunk",
            "chunkId": "lemme-see",
            "text": "Lemme see"
          },
          {
            "type": "text",
            "text": ", I have some coins.\""
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Leo is sorta ready to run.",
        "es": "Leo está más o menos listo para correr.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo is "
          },
          {
            "type": "chunk",
            "chunkId": "sorta-ready",
            "text": "sorta ready"
          },
          {
            "type": "text",
            "text": " to run."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "At the bus stop he says, \"Thanks, I'm gonna take the next one.\"",
        "es": "En la parada dice gracias, voy a tomar el siguiente.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "At the bus stop he says, \"Thanks, I'm "
          },
          {
            "type": "chunk",
            "chunkId": "gonna-take",
            "text": "gonna take"
          },
          {
            "type": "text",
            "text": " the next one.\""
          }
        ]
      }
    ]
  },
  {
    "id": "contractions-story-4",
    "title": "Saturday Plans",
    "subtitle": "Planes del fin de semana · CONTRACTIONS viaje",
    "duration": "02:30",
    "pattern": "story",
    "chunks": [
      {
        "id": "gonna-go",
        "phrase": "gonna go",
        "meaning": "voy a ir",
        "note": "El plan inmediato de la tarde.",
        "example": "On Friday, Marta says, \"We're gonna go to the coast.\""
      },
      {
        "id": "wanna-eat",
        "phrase": "wanna eat",
        "meaning": "quiero comer",
        "note": "El antojo de la noche.",
        "example": "Leo says, \"I wanna eat at Don Luis's first.\""
      },
      {
        "id": "gotta-be",
        "phrase": "gotta be",
        "meaning": "tengo que estar/ser",
        "note": "A tiempo, listo, en la estación.",
        "example": "I say, \"We gotta be at the station at eight.\""
      },
      {
        "id": "kinda-like",
        "phrase": "kinda like",
        "meaning": "gustar bastante / medio gustar",
        "note": "Me gusta, mas o menos.",
        "example": "Marta says, \"I kinda like early trains.\""
      },
      {
        "id": "kinda-tired",
        "phrase": "kinda tired",
        "meaning": "medio cansado",
        "note": "kind of, suavizando: kinda.",
        "example": "Leo is kinda tired from the week."
      },
      {
        "id": "a-lotta",
        "phrase": "a lotta",
        "meaning": "un monton de",
        "note": "lot of, muy rapido: a lotta.",
        "example": "We need a lotta food for the trip."
      },
      {
        "id": "gimme-a-break",
        "phrase": "gimme a break",
        "meaning": "dame un respiro",
        "note": "give me, hablado: gimme.",
        "example": "Don Luis says, \"Gimme a break, I'll pack it tonight.\""
      },
      {
        "id": "lemme-see",
        "phrase": "lemme see",
        "meaning": "dejame ver",
        "note": "let me, hablado: lemme.",
        "example": "\"Lemme see your list,\" Marta says."
      },
      {
        "id": "aint-got",
        "phrase": "ain't got",
        "meaning": "no tengo",
        "note": "ain't got: la forma hablada de no tener.",
        "example": "Leo says, \"I ain't got a bag.\""
      },
      {
        "id": "yeah-lets",
        "phrase": "yeah, let's",
        "meaning": "si, vamos",
        "note": "La respuesta rapida y de acuerdo.",
        "example": "I say, \"Yeah, let's leave at seven.\""
      },
      {
        "id": "gonna-take",
        "phrase": "gonna take",
        "meaning": "voy a tomar",
        "note": "going to, en sonido rápido: gonna.",
        "example": "Marta says, \"We're gonna take the early train.\""
      },
      {
        "id": "wanna-go",
        "phrase": "wanna go",
        "meaning": "quiero ir",
        "note": "want to, hablado: wanna.",
        "example": "Leo says, \"I wanna go now, not tomorrow!\""
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "On Friday, Marta says, \"We're gonna go to the coast.\"",
        "es": "El viernes Marta dice vamos a ir a la costa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "On Friday, Marta says, \"We're "
          },
          {
            "type": "chunk",
            "chunkId": "gonna-go",
            "text": "gonna go"
          },
          {
            "type": "text",
            "text": " to the coast.\""
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Leo says, \"I wanna eat at Don Luis's first.\"",
        "es": "Leo dice quiero comer primero en casa de Don Luis.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo says, \"I "
          },
          {
            "type": "chunk",
            "chunkId": "wanna-eat",
            "text": "wanna eat"
          },
          {
            "type": "text",
            "text": " at Don Luis's first.\""
          }
        ]
      },
      {
        "id": "l3",
        "plain": "I say, \"We gotta be at the station at eight.\"",
        "es": "Yo digo tenemos que estar en la estación a las ocho.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I say, \"We "
          },
          {
            "type": "chunk",
            "chunkId": "gotta-be",
            "text": "gotta be"
          },
          {
            "type": "text",
            "text": " at the station at eight.\""
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Marta says, \"I kinda like early trains.\"",
        "es": "Marta dice me gustan bastante los trenes tempranos.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta says, \"I "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-like",
            "text": "kinda like"
          },
          {
            "type": "text",
            "text": " early trains.\""
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Leo is kinda tired from the week.",
        "es": "Leo está medio cansado de la semana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo is "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-tired",
            "text": "kinda tired"
          },
          {
            "type": "text",
            "text": " from the week."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "We need a lotta food for the trip.",
        "es": "Necesitamos un montón de comida para el viaje.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "We need "
          },
          {
            "type": "chunk",
            "chunkId": "a-lotta",
            "text": "a lotta"
          },
          {
            "type": "text",
            "text": " food for the trip."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Don Luis says, \"Gimme a break, I'll pack it tonight.\"",
        "es": "Don Luis dice dame un respiro, lo empaco esta noche.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Don Luis says, \""
          },
          {
            "type": "chunk",
            "chunkId": "gimme-a-break",
            "text": "Gimme a break"
          },
          {
            "type": "text",
            "text": ", I'll pack it tonight.\""
          }
        ]
      },
      {
        "id": "l8",
        "plain": "\"Lemme see your list,\" Marta says.",
        "es": "Déjame ver tu lista, dice Marta.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "\""
          },
          {
            "type": "chunk",
            "chunkId": "lemme-see",
            "text": "Lemme see"
          },
          {
            "type": "text",
            "text": " your list,\" Marta says."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Leo says, \"I ain't got a bag.\"",
        "es": "Leo dice no tengo una bolsa.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo says, \"I "
          },
          {
            "type": "chunk",
            "chunkId": "aint-got",
            "text": "ain't got"
          },
          {
            "type": "text",
            "text": " a bag.\""
          }
        ]
      },
      {
        "id": "l10",
        "plain": "I say, \"Yeah, let's leave at seven.\"",
        "es": "Yo digo sí, salgamos a las siete.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "I say, \""
          },
          {
            "type": "chunk",
            "chunkId": "yeah-lets",
            "text": "Yeah, let's"
          },
          {
            "type": "text",
            "text": " leave at seven.\""
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Marta says, \"We're gonna take the early train.\"",
        "es": "Marta dice vamos a tomar el tren temprano.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Marta says, \"We're "
          },
          {
            "type": "chunk",
            "chunkId": "gonna-take",
            "text": "gonna take"
          },
          {
            "type": "text",
            "text": " the early train.\""
          }
        ]
      },
      {
        "id": "l12",
        "plain": "Leo says, \"I wanna go now, not tomorrow!\"",
        "es": "Leo dice quiero ir ahora, no mañana.",
        "pattern": "story",
        "segments": [
          {
            "type": "text",
            "text": "Leo says, \"I "
          },
          {
            "type": "chunk",
            "chunkId": "wanna-go",
            "text": "wanna go"
          },
          {
            "type": "text",
            "text": " now, not tomorrow!\""
          }
        ]
      }
    ]
  },
  {
    "id": "contractions-story-5",
    "title": "Say It Fast",
    "subtitle": "Preguntas y respuestas rapidas · 13 chunks CONTRACTIONS",
    "duration": "02:20",
    "pattern": "story",
    "chunks": [
      {
        "id": "gonna-go",
        "phrase": "gonna go",
        "meaning": "voy a ir",
        "note": "El plan inmediato de la tarde.",
        "example": "Are we gonna go home now? — Yeah, let's go home."
      },
      {
        "id": "yeah-lets",
        "phrase": "yeah, let's",
        "meaning": "si, vamos",
        "note": "La respuesta rapida y de acuerdo.",
        "example": "Are we gonna go home now? — Yeah, let's go home."
      },
      {
        "id": "wanna-eat",
        "phrase": "wanna eat",
        "meaning": "quiero comer",
        "note": "El antojo de la noche.",
        "example": "Do you wanna eat something? — Yeah, I wanna eat now."
      },
      {
        "id": "gotta-go",
        "phrase": "gotta go",
        "meaning": "tengo que ir",
        "note": "got to, hablado: gotta.",
        "example": "Do we gotta go to work today? — Yeah, we gotta go at nine."
      },
      {
        "id": "kinda-tired",
        "phrase": "kinda tired",
        "meaning": "medio cansado",
        "note": "kind of, suavizando: kinda.",
        "example": "Are you kinda tired? — Yeah, I'm kinda tired."
      },
      {
        "id": "kinda-like",
        "phrase": "kinda like",
        "meaning": "gustar bastante / medio gustar",
        "note": "Me gusta, mas o menos.",
        "example": "Do you kinda like this song? — Yeah, I kinda like it."
      },
      {
        "id": "sorta-ready",
        "phrase": "sorta ready",
        "meaning": "mas o menos listo",
        "note": "sort of, hablado: sorta.",
        "example": "Is Leo sorta ready? — Yeah, he's sorta ready."
      },
      {
        "id": "a-lotta",
        "phrase": "a lotta",
        "meaning": "un monton de",
        "note": "lot of, muy rapido: a lotta.",
        "example": "Do we need a lotta bread? — Yeah, a lotta bread."
      },
      {
        "id": "lemme-see",
        "phrase": "lemme see",
        "meaning": "dejame ver",
        "note": "let me, hablado: lemme.",
        "example": "Lemme see that photo. — Sure, lemme see it tonight."
      },
      {
        "id": "gimme-a-break",
        "phrase": "gimme a break",
        "meaning": "dame un respiro",
        "note": "give me, hablado: gimme.",
        "example": "Will you gimme a break now? — Yeah, let's rest five minutes."
      },
      {
        "id": "i-dunno",
        "phrase": "I dunno",
        "meaning": "no se",
        "note": "do not know, hablado: dunno.",
        "example": "Do you know the answer? — I dunno, sorry."
      },
      {
        "id": "aint-got",
        "phrase": "ain't got",
        "meaning": "no tengo",
        "note": "ain't got: la forma hablada de no tener.",
        "example": "Has Leo got time? — He ain't got time today."
      },
      {
        "id": "outta-here",
        "phrase": "outta here",
        "meaning": "fuera de aqui",
        "note": "out of here, hablado: outta.",
        "example": "Do we get outta here at six? — Yeah, let's get outta here."
      }
    ],
    "lines": [
      {
        "id": "l1",
        "plain": "Are we gonna go home now? — Yeah, let's go home.",
        "es": "¿Nos vamos a casa ahora? — Sí, vámonos a casa.",
        "pattern": "question",
        "question": "Are we gonna go home now?",
        "answer": "Yeah, let's go home.",
        "segments": [
          {
            "type": "text",
            "text": "Are we "
          },
          {
            "type": "chunk",
            "chunkId": "gonna-go",
            "text": "gonna go"
          },
          {
            "type": "text",
            "text": " home now? — "
          },
          {
            "type": "chunk",
            "chunkId": "yeah-lets",
            "text": "Yeah, let's"
          },
          {
            "type": "text",
            "text": " go home."
          }
        ]
      },
      {
        "id": "l2",
        "plain": "Do you wanna eat something? — Yeah, I wanna eat now.",
        "es": "¿Quieres comer algo? — Sí, quiero comer ahora.",
        "pattern": "question",
        "question": "Do you wanna eat something?",
        "answer": "Yeah, I wanna eat now.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "wanna-eat",
            "text": "wanna eat"
          },
          {
            "type": "text",
            "text": " something? — Yeah, I "
          },
          {
            "type": "chunk",
            "chunkId": "wanna-eat",
            "text": "wanna eat"
          },
          {
            "type": "text",
            "text": " now."
          }
        ]
      },
      {
        "id": "l3",
        "plain": "Do we gotta go to work today? — Yeah, we gotta go at nine.",
        "es": "¿Tenemos que ir al trabajo hoy? — Sí, tenemos que ir a las nueve.",
        "pattern": "question",
        "question": "Do we gotta go to work today?",
        "answer": "Yeah, we gotta go at nine.",
        "segments": [
          {
            "type": "text",
            "text": "Do we "
          },
          {
            "type": "chunk",
            "chunkId": "gotta-go",
            "text": "gotta go"
          },
          {
            "type": "text",
            "text": " to work today? — Yeah, we "
          },
          {
            "type": "chunk",
            "chunkId": "gotta-go",
            "text": "gotta go"
          },
          {
            "type": "text",
            "text": " at nine."
          }
        ]
      },
      {
        "id": "l4",
        "plain": "Are you kinda tired? — Yeah, I'm kinda tired.",
        "es": "¿Estás medio cansado? — Sí, estoy medio cansado.",
        "pattern": "question",
        "question": "Are you kinda tired?",
        "answer": "Yeah, I'm kinda tired.",
        "segments": [
          {
            "type": "text",
            "text": "Are you "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-tired",
            "text": "kinda tired"
          },
          {
            "type": "text",
            "text": "? — Yeah, I'm "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-tired",
            "text": "kinda tired"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l5",
        "plain": "Do you kinda like this song? — Yeah, I kinda like it.",
        "es": "¿Te gusta bastante esta canción? — Sí, me gusta bastante.",
        "pattern": "question",
        "question": "Do you kinda like this song?",
        "answer": "Yeah, I kinda like it.",
        "segments": [
          {
            "type": "text",
            "text": "Do you "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-like",
            "text": "kinda like"
          },
          {
            "type": "text",
            "text": " this song? — Yeah, I "
          },
          {
            "type": "chunk",
            "chunkId": "kinda-like",
            "text": "kinda like"
          },
          {
            "type": "text",
            "text": " it."
          }
        ]
      },
      {
        "id": "l6",
        "plain": "Is Leo sorta ready? — Yeah, he's sorta ready.",
        "es": "¿Leo está más o menos listo? — Sí, está más o menos listo.",
        "pattern": "question",
        "question": "Is Leo sorta ready?",
        "answer": "Yeah, he's sorta ready.",
        "segments": [
          {
            "type": "text",
            "text": "Is Leo "
          },
          {
            "type": "chunk",
            "chunkId": "sorta-ready",
            "text": "sorta ready"
          },
          {
            "type": "text",
            "text": "? — Yeah, he's "
          },
          {
            "type": "chunk",
            "chunkId": "sorta-ready",
            "text": "sorta ready"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      },
      {
        "id": "l7",
        "plain": "Do we need a lotta bread? — Yeah, a lotta bread.",
        "es": "¿Necesitamos un montón de pan? — Sí, un montón de pan.",
        "pattern": "question",
        "question": "Do we need a lotta bread?",
        "answer": "Yeah, a lotta bread.",
        "segments": [
          {
            "type": "text",
            "text": "Do we need "
          },
          {
            "type": "chunk",
            "chunkId": "a-lotta",
            "text": "a lotta"
          },
          {
            "type": "text",
            "text": " bread? — Yeah, "
          },
          {
            "type": "chunk",
            "chunkId": "a-lotta",
            "text": "a lotta"
          },
          {
            "type": "text",
            "text": " bread."
          }
        ]
      },
      {
        "id": "l8",
        "plain": "Lemme see that photo. — Sure, lemme see it tonight.",
        "es": "Déjame ver esa foto. — Claro, déjame verla esta noche.",
        "pattern": "question",
        "question": "Lemme see that photo.",
        "answer": "Sure, lemme see it tonight.",
        "segments": [
          {
            "type": "chunk",
            "chunkId": "lemme-see",
            "text": "Lemme see"
          },
          {
            "type": "text",
            "text": " that photo. — Sure, "
          },
          {
            "type": "chunk",
            "chunkId": "lemme-see",
            "text": "lemme see"
          },
          {
            "type": "text",
            "text": " it tonight."
          }
        ]
      },
      {
        "id": "l9",
        "plain": "Will you gimme a break now? — Yeah, let's rest five minutes.",
        "es": "¿Me das un respiro ahora? — Sí, descansemos cinco minutos.",
        "pattern": "question",
        "question": "Will you gimme a break now?",
        "answer": "Yeah, let's rest five minutes.",
        "segments": [
          {
            "type": "text",
            "text": "Will you "
          },
          {
            "type": "chunk",
            "chunkId": "gimme-a-break",
            "text": "gimme a break"
          },
          {
            "type": "text",
            "text": " now? — Yeah, let's rest five minutes."
          }
        ]
      },
      {
        "id": "l10",
        "plain": "Do you know the answer? — I dunno, sorry.",
        "es": "¿Sabes la respuesta? — No sé, perdón.",
        "pattern": "question",
        "question": "Do you know the answer?",
        "answer": "I dunno, sorry.",
        "segments": [
          {
            "type": "text",
            "text": "Do you know the answer? — "
          },
          {
            "type": "chunk",
            "chunkId": "i-dunno",
            "text": "I dunno"
          },
          {
            "type": "text",
            "text": ", sorry."
          }
        ]
      },
      {
        "id": "l11",
        "plain": "Has Leo got time? — He ain't got time today.",
        "es": "¿Leo tiene tiempo? — Él no tiene tiempo hoy.",
        "pattern": "question",
        "question": "Has Leo got time?",
        "answer": "He ain't got time today.",
        "segments": [
          {
            "type": "text",
            "text": "Has Leo got time? — He "
          },
          {
            "type": "chunk",
            "chunkId": "aint-got",
            "text": "ain't got"
          },
          {
            "type": "text",
            "text": " time today."
          }
        ]
      },
      {
        "id": "l12",
        "plain": "Do we get outta here at six? — Yeah, let's get outta here.",
        "es": "¿Salimos de aquí a las seis? — Sí, salgamos de aquí.",
        "pattern": "question",
        "question": "Do we get outta here at six?",
        "answer": "Yeah, let's get outta here.",
        "segments": [
          {
            "type": "text",
            "text": "Do we get "
          },
          {
            "type": "chunk",
            "chunkId": "outta-here",
            "text": "outta here"
          },
          {
            "type": "text",
            "text": " at six? — Yeah, let's "
          },
          {
            "type": "chunk",
            "chunkId": "outta-here",
            "text": "get outta here"
          },
          {
            "type": "text",
            "text": "."
          }
        ]
      }
    ]
  }
];
