import type { Section } from "./types";

/** Secciones adicionales que se añaden al final del cuerpo (antes de las preguntas frecuentes) de páginas que necesitaban más fondo. */
export const EXTRA: Record<string, Section[]> = {
  "es:home": [
    {
      h: "Cómo está organizada la web",
      p: [
        "La web se ordena en cuatro temas, cada uno con sus subtemas y sus guías: [cuchillos](/cuchillos), [equipo de bushcraft](/equipamiento-bushcraft), [equipo de acampada](/equipamiento-acampada) y [consejos de bushcraft](/consejos-bushcraft). Cada guía es larga y práctica, con criterios claros, errores habituales, preguntas frecuentes y un resumen para llevar. Los [directorios de material](/equipo) explican modelos concretos y las [herramientas](/herramientas) resuelven dudas puntuales en tu navegador.",
        "Todo sigue una regla: los datos de fabricante llevan fecha, la normativa se cita y no se presenta como probado lo que no lo está. Puedes leer el detalle en [Sobre la web](/sobre).",
      ],
    },
  ],
  "es:tools": [
    {
      h: "Qué pasa con las normas cuando usas una herramienta",
      p: [
        "Dos de las herramientas tocan temas regulados. El comprobador de navajas se basa en el Reglamento de Armas, y el selector de cuchillo propone longitudes de hoja que conviene contrastar con ese mismo reglamento. Ninguna sustituye al texto oficial ni al asesoramiento de un profesional, y todas indican sus límites en su propia página. Si una norma cambia, la guía correspondiente y la herramienta se actualizan juntas, con la fecha de consulta visible.",
      ],
    },
  ],
  "es:downloads": [
    {
      h: "Por qué papel y no solo pantalla",
      p: [
        "En el monte la cobertura falla, la batería se acaba y una pantalla con sol es difícil de leer. Una hoja impresa no necesita nada de eso. Por eso las fichas son PDF sencillos, en blanco y negro y con casillas para marcar: se imprimen en cualquier impresora, se pliegan en el bolsillo de la mochila y se pueden rellenar con un lápiz aunque llueva.",
        "También sirven para algo menos obvio: escribir las cosas obliga a pensarlas. Rellenar la ficha de salida y emergencia antes de salir, con la ruta, la hora prevista de vuelta y los contactos, es un ejercicio de planificación además de un aviso para quien se queda en casa. Y revisar la lista de mochila después de cada salida convierte la experiencia en un equipo mejor ajustado.",
      ],
    },
  ],
  "es:ebooks": [
    {
      h: "Cómo elegir entre los dos ebooks",
      p: [
        "Si ya has empezado y tu cuello de botella es el filo, el [Manual de afilado de cuchillos](/ebooks/manual-de-afilado) es el más útil: el método, las piedras y los aceros en un orden pensado para practicar. Si estás en el principio de todo y quieres un camino ordenado, [Bushcraft desde cero](/ebooks/bushcraft-desde-cero) te lleva de la idea general al material, las técnicas básicas y la seguridad. Los dos tienen una muestra gratuita, y los dos se apoyan en guías que puedes leer sin coste en la web.",
        "Ninguno pretende sustituir la práctica ni un curso presencial. Son un orden de lectura y un formato cómodo, con la misma información verificada que el resto del sitio y con las mismas advertencias: lo que publicamos es divulgativo, y ante una urgencia hay que llamar al 112.",
      ],
    },
    {
      h: "Qué no encontrarás",
      ul: [
        "Contenido distinto al de las guías: el ebook es un orden y un formato, no un secreto.",
        "Promesas de resultados: aprender a afilar o a hacer fuego lleva práctica, y ningún libro la sustituye.",
        "Reseñas inventadas ni valoraciones de productos: aplican las mismas reglas que en el resto de la web.",
      ],
    },
  ],
  "es:sub:consejos-bushcraft/iniciacion": [
    {
      h: "Errores que se repiten al empezar",
      ul: [
        "Gastar mucho antes de saber qué se necesita.",
        "Saltarse la ropa y el abrigo para ir directo al fuego y a las herramientas.",
        "Practicar técnicas difíciles en el monte antes de ensayarlas cerca de casa.",
        "Ignorar las normas de fuego y acampada de la zona.",
        "Salir sin avisar de la ruta ni de la hora de vuelta.",
      ],
    },
  ],
  "es:sub:consejos-bushcraft/seguridad": [
    {
      h: "Qué incluye cada guía, en una frase",
      ul: [
        "El botiquín cubre qué llevar, cómo actuar, problemas frecuentes (heridas, esguinces, ampollas, picaduras, hipotermia y golpe de calor), prevención, formación y cuándo llamar al 112.",
        "El kit de supervivencia cubre qué incluir, cómo priorizar con la regla de los tres, qué contenedor usar, el peso y los errores habituales.",
        "Ambas insisten en lo mismo: la mejor emergencia es la que se evita, con planificación, abrigo, agua y una ruta comunicada.",
      ],
    },
  ],
  "es:sub:cuchillos/normativa": [
    {
      h: "Qué cubre la guía y qué queda fuera",
      p: [
        "La guía de normativa trata la tenencia, el porte y el transporte de cuchillos y navajas en España: al monte, en el coche y en avión, con las sanciones que puede acarrear incumplirlo. Queda fuera lo que depende de cada caso, como una ordenanza municipal, la regulación de un espacio natural concreto, las normas de otro país o el criterio de unos agentes ante una situación determinada. Para eso están las fuentes oficiales y, si la duda es seria, un profesional del derecho.",
      ],
    },
  ],
  "es:sub:equipamiento-acampada/hornillos": [
    {
      h: "Un ejemplo de planificación de combustible",
      p: [
        "Calcular el combustible con margen evita quedarse sin comida caliente. El método es sencillo: estima cuántas veces vas a hervir agua al día, multiplícalo por los días y añade un margen. Las cifras reales dependen del hornillo, del viento y de la temperatura, por lo que conviene hacer una prueba en casa antes de la salida y apuntar el resultado.",
      ],
    },
  ],
  "es:sub:equipamiento-acampada/sacos": [
    {
      h: "Errores frecuentes al elegir saco",
      ul: [
        "Mirar la temperatura extrema en vez de la de confort.",
        "Olvidar la esterilla, que aporta tanto aislamiento como el relleno.",
        "Comprar un saco de plumón y llevarlo sin protección contra la humedad.",
        "Guardar el saco comprimido durante meses, lo que reduce su capacidad de aislar.",
      ],
    },
  ],
  "es:sub:equipamiento-acampada/tiendas": [
    {
      h: "Montaje: tres comprobaciones",
      ol: [
        "Elige un emplazamiento plano, sin piedras ni raíces y sin riesgos del terreno, como cauces secos o ramas muertas.",
        "Monta con la puerta a favor de la dirección del viento y tensa el doble techo para que no toque el interior.",
        "Revisa la tienda tras la primera hora: las estacas ceden y los tejidos se asientan.",
      ],
    },
  ],
  "es:sub:equipamiento-bushcraft/agua": [
    {
      h: "Una rutina de agua para cada salida",
      ol: [
        "Antes de salir, identifica las fuentes de la ruta y su fiabilidad.",
        "Calcula cuánta agua llevarás desde el principio y cuál tratarás en el camino.",
        "Lleva dos métodos de tratamiento, por si falla uno.",
        "Separa el agua tratada de la que no lo está y rotula los recipientes.",
        "Al volver, limpia y seca el filtro y los recipientes.",
      ],
    },
  ],
  "es:sub:equipamiento-bushcraft/hachas-y-sierras": [
    {
      h: "Mantenimiento mínimo",
      p: [
        "Una sierra plegable necesita poco: limpiar la hoja de resina y cambiarla cuando los dientes se desgasten. Un hacha pide más atención: mantener el filo y el mango, evitar que la cabeza se afloje y guardarla con funda. Revisar ambas antes de cada temporada forma parte de la seguridad.",
      ],
    },
  ],
  "es:sub:equipamiento-bushcraft/fuego": [
    {
      h: "Cómo organizar un kit de fuego",
      ul: [
        "Un mechero como método principal, guardado en una bolsa estanca.",
        "Cerillas de tormenta o de seguridad como segundo método.",
        "Un ferrocerio con su rascador como tercer método.",
        "Yesca seca y de reserva: algodón con vaselina, hilo de yute o corteza fina.",
        "Todo junto en un contenedor pequeño, siempre en el mismo bolsillo de la mochila.",
      ],
      p: [
        "Este tipo de kit pesa poco y ocupa menos que una barra de pan. Lo que importa es que lo tengas ordenado y que lo hayas usado antes de necesitarlo.",
      ],
    },
  ],
  "es:dir:hamacas-y-tarps": [
    {
      h: "Un consejo antes de comprar",
      p: [
        "Compra primero lo que te falta para dormir bien, no la hamaca más llamativa. Sin aislamiento inferior, la mejor hamaca del mundo se convierte en una noche de frío. Y sin tarp, una noche de lluvia acaba con la paciencia.",
      ],
    },
  ],
  "es:dir:sacos-de-dormir": [
    {
      h: "Qué esperar de una lista de modelos",
      p: [
        "La lista incluye un saco con relleno sintético, uno de plumón y una esterilla plegable, lo que permite comparar enfoques distintos. Mira la ficha de cada uno para saber qué es, para quién encaja y qué comprobar antes de decidir, y recuerda que la temperatura de confort manda sobre las otras.",
      ],
    },
  ],
  "es:dir:tiendas-de-campana": [
    {
      h: "Dos cosas que se descubren tarde",
      ul: [
        "Las plazas anunciadas suelen ser justas: con equipo dentro, una de dos plazas es una tienda para una persona.",
        "Un doble techo bien ventilado importa más que una columna de agua muy alta para evitar la condensación.",
      ],
    },
  ],
  "es:dir:filtros-de-agua": [
    {
      h: "Mantenimiento y vida útil",
      p: [
        "Un filtro es un consumible. Cada fabricante indica qué volumen puede tratar y cómo limpiarlo, y la limpieza regular alarga su vida. Si se obstruye o se daña, deja de proteger sin avisar, y por eso conviene llevar siempre un método de reserva: pastillas desinfectantes o la posibilidad de hervir el agua.",
      ],
    },
    {
      h: "Antes de comprar",
      ul: [
        "Pregúntate si lo usarás en la salida habitual o solo en emergencias.",
        "Decide si prefieres un filtro de pajita, de bolsa o de botella.",
        "Comprueba qué dice el fabricante que elimina el filtro y qué no, y qué datos no publica.",
      ],
    },
  ],
  "es:dir:material-de-fuego": [
    {
      h: "Práctica antes de comprar más",
      p: [
        "Con un ferrocerio y cerillas se puede hacer mucho, pero solo si has practicado. Saca la chispa con la varilla quieta, prepara yesca fina y seca y repítelo hasta que sea automático. Después, ensáyalo con viento y con humedad. Un kit sencillo y practicado vale más que uno completo sin usar.",
      ],
    },
  ],
  "es:ebook:manual-de-afilado": [
    {
      h: "Qué no es este manual",
      p: [
        "No es una guía para hacer un cuchillo, ni una formación en cuchillería. Es un manual para mantener bien los cuchillos que ya tienes: aprender el ángulo, formar y eliminar la rebaba, escoger piedras y entender qué esperar de cada acero. Y, como todo en la web, cita sus fuentes y evita prometer lo que depende de la práctica.",
      ],
    },
  ],
  "es:ebook:bushcraft-desde-cero": [
    {
      h: "Cómo encaja con el resto del sitio",
      p: [
        "Cada capítulo corresponde a una guía de la web, que puedes consultar para más detalle o para actualizaciones. El ebook es la versión ordenada y sin conexión; la web es el lugar donde se actualizan las guías, con fecha visible. Si prefieres leerlo directamente, empieza por [Bushcraft para principiantes](/consejos-bushcraft/iniciacion/bushcraft-para-principiantes).",
      ],
    },
  ],

  "en:guides": [
    {
      h: "Reading tips",
      p: [
        "Each guide ends with a plain take-away summary and a list of frequently asked questions, which are useful when you want a quick answer. For the full picture, read the guides in the order above and practise what each one explains before moving on. Dates of the latest review are shown on each page.",
      ],
    },
  ],
  "en:tools": [
    {
      h: "When a rule changes",
      p: [
        "Two of the tools touch regulated subjects: the knife law checker relies on Spain's Weapons Regulation, and the knife selector suggests blade lengths that should be checked against it. Neither replaces the official text or professional advice. If a rule changes, the guide and the tool are updated together, with the date of consultation visible on the page.",
      ],
    },
    {
      h: "Use them together with the guides",
      p: [
        "A tool answers one narrow question. The guides give the reasons behind the answer. If the knife selector suggests a fixed blade of a certain length, the knife guide explains why; if the angle calculator gives a height, the sharpening guide explains what to do with it.",
      ],
    },
  ],
  "en:downloads": [
    {
      h: "Why paper still helps",
      p: [
        "In the mountains signal fails, batteries run out and a screen in sunlight is hard to read. A printed sheet needs none of that. That is why the downloads are plain PDFs in black and white with tick boxes: they print on any printer, fold into a pack pocket and can be filled in with a pencil even in the rain.",
        "Writing things down forces you to think about them. Filling in the trip sheet before you leave, with the route, the expected return time and the contacts, is a planning exercise as well as a warning for whoever stays at home.",
      ],
    },
  ],
  "en:hub:cuchillos": [
    {
      h: "Where to go next",
      p: [
        "If you are choosing a first knife, read the [bushcraft knife guide](/en/knives/bushcraft/how-to-choose-a-bushcraft-knife) and try the [knife selector](/en/tools/knife-selector). If you already own one, learn to keep it sharp with the [sharpening guide](/en/knives/sharpening/how-to-sharpen-a-knife). The Spanish [knives hub](/cuchillos) has more, on survival knives, folding knives, kitchen knives and the law.",
      ],
    },
  ],
  "en:hub:consejos-bushcraft": [
    {
      h: "Where to go next",
      p: [
        "Start with the [beginner's guide](/en/bushcraft-tips/getting-started/bushcraft-for-beginners). When you are ready for tools, read how to [choose a bushcraft knife](/en/knives/bushcraft/how-to-choose-a-bushcraft-knife) and how to [sharpen it](/en/knives/sharpening/how-to-sharpen-a-knife). The [pack weight tool](/en/tools/pack-weight) helps you keep your first kit sensible.",
      ],
    },
    {
      h: "What the full plan looks like",
      p: [
        "The beginner's guide proposes a calendar for the first year. In the first months you practise basics at home and on day outings; later you spend a first short night out, add fire where it is allowed and widen your range. The point is gradual: each skill makes the next one safer.",
      ],
    },
  ],
  "en:sub:cuchillos/bushcraft-y-monte": [
    {
      h: "Questions to ask yourself",
      ul: [
        "What will you do with the knife: carve, prepare tinder, split small logs, cook?",
        "Will you baton? If so, you need a full tang.",
        "How much maintenance will you really do? That decides carbon or stainless.",
        "Is the sheath secure enough that the knife stays put when you bend over?",
        "Is the knife legal to carry for the activity you have in mind?",
      ],
    },
    {
      h: "Budget",
      p: [
        "The guide's advice on budget is practical: a modest, well-made fixed blade, properly sharpened and cared for, does the job. Spend more only when you know what you are missing, and learn to sharpen first. Many beginners overspend on steel and underspend on technique.",
      ],
    },
  ],
  "en:sub:cuchillos/aceros-y-afilado": [
    {
      h: "Steel in four short ideas",
      ul: [
        "Steel is iron with carbon and other elements; heat treatment matters as much as the recipe.",
        "There is a trade-off between edge retention, ease of sharpening, toughness and corrosion resistance.",
        "Carbon steels sharpen easily and rust; stainless steels need less care.",
        "Powder steels hold an edge longer, at the price of a harder sharpening.",
      ],
    },
    {
      h: "Keep a log",
      p: [
        "Note the angle, stones and result each time you sharpen a knife. After a few rounds, you will know which grit and which pressure suit each of your knives. The free [sharpening log](/en/downloads) is a printable sheet made for exactly that.",
      ],
    },
  ],
  "en:sub:consejos-bushcraft/iniciacion": [
    {
      h: "Common beginner mistakes",
      ul: [
        "Spending heavily before knowing what you need.",
        "Skipping clothing and warmth to go straight to fire and tools.",
        "Practising difficult techniques in the field before rehearsing them near home.",
        "Ignoring local rules on fire and camping.",
        "Heading out without telling anyone your route and return time.",
      ],
    },
    {
      h: "Your first night out",
      p: [
        "The guide dedicates a full section to the first night: choose a place close to home, take a simple kit, set up before dark, keep a way back and review afterwards. A short and nearby first night teaches more than an ambitious one that goes wrong.",
      ],
    },
    {
      h: "Where to learn more",
      p: [
        "The guide closes with books, courses and clubs. Learning with others shortens the path and makes it safer. Read the next guide in the series, [how to choose a bushcraft knife](/en/knives/bushcraft/how-to-choose-a-bushcraft-knife), once you have tried the basics.",
      ],
    },
  ],
  "en:tool:knife-selector": [
    {
      h: "An example",
      p: [
        "Say you want to carve and you are a beginner who often works in damp conditions. The selector would suggest a fixed knife with a blade of 80 to 110 mm, a thickness of 2.5 to 3.5 mm and stainless steel, since damp conditions come first. If the answers were hiking, dry and experienced, it would suggest a folding knife with a 60 to 90 mm blade in stainless steel.",
      ],
    },
  ],
  "en:tool:sharpening-angle": [
    {
      h: "Practical tips",
      ul: [
        "Use a stable stack of coins or a cut piece of wood as the spacer.",
        "Check the angle by eye every few strokes; the hand tends to drift.",
        "Mark the edge with a felt-tip pen and see where the stone removes the ink.",
        "Keep your wrists locked and move from the shoulders.",
      ],
    },
  ],
  "en:tool:knife-checker": [
    {
      h: "Why the regulation matters before you buy",
      p: [
        "A knife that is perfectly good in another country can be a prohibited item in Spain, and buying it online does not change that. Checking the type, the blade length and the number of edges before you order takes a minute and avoids a seized knife or a penalty.",
      ],
    },
  ],
  "en:tool:pack-weight": [
    {
      h: "A tip on measuring",
      p: [
        "Weigh the items yourself, with the case or sheath they will travel in. A published figure often leaves out accessories, and small differences add up over a whole list.",
      ],
    },
  ],
};
