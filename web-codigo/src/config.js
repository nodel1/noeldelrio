// Todos mis datos, en un solo sitio.
// Después de cambiar algo: npm run build (dentro de web-codigo).
// Lo que está entre [corchetes] es un hueco por rellenar.
// Los textos con { es, en } salen en español o en inglés, según el botón.

export default {
  nombre: 'Noel Del Río',
  frase: {
    es: 'Desarrollador full-stack. Me gustan los agentes de IA y automatizar cosas.',
    en: 'Full-stack developer, into AI agents and automating things.',
  },

  // Archivo de la carpeta fotos, por ejemplo 'yo.webp'. Vacío: sale el hueco.
  fotoPrincipal: 'yo.webp',

  // Dónde estará publicada, con https:// y sin barra al final. Hace falta para
  // que salga la imagen al mandar el enlace.
  direccion: 'https://noeldelrio.pages.dev',

  // Lo que sale en Google y en la pestaña del navegador.
  buscadores: {
    nombre: 'Noel Del Río González',
    titulo: 'Noel Del Río González · Desarrollador full-stack',
    texto: 'Web personal de Noel Del Río González, desarrollador full-stack. Proyectos, estudios y fotos.',
    trabajo: 'Desarrollador full-stack',
  },

  // Lo que se lee al mandar el enlace.
  compartir: {
    titulo: 'Noel Del Río · Desarrollador full-stack',
    texto: 'Proyectos, estudios, fotos y lo que estoy escuchando ahora mismo.',
  },

  // El CV en cada idioma, de la carpeta cv. Copias sin teléfono; el correo sí sale.
  cv: { es: 'cv-noel-del-rio-es.pdf', en: 'cv-noel-del-rio-en.pdf' },

  // Direcciones completas, con https://. Vacío: el enlace no sale.
  // GitHub no puede quedar vacío: los proyectos cuelgan de él.
  github: 'https://github.com/nodel1',
  linkedin: 'https://www.linkedin.com/in/nodel',
  instagram: 'https://www.instagram.com/noelrio.01/',
  // El correo de "Escríbeme", en base64 para que no lo recojan los programas de
  // spam. Para cambiarlo: node -p "btoa('nuevo@correo.com')". Vacío: sale apagado.
  email: 'bm9lbHJpbzAxMDgwM0BnbWFpbC5jb20=',

  // Lo que va entre *asteriscos* sale en cursiva.
  ahora: {
    es: 'Estoy con el Máster en Ingeniería Informática en la Universidad de Burgos y, en los ratos libres, montando esta web. Ahora leo *Flowers for Algernon*, de Daniel Keyes. Me gusta la música de Frank Ocean y juego al ajedrez, unas veces mejor que otras.',
    en: 'I’m doing a Master’s in Computer Engineering at the University of Burgos. The rest of the time I’m usually tinkering with this site, listening to Frank Ocean or playing chess, with mixed results. Currently reading *Flowers for Algernon* by Daniel Keyes.',
  },

  // Debajo, para invitarme a una partida. Es mi usuario de Chess.com. Vacío, no sale.
  ajedrez: { texto: { es: 'Invítame a una partida', en: 'Challenge me to a game' }, usuario: 'noelrio' },

  trabajo: [
    { puesto: { es: 'Desarrollador web en prácticas', en: 'Web developer intern' }, sitio: 'Globant GUT', fechas: '2025 – 2026' },
    { puesto: { es: 'Desarrollador web e IA en prácticas', en: 'Web and AI developer intern' }, sitio: 'Codesian Software Tech', fechas: '2025' },
  ],

  // "Algunos proyectos". repo es el nombre en GitHub: de ahí sale el enlace.
  proyectos: [
    {
      nombre: 'Smart Campus',
      repo: 'spring-boot-smart-campus',
      texto: {
        es: 'API REST para la gestión de sensores, aulas e incidencias, con dos réplicas y balanceador de carga.',
        en: 'REST API for managing sensors, classrooms and incidents, with two replicas and load balancing.',
      },
      usa: ['Java', 'Spring Boot', 'MySQL', 'Docker', 'nginx'],
    },
    {
      nombre: 'TimescaleDB vs QuestDB',
      repo: 'timescaledb-vs-questdb',
      texto: {
        es: 'Comparativa de bases de datos de series temporales con 5 millones de registros: carga, almacenamiento y consultas.',
        en: 'Time-series database benchmark on 5 million records: ingestion, storage and queries.',
      },
      usa: ['Python', 'Docker', 'Grafana'],
    },
    {
      nombre: { es: 'Recomendador de películas', en: 'Movie recommender' },
      repo: 'recomendador-peliculas',
      texto: {
        es: 'Sistema de recomendación con reglas de asociación, evaluado con 100.000 valoraciones de MovieLens.',
        en: 'Recommender system based on association rules, evaluated on 100,000 MovieLens ratings.',
      },
      usa: ['Python', 'pandas', 'mlxtend'],
    },
  ],

  estudios: [
    { puesto: { es: 'Máster en Ingeniería Informática', en: 'Master’s in Computer Engineering' }, sitio: { es: 'la Universidad de Burgos', en: 'the University of Burgos' }, fechas: { es: '2026 – hoy', en: '2026 – present' } },
    { puesto: { es: 'Grado en Ingeniería Informática', en: 'Bachelor’s in Computer Engineering' }, sitio: { es: 'la Universidad de La Rioja', en: 'the University of La Rioja' }, fechas: '2021 – 2026' },
  ],

  // Cada visita enseña una tanda entera y la siguiente vez sale otra.
  // La primera de la lista es la que ve quien entra por primera vez.
  // Para reordenar, cambia de sitio las líneas o las tandas.
  //
  // El pie sale al pasar por la foto y al abrirla. Vacío, no sale.
  // El texto describe la foto para quien no puede verla.
  // El encuadre es qué parte se ve en el cuadrado: horizontal y vertical.
  tandas: [
    [
      { archivo: 'escaleras.webp', pie: { es: 'Montaña Tianmen, China, 2026', en: 'Tianmen Mountain, China, 2026' }, texto: { es: 'Noel sentado junto a unas escaleras muy largas, llenas de gente con chubasqueros de colores', en: 'Noel sitting by a very long flight of steps, full of people in colourful raincoats' }, encuadre: '50% 7%' },
      { archivo: 'chaleco.webp', pie: { es: 'La Rioja, 2026', en: 'La Rioja, Spain, 2026' }, texto: { es: 'Noel sentado en una silla y un amigo asomándose con un chaleco reflectante', en: 'Noel sitting on a chair and a friend in a high-vis vest leaning into the photo' }, encuadre: '50% 12%' },
      { archivo: 'panda.webp', pie: 'Chengdu, China, 2026', texto: { es: 'Un panda sentado entre árboles', en: 'A panda sitting among trees' }, encuadre: '50% 60%' },
      { archivo: 'cangrejo.webp', pie: 'Hangzhou, China, 2026', texto: { es: 'Una mesa de madera con un plato de cangrejo en salsa roja y platitos de verdura', en: 'A wooden table with a plate of crab in red sauce and small vegetable dishes' }, encuadre: '40% 50%' },
      { archivo: 'coche.webp', pie: 'Xi’an, China, 2026', texto: { es: 'Un coche patrulla antiguo aparcado delante de unas tiendas con letreros en chino', en: 'An old patrol car parked in front of shops with Chinese signs' }, encuadre: '100% 50%' },
      { archivo: 'mochila.webp', pie: { es: 'Shanghái, China, 2026', en: 'Shanghai, China, 2026' }, texto: { es: 'Noel de espaldas, andando por la calle con una mochila azul grande', en: 'Noel from behind, walking down the street with a big blue backpack' }, encuadre: '50% 27%' },
    ],
    [
      { archivo: 'amigos.webp', pie: { es: 'La Rioja, 2026', en: 'La Rioja, Spain, 2026' }, texto: { es: 'Noel y sus amigos abrazados y riendo, de noche', en: 'Noel and his friends hugging and laughing at night' }, encuadre: '50% 70%' },
      { archivo: 'fontana.webp', pie: { es: 'Fontana di Trevi, Roma, 2025', en: 'Trevi Fountain, Rome, 2025' }, texto: { es: 'Noel de espaldas, mirando la Fontana di Trevi de noche', en: 'Noel from behind, looking at the Trevi Fountain at night' }, encuadre: '50% 60%' },
      { archivo: 'pandas-rojos.webp', pie: 'Chengdu, China, 2026', texto: { es: 'Dos pandas rojos, uno en el suelo y otro bajando de un árbol', en: 'Two red pandas, one on the ground and one climbing down a tree' }, encuadre: '50% 60%' },
      { archivo: 'hotpot.webp', pie: 'Chengdu, China, 2026', texto: { es: 'Una olla de hot pot con dos caldos, rodeada de platos de carne y verdura', en: 'A hot pot with two broths, surrounded by plates of meat and vegetables' } },
      { archivo: 'atardecer.webp', pie: { es: 'Puente Sant’Angelo, Roma, 2025', en: 'Ponte Sant’Angelo, Rome, 2025' }, texto: { es: 'Noel en un puente al atardecer, con una cúpula al fondo', en: 'Noel on a bridge at sunset, with a dome in the background' }, encuadre: '50% 100%' },
      { archivo: 'puente.webp', pie: 'Chengdu, China, 2026', texto: { es: 'Un puente iluminado que se refleja en el río, de noche', en: 'A bridge lit up at night, reflected in the river' }, encuadre: '90% 50%' },
    ],
  ],

  // Música. El ID no se ve en pantalla.
  discordId: '584690539807506453',
  ciudad: {
    nombre: 'Logroño',
    latitud: 42.465,
    longitud: -2.4456,
    zona: 'Europe/Madrid',
  },
};
