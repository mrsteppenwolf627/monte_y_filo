import type { EditorialMap, Section } from "./types";

/** Cierre común y corto de cada directorio: qué es y qué no es. El resto de cada texto es propio de la categoría. */
const trabajo = (guia: string, ruta: string): Section => ({
  h: "Cómo trabajamos esta lista",
  p: [
    `Los modelos de arriba no son una clasificación ni el resultado de una prueba nuestra. Cuando existe ficha, los datos proceden de la página del fabricante, con la fecha de consulta a la vista, y lo que el fabricante no publica se indica como no publicado. Los enlaces de compra abren la búsqueda del modelo en Amazon y son de afiliación, sin coste extra para ti (más en la [página de afiliación](/afiliados)). Para decidir qué necesitas antes de mirar modelos, lee la [${guia}](${ruta}).`,
  ],
});

/** Directorios de modelos (español): la página transaccional de cada categoría, con criterios para comparar y errores que evitar. */
export const DIRS: EditorialMap = {
  "es:dir:cuchillos-de-bushcraft": {
    sections: [
      {
        h: "Qué comparar en un cuchillo de bushcraft",
        p: [
          "Todos los cuchillos de esta lista son de hoja fija y están pensados para trabajo de campamento, pero se diferencian en cosas que se notan al usarlos: el grosor y la longitud de la hoja, el tipo de bisel, si la espiga llega hasta el final del mango y qué acero montan. La [guía para elegir un cuchillo de bushcraft](/cuchillos/bushcraft-y-monte/cuchillo-bushcraft-como-elegirlo) recomienda una hoja de unos 9 a 11 cm, un grosor de 3 a 4 mm, lomo recto a 90 grados y un bisel scandi o convexo.",
          "La espiga completa solo es imprescindible si vas a golpear el lomo con un palo para partir leña fina. Para tallar, preparar yesca y trabajar madera, un cuchillo más ligero y con buen filo es suficiente.",
        ],
      },
      {
        h: "Errores frecuentes al comprar",
        ul: [
          "Comprar por el aspecto táctico y no por la geometría: una hoja demasiado gruesa o con un bisel complicado se afila peor y talla peor.",
          "No mirar qué versión del acero se compra: dentro de una misma gama puede haber versiones de carbono e inoxidables con comportamientos distintos.",
          "Olvidar la funda: debe sujetar bien el cuchillo boca abajo y no soltarlo al agacharte.",
          "Gastar en acero antes de aprender a afilar: un filo bien formado supera a un acero caro mal afilado.",
          "Dar por hecho que cualquier cuchillo se puede llevar a cualquier sitio: el porte tiene su propia norma, explicada en la [guía de normativa](/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley).",
        ],
      },
      trabajo("guía de cuchillos de bushcraft", "/cuchillos/bushcraft-y-monte/cuchillo-bushcraft-como-elegirlo"),
    ],
    faq: [
      { q: "¿Cuánto debe medir la hoja de un cuchillo de bushcraft?", a: "Unos 9 a 11 cm facilitan controlar la talla y el trabajo fino. Cuchillos más largos sirven para otras tareas pero cuestan más de manejar." },
      { q: "¿Carbono o inoxidable para bushcraft?", a: "El carbono se afila fácil y se oxida si no lo secas; el inoxidable pide menos mantenimiento. Elige según los cuidados que vayas a dar." },
      { q: "¿Los modelos de la lista están probados?", a: "No. Explicamos para quién encaja cada uno y qué comprobar, sin pruebas inventadas ni valoraciones." },
    ],
  },

  "es:dir:cuchillos-de-supervivencia": {
    sections: [
      {
        h: "Comprar un cuchillo de supervivencia: tres filtros previos",
        p: [
          "Antes de comparar modelos, aplica tres filtros que descartan mucho de lo que se anuncia como «de supervivencia». El primero, que la hoja sea fija y de espiga completa. El segundo, que tenga un solo filo: un puñal de doble filo está prohibido en España. El tercero, que la funda sea segura y se pueda fijar al equipo. Con esos tres filtros, la lista se reduce bastante, y lo que queda se compara por grosor, acero y comodidad en la mano.",
        ],
      },
      {
        h: "Robustez frente a finura",
        p: [
          "En esta categoría pesa más la robustez que la finura de corte. La [guía del cuchillo de supervivencia](/cuchillos/supervivencia/cuchillo-de-supervivencia) habla de una hoja de 10 a 13 cm y un grosor de unos 4 mm, lo bastante robusta para partir leña fina y lo bastante manejable para tallar. Si un modelo es más grande o más grueso de lo que vas a usar, estás cargando con peso sin ganar prestaciones.",
        ],
      },
      {
        h: "Lo que no aporta",
        ul: [
          "Mangos huecos con compartimento: debilitan el cuchillo y el contenido suele ser de baja calidad.",
          "Sierras en el lomo y brújulas en el pomo: añaden puntos débiles sin dar prestaciones reales.",
          "Hojas de doble filo: además de innecesarias, pueden ser ilegales.",
        ],
      },
      {
        h: "El cuchillo no es el kit",
        p: [
          "Un cuchillo, por bueno que sea, no sustituye una preparación. El [kit de supervivencia para el monte](/consejos-bushcraft/seguridad/kit-de-supervivencia) explica cómo combinar varias herramientas en lugar de pedirle todo a una. Y las normas de porte siguen aplicando: guárdalo en la mochila y llévalo solo para una actividad que lo justifique.",
        ],
      },
      trabajo("guía del cuchillo de supervivencia", "/cuchillos/supervivencia/cuchillo-de-supervivencia"),
    ],
    faq: [
      { q: "¿Qué debe tener un cuchillo de supervivencia?", a: "Hoja fija, espiga completa y un solo filo, con acero tenaz y fácil de afilar y una funda segura." },
      { q: "¿Sirve un cuchillo con sierra en el lomo?", a: "La guía lo considera un añadido que suele sobrar: resuelves mejor el corte de ramas con una sierra plegable." },
      { q: "¿Es legal un cuchillo de doble filo?", a: "Los puñales están prohibidos y un cuchillo de dos filos puede encajar en esa definición; por eso se recomienda un solo filo. La [guía de normativa](/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley) cita el artículo." },
    ],
  },

  "es:dir:navajas": {
    sections: [
      {
        h: "Navajas y multiusos: cómo filtrar la lista",
        p: [
          "La lista reúne navajas plegables y multiherramientas, y la primera pregunta para filtrarla es de legalidad: las navajas automáticas están prohibidas con cualquier medida y las de apertura manual no pueden superar los 11 cm de hoja, medidos desde el tope del mango. El [comprobador de navajas y cuchillos](/herramientas/comprobador-de-navaja) te permite aplicarlo a un tipo concreto antes de comprar.",
          "Superado ese filtro, la [guía de navajas para senderismo](/cuchillos/navajas/navaja-para-senderismo) recomienda una hoja de 6 a 9 cm con cierre y distingue entre navaja suiza, navaja tradicional y multiherramienta. Cada una tiene un uso: la suiza reúne muchas funciones en poco volumen, la tradicional ofrece una hoja sencilla y fácil de afilar, y la multiherramienta resuelve reparaciones con alicates.",
        ],
      },
      {
        h: "Qué mirar en cada ficha",
        ul: [
          "La longitud de la hoja, con el límite legal en mente.",
          "El tipo de acero: si es de carbono, pide secado y aceite; si es inoxidable, menos mantenimiento.",
          "El sistema de cierre o bloqueo y cómo se maneja con guantes o con las manos mojadas.",
          "El peso y el tamaño en la mochila o el bolsillo.",
          "Qué herramientas adicionales trae y si las usarás de verdad.",
        ],
      },
      {
        h: "Un complemento, no un sustituto",
        p: [
          "Si practicas bushcraft, una navaja complementa a un cuchillo fijo y a una sierra, pero no los sustituye. Llévala cerrada y guardada en la mochila y no la lleves donde no tenga justificación.",
        ],
      },
      trabajo("guía de navajas para senderismo", "/cuchillos/navajas/navaja-para-senderismo"),
    ],
    faq: [
      { q: "¿Qué navaja es legal en España?", a: "Las de apertura manual con hoja de hasta 11 cm medidos desde el tope del mango. Las automáticas están prohibidas." },
      { q: "¿Navaja suiza o multiherramienta?", a: "La suiza prioriza el volumen mínimo y la versatilidad; la multiherramienta, la reparación con alicates, a costa de más peso." },
      { q: "¿Cuántos centímetros de hoja bastan para senderismo?", a: "Entre 6 y 9 cm cubren casi todas las necesidades según la guía." },
    ],
  },

  "es:dir:cuchillos-de-cocina": {
    sections: [
      {
        h: "Comprar cuchillos de cocina: empieza por tres",
        p: [
          "Antes de mirar juegos de diez piezas, recuerda la idea central de la [guía de cuchillos de cocina](/cuchillos/cocina/cuchillos-de-cocina): tres cuchillos bien elegidos (cocinero, puntilla y pan) cubren casi todo. La lista que sigue incluye un cuchillo de cocinero, un santoku, un jamonero y un juego, y sirve para comparar enfoques distintos, no para llenar el cajón.",
        ],
      },
      {
        h: "Criterios que importan más que la marca",
        ul: [
          "**Mango cómodo** antes que un juego grande: un cuchillo que se siente bien en la mano se usa y se afila más.",
          "**Un acero que puedas afilar**: es el factor que decide cuánto tiempo estará bien.",
          "**Equilibrio**: un cuchillo bien equilibrado cansa menos la muñeca.",
          "**Uso previsto**: el cuchillo de cocinero es el generalista; el jamonero tiene una hoja larga y flexible para un trabajo concreto, y el japonés (santoku, gyuto, nakiri) privilegia un filo fino.",
        ],
      },
      {
        h: "Cuidado: lo que alarga la vida",
        p: [
          "No los metas en el lavavajillas. Lávalos a mano, sécalos enseguida y guárdalos con protección. Usa tablas amables con el filo y evita huesos y congelados, sobre todo en los filos finos. Si el cuchillo es japonés, [la guía del cuchillo japonés](/cuchillos/cocina/cuchillo-japones) explica cómo afilarlo con piedras de agua, y la de [cuchillo jamonero](/cuchillos/cocina/cuchillo-jamonero) cómo mantener el filo largo y flexible.",
        ],
      },
      trabajo("guía de cuchillos de cocina", "/cuchillos/cocina/cuchillos-de-cocina"),
    ],
    faq: [
      { q: "¿Qué cuchillos de cocina comprar primero?", a: "Cocinero, puntilla y pan. Con esos tres cubres casi todo; el resto, según lo que cocines." },
      { q: "¿Un santoku sustituye al cuchillo de cocinero?", a: "Es una alternativa de origen japonés para cortar, picar y laminar; la elección depende de la mano y del estilo de corte." },
      { q: "¿Merece la pena un juego completo?", a: "Solo si usarás todas las piezas. Muchas veces conviene comprar pocos cuchillos y buenos." },
    ],
  },

  "es:dir:piedras-y-afiladores": {
    sections: [
      {
        h: "Qué piedra comprar y qué evitar",
        p: [
          "Afilar es retirar metal con un abrasivo hasta formar un borde nuevo, y la piedra es la herramienta que lo hace. Una piedra media y una fina cubren casi todos los usos, según la [guía de piedras de afilar](/cuchillos/aceros-y-afilado/piedras-de-afilar). Para empezar, las notas de esta lista sugieren un grano medio de alrededor de 1000 y un asentador para acabar el filo. El grano grueso solo hace falta para reparar mellas o filos muy romos.",
        ],
      },
      {
        h: "Piedra, afilador guiado o asentador",
        ul: [
          "**Piedra de agua con dos granos**: versátil, exige práctica con el ángulo.",
          "**Afilador guiado**: mantiene un ángulo fijo, útil si te cuesta pulso; consulta la ficha concreta.",
          "**Asentador de cuero**: termina el filo y lo mantiene entre afilados; no sustituye al afilado.",
          "**Chaira**: endereza el filo, no lo rehace.",
        ],
      },
      {
        h: "Antes de comprar, aprende el método",
        p: [
          "El método de afilado se explica paso a paso en la [guía de afilado con piedra](/cuchillos/aceros-y-afilado/como-afilar-un-cuchillo): formar una rebaba en toda la arista y eliminarla, con un ángulo constante. La [calculadora de ángulo](/herramientas/angulo-de-afilado) te ayuda a trasladar un ángulo a una referencia visual. Y recuerda aplanar la piedra y cuidarla según su lubricante.",
        ],
      },
      trabajo("guía de afilado con piedra", "/cuchillos/aceros-y-afilado/como-afilar-un-cuchillo"),
    ],
    faq: [
      { q: "¿Qué grano necesito para empezar?", a: "Un grano medio (alrededor de 1000) y, si quieres acabar, uno fino. El grueso solo para reparar." },
      { q: "¿Sirve un afilador guiado?", a: "Mantiene el ángulo, pero tiene limitaciones según el cuchillo. Revisa la ficha del modelo." },
      { q: "¿Qué hace la chaira?", a: "Endereza el filo; no lo rehace. Para eso se necesita piedra." },
    ],
  },

  "es:dir:mochilas-de-montana": {
    sections: [
      {
        h: "Comprar una mochila de montaña: capacidad, ajuste y carga",
        p: [
          "La lista incluye mochilas de distintos tamaños y estilos. Para elegir, la [guía de la mochila de montaña](/equipamiento-bushcraft/mochilas/lista-mochila-de-montana) sugiere de 20 a 30 litros para una jornada de senderismo, y las referencias de esta lista apuntan a 20 a 30 litros para un día y de 40 a 60 litros con noche fuera. Más capacidad no es mejor: una mochila grande se llena y pesa.",
        ],
      },
      {
        h: "Lo que importa más que el volumen",
        ul: [
          "**Ajuste a tu espalda**: la longitud de espalda y la forma de las correas condicionan la comodidad más que los litros.",
          "**Cinturón que apoye el peso en la cadera**: reparte la carga.",
          "**Acceso y bolsillos**: si puedes alcanzar agua y capa impermeable sin vaciarla.",
          "**Peso en vacío**: cuenta si vas a cargarla caminando.",
          "**Tipo**: una mochila técnica de senderismo no es lo mismo que una táctica; mira para qué se diseñó.",
        ],
      },
      {
        h: "Prueba con carga",
        p: [
          "Si puedes, pruébala con peso en la tienda y ajusta cinturón, tirantes y esternón antes de decidir. En casa, la herramienta de [peso de mochila](/herramientas/peso-de-mochila) te ayuda a saber cuánto vas a llevar de verdad, y de ahí cuántos litros necesitas.",
        ],
      },
      trabajo("guía de la mochila de montaña", "/equipamiento-bushcraft/mochilas/lista-mochila-de-montana"),
    ],
    faq: [
      { q: "¿Qué tamaño de mochila para un día?", a: "De 20 a 30 litros suelen bastar para una jornada de senderismo." },
      { q: "¿Y para una noche fuera?", a: "De 40 a 60 litros, según el saco, la esterilla y el refugio." },
      { q: "¿Cómo sé si me queda bien?", a: "Pruébala con peso: el cinturón debe apoyar la carga en la cadera y los tirantes no deben clavarse." },
    ],
  },

  "es:dir:hachas-y-sierras": {
    sections: [
      {
        h: "Hacha, hacha pequeña o sierra plegable",
        p: [
          "En esta lista conviven herramientas con riesgos y usos muy distintos. Antes de comparar, decide si necesitas un hacha: la [guía de hacha o sierra plegable](/equipamiento-bushcraft/hachas-y-sierras/hacha-bushcraft) concluye que, para la mayoría de salidas, una sierra plegable es más ligera y más segura, y que el hacha solo compensa con madera gruesa y capacidad de carga.",
        ],
      },
      {
        h: "Qué mirar según la herramienta",
        ul: [
          "**Sierra plegable**: la longitud de la hoja, el tipo de dientes, el sistema de bloqueo y que se pueda cambiar la hoja.",
          "**Hacha pequeña**: una cabeza de calidad, un mango de veta recta y un peso que puedas manejar con control.",
          "**Funda**: el filo siempre cubierto cuando no se usa.",
          "**Espacio libre**: un hacha pequeña solo se usa con sitio libre alrededor.",
        ],
      },
      {
        h: "Normas y entorno",
        p: [
          "Corta únicamente donde esté permitido: en muchos lugares recoger y cortar leña está regulado, y los árboles vivos se respetan. Consulta la normativa de la zona antes de salir.",
        ],
      },
      trabajo("guía de hacha o sierra", "/equipamiento-bushcraft/hachas-y-sierras/hacha-bushcraft"),
    ],
    faq: [
      { q: "¿Hacha o sierra para un fin de semana?", a: "Para la mayoría de usos, sierra plegable: menos peso y menos riesgo." },
      { q: "¿Qué hace falta para usar un hacha con seguridad?", a: "Un tocón estable, el círculo de seguridad despejado, la postura correcta y la hoja con funda al terminar." },
      { q: "¿Se puede cortar leña en cualquier sitio?", a: "No. Depende de la normativa de cada zona." },
    ],
  },

  "es:dir:material-de-fuego": {
    sections: [
      {
        h: "Comprar ferrocerio y cerillas de tormenta: qué comprobar",
        p: [
          "Esta lista se centra en dos productos de encendido de reserva: el ferrocerio y las cerillas de tormenta. Ninguno sustituye al mechero como método principal, que es lo que sugieren las notas de la lista: un mechero como método principal y un ferrocerio o cerillas de reserva, con yesca seca en bolsa estanca. La [guía de ferrocerio](/consejos-bushcraft/fuego-y-refugio/pedernal-ferrocerio) recomienda una varilla de tamaño medio o grueso y un rascador adecuado.",
        ],
      },
      {
        h: "Ferrocerio: lo que conviene saber",
        ul: [
          "Da chispas; el fuego lo preparas tú, con yesca fina y seca y un nido bien armado.",
          "Raspa la capa de una varilla nueva antes del primer uso.",
          "Practica con la varilla quieta y moviendo el rascador.",
          "Protégelo del viento, la humedad y el suelo mojado al encender.",
        ],
      },
      {
        h: "Cerillas de tormenta",
        p: [
          "Están pensadas para encender con viento y humedad, pero no son infalibles. Guárdalas en un contenedor estanco y piensa en ellas como respaldo del mechero, no como sustituto.",
        ],
      },
      {
        h: "Primero, si puedes encender",
        p: [
          "Ningún material sirve si el fuego no está permitido. Comprueba la normativa de la zona y la época antes de encender, y recuerda que el hornillo suele ser la primera opción. Los métodos alternativos están en la guía de [hacer fuego sin mechero](/consejos-bushcraft/fuego-y-refugio/hacer-fuego-sin-mechero).",
        ],
      },
      trabajo("guía de ferrocerio", "/consejos-bushcraft/fuego-y-refugio/pedernal-ferrocerio"),
    ],
    faq: [
      { q: "¿Cuántos métodos de fuego llevo?", a: "Tres: mechero, cerillas y ferrocerio." },
      { q: "¿El ferrocerio funciona mojado?", a: "Da chispas aunque esté húmedo, pero la yesca debe estar seca; es lo que decide el resultado." },
      { q: "¿Sirven las cerillas de tormenta con lluvia?", a: "Están diseñadas para condiciones adversas, pero conviene protegerlas y practicar con ellas." },
    ],
  },

  "es:dir:filtros-de-agua": {
    sections: [
      {
        h: "Un filtro es una parte del sistema de agua",
        p: [
          "La lista reúne filtros portátiles, y la primera idea es que un filtro por sí solo no resuelve el agua. La [guía de agua en la montaña](/equipamiento-bushcraft/agua/agua-en-la-montana) recomienda combinar métodos (filtro, desinfección química y hervido) y tener un método de reserva. Un filtro no elimina todo lo que puede contener el agua: la guía explica qué hacen y qué no los filtros, y por qué conviene conocer sus límites.",
        ],
      },
      {
        h: "Cómo usarlo para que dure",
        ul: [
          "Elige la fuente más limpia que tengas a mano.",
          "No dejes que el filtro húmedo se congele: puede dañarse sin que se note.",
          "Sigue las instrucciones de limpieza y secado del fabricante.",
          "Lleva un método de reserva por si el filtro falla o se obstruye.",
        ],
      },
      {
        h: "Qué comparar entre modelos",
        p: [
          "Mira qué elimina el filtro según el fabricante, cuánto agua puede tratar en su vida útil, cómo se conecta (botella, bolsa, pajita) y su peso. Si el fabricante no publica un dato, se indica como no publicado. La ficha del [LifeStraw Personal](/equipamiento-bushcraft/agua/lifestraw-personal) muestra el formato.",
        ],
      },
      trabajo("guía de agua en la montaña", "/equipamiento-bushcraft/agua/agua-en-la-montana"),
    ],
    faq: [
      { q: "¿Basta un filtro para beber agua de un arroyo?", a: "Depende del filtro y de lo que contenga el agua. La guía recomienda combinar métodos." },
      { q: "¿Qué pasa si se congela?", a: "Puede dañarse internamente sin que se vea. Mantenlo en lugar templado en frío." },
      { q: "¿Cuánto dura un filtro?", a: "Es el dato que publica cada fabricante; si no lo publica, no lo damos." },
    ],
  },

  "es:dir:tiendas-de-campana": {
    sections: [
      {
        h: "Comprar una tienda de campaña: seis comprobaciones",
        p: [
          "Una vez definido el uso con la [guía para elegir una tienda](/equipamiento-acampada/tiendas-de-campana/tienda-de-campana-como-elegirla), esta lista sirve para comparar modelos concretos. Las referencias de la lista son peso si vas a cargarla andando, doble techo para evitar condensación y columna de agua declarada por el fabricante.",
        ],
        ol: [
          "Estación: tres estaciones para casi todo en España; cuatro solo con nieve y viento fuerte.",
          "Peso: de 1,5 a 3 kg para dos personas en mochileo, según la guía.",
          "Columna de agua del doble techo y del suelo, con costuras selladas.",
          "Capacidad real: las plazas anunciadas suelen ser justas.",
          "Ventilación y doble techo, para limitar la condensación.",
          "Varillas y suelo: la robustez que verás al primer viento.",
        ],
      },
      {
        h: "Camping con coche o con mochila",
        p: [
          "Una tienda barata y pesada sirve junto al coche; para mochileo hace falta una ligera y compacta. No existe «la mejor»: existe la que encaja con tu salida. En la lista hay opciones de distintas filosofías, y la ficha de cada una te dice qué es y qué no.",
        ],
      },
      {
        h: "Montaje y seguridad",
        p: [
          "Monta bien: emplazamiento, tensión y anclajes, y revisa la tienda tras la primera hora. Nunca cocines dentro, por el riesgo de incendio y de monóxido de carbono, y seca y guarda con cuidado.",
        ],
      },
      trabajo("guía para elegir una tienda", "/equipamiento-acampada/tiendas-de-campana/tienda-de-campana-como-elegirla"),
    ],
    faq: [
      { q: "¿Cuánto debe pesar una tienda de mochileo?", a: "Orientativamente, de 1,5 a 3 kg para dos personas." },
      { q: "¿Qué columna de agua es suficiente?", a: "De 1.500 a 2.000 mm en el doble techo para lluvia normal y 3.000 mm o más en el suelo, con costuras selladas." },
      { q: "¿Se puede cocinar dentro de la tienda?", a: "No. Es un riesgo grave de incendio y de monóxido de carbono." },
    ],
  },

  "es:dir:sacos-de-dormir": {
    sections: [
      {
        h: "Comprar un saco de dormir: temperatura, relleno y esterilla",
        p: [
          "La referencia de la lista es clara: confort por debajo de la mínima prevista, fibra si hay humedad y plumón si prima el peso, y esterilla, porque sin ella el saco no basta. La [guía de temperaturas](/equipamiento-acampada/sacos-de-dormir/saco-de-dormir-temperaturas) explica cómo leer confort, límite y extrema, y por qué para elegir se usa la primera.",
        ],
      },
      {
        h: "Qué comparar entre modelos",
        ul: [
          "**Temperatura de confort** que declara el fabricante, y si la declara con la norma EN 13537 o ISO 23537.",
          "**Relleno**: plumón (más ligero y compresible) o sintético (aísla mejor mojado).",
          "**Forma**: momia, semi-momia o rectangular, según el espacio que necesites.",
          "**Peso y volumen** comprimido.",
          "**Esterilla**: su valor R aísla del suelo, la mayor pérdida de calor.",
        ],
      },
      {
        h: "Un margen sensato",
        p: [
          "Elige con un margen de unos 5 °C respecto a la mínima esperada si puedes, y recuerda que en montaña las noches son más frías que en el valle. Si eres friolero, elige más abrigo: las cifras son de laboratorio. Cuida el saco ventilándolo, lavándolo poco y guardándolo suelto.",
        ],
      },
      trabajo("guía de temperaturas de saco de dormir", "/equipamiento-acampada/sacos-de-dormir/saco-de-dormir-temperaturas"),
    ],
    faq: [
      { q: "¿Plumón o fibra?", a: "Plumón si prima el peso; fibra sintética si hay humedad o quieres un cuidado más sencillo." },
      { q: "¿Qué temperatura miro?", a: "La de confort, por debajo de la mínima prevista." },
      { q: "¿Necesito esterilla?", a: "Sí: sin ella el saco no basta, porque el suelo es la gran fuente de pérdida de calor." },
    ],
  },

  "es:dir:hornillos-camping": {
    sections: [
      {
        h: "Comprar un hornillo de camping: gas, alcohol o sistema completo",
        p: [
          "La lista incluye hornillos de gas y un sistema de alcohol, y la elección depende de la salida. La [guía de hornillos](/equipamiento-acampada/hornillos/hornillo-de-camping) resume que el gas de cartucho es lo más cómodo para la mayoría de salidas a pie, mientras que el alcohol es más sencillo y fiable en viajes largos. Dos advertencias de la lista: un cartucho de rosca o perforable no son intercambiables, y se cocina siempre fuera de la tienda.",
        ],
      },
      {
        h: "Comparar con criterio",
        ul: [
          "**Combustible disponible** donde vas a ir: el gas de rosca es común, pero no en todas partes.",
          "**Rendimiento con frío**: las mezclas con propano rinden mejor que el butano puro.",
          "**Peso del hornillo y del combustible** para el número de días.",
          "**Protección contra el viento**: un cortavientos mejora mucho, siempre sin encerrar el cartucho.",
          "**Estabilidad** con la cacerola que uses.",
        ],
      },
      {
        h: "Seguridad y normativa",
        p: [
          "Ventila, coloca el hornillo en una superficie estable y no lo dejes sin vigilancia. Consulta la normativa de fuego: en muchas épocas hay restricciones también para hornillos. Calcula el combustible con margen y recoge los cartuchos vacíos.",
        ],
      },
      trabajo("guía de hornillos de camping", "/equipamiento-acampada/hornillos/hornillo-de-camping"),
    ],
    faq: [
      { q: "¿Sirve cualquier cartucho de gas?", a: "No: los de rosca y los perforables no son intercambiables. Comprueba el que admite tu hornillo." },
      { q: "¿Gas o alcohol?", a: "Gas para la comodidad y la rapidez; alcohol para la sencillez y la fiabilidad en viajes largos." },
      { q: "¿Se puede usar en cualquier sitio?", a: "No: la normativa de fuego puede restringir también los hornillos." },
    ],
  },

  "es:dir:hamacas-y-tarps": {
    sections: [
      {
        h: "Comprar hamacas, tarps y fundas de vivac: qué falta casi siempre",
        p: [
          "Quien compra una hamaca suele olvidar que es solo una parte del sistema. La [guía de hamaca de camping](/equipamiento-acampada/hamacas-y-vivac/hamaca-de-camping) enumera lo necesario: la hamaca con la carga máxima indicada, cintas anchas de al menos unos 2,5 cm, mosquetones o nudos, un tarp, aislamiento inferior (colcha o esterilla), saco o colcha superior y mosquitera si hay insectos.",
        ],
      },
      {
        h: "Qué mirar en cada pieza",
        ul: [
          "**Hamaca**: carga máxima declarada y tamaño para tu altura.",
          "**Tarp**: tamaño (3 x 3 m es versátil), material y puntos de anclaje; ver [cómo montar un tarp](/consejos-bushcraft/fuego-y-refugio/como-montar-un-tarp).",
          "**Funda de vivac**: impermeable y transpirable, para pernoctas sin tarp ni tienda.",
          "**Aislamiento**: sin él, el frío entra por debajo.",
        ],
      },
      {
        h: "Un recordatorio sobre normas y árboles",
        p: [
          "Cuelga solo de árboles vivos y sanos, con cintas anchas que respeten la corteza. Consulta la normativa de vivac y acampada de la zona, y evita colgar de árboles jóvenes, enfermos o muertos.",
        ],
      },
      trabajo("guía de hamaca de camping", "/equipamiento-acampada/hamacas-y-vivac/hamaca-de-camping"),
    ],
    faq: [
      { q: "¿Qué necesito además de la hamaca?", a: "Cintas anchas, tarp, aislamiento inferior y, si hay insectos, mosquitera." },
      { q: "¿Qué tamaño de tarp?", a: "Uno de 3 x 3 m es versátil para empezar." },
      { q: "¿Es legal colgar una hamaca en cualquier sitio?", a: "Depende del espacio y la normativa de acampada y vivac de la zona; consúltala antes." },
    ],
  },
};
