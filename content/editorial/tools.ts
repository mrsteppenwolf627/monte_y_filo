import type { EditorialMap } from "./types";

/** Herramientas interactivas (español). La lógica está en src/lib/tools; aquí se explica qué hace, cómo y con qué límites. */
export const TOOLS_ED: EditorialMap = {
  "es:tool:knife-checker": {
    sections: [
      {
        h: "Qué hace el comprobador",
        p: [
          "El comprobador de navajas y cuchillos clasifica, de forma orientativa, un cuchillo según el Reglamento de Armas (Real Decreto 137/1993). Le indicas tres datos: si el cuchillo es de hoja fija, plegable o automático; cuánto mide la hoja en centímetros; y si es de dos filos y puntiagudo. Con ellos te dice si encaja entre lo prohibido, entre lo que se puede tener pero con restricciones de porte, o si la situación no está clara.",
          "Funciona íntegramente en tu navegador: lo que escribes no se envía a ningún servidor. Es una ayuda para entender la norma, no un dictamen. No es asesoramiento jurídico, y ante una duda real conviene acudir a las fuentes oficiales o a un profesional.",
        ],
      },
      {
        h: "Qué norma aplica",
        p: [
          "La clasificación se basa en el texto consolidado del Reglamento de Armas publicado en el BOE, consultado el 17 de diciembre de 2026, y en tres artículos. El 4.1.f incluye entre las armas prohibidas los puñales y las navajas automáticas; el 5.3 prohíbe las navajas de más de 11 cm de hoja; y el 146 regula llevar armas blancas fuera de casa. La [guía de normativa](/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley) desarrolla cada artículo y explica el transporte en el monte, el coche y el avión.",
        ],
      },
      {
        h: "Cómo interpretar el resultado",
        ul: [
          "**Prohibido**: las navajas automáticas, con cualquier medida; los puñales (hoja menor de 11 cm, dos filos y puntiaguda); y las navajas plegables de más de 11 cm.",
          "**Tenencia libre con restricciones de porte**: el cuchillo es de tenencia libre para mayores de edad, pero llevarlo fuera de casa exige una necesidad que valoran los agentes según las circunstancias.",
          "**No está claro**: un cuchillo de dos filos y puntiagudo de más de 11 cm no encaja de forma evidente en las categorías anteriores; conviene consultar fuentes oficiales.",
        ],
      },
      {
        h: "Cómo se mide la hoja",
        p: [
          "Para las navajas de apertura manual, el límite de 11 cm se mide desde el tope del mango hasta la punta. Si dudas entre dos medidas, usa la mayor: es la forma segura de no pasarte del límite. Mide con una regla o un calibre sobre el propio cuchillo.",
        ],
      },
      {
        h: "Lo que la herramienta no puede decirte",
        p: [
          "No conoce las normas autonómicas ni municipales, las de un espacio natural concreto, las de un medio de transporte ni las de otro país. Tampoco valora la necesidad que justifica llevar un cuchillo en un momento dado. Por eso la regla práctica es llevarlo guardado en la mochila y solo para una actividad que lo justifique, evitando lugares de ocio, reuniones y eventos. Si buscas una navaja que quepa en el límite, la [guía de navajas para senderismo](/cuchillos/navajas/navaja-para-senderismo) y el [directorio de navajas](/cuchillos/navajas/directorio) son el siguiente paso.",
        ],
      },
    ],
    faq: [
      { q: "¿Es una consulta legal vinculante?", a: "No. Es una clasificación orientativa basada en el Reglamento de Armas; no sustituye a las fuentes oficiales ni a un profesional." },
      { q: "¿Se guarda lo que escribo?", a: "No. La herramienta funciona en tu navegador y no envía los datos a ningún servidor." },
      { q: "¿Y si mi navaja mide justo 11 cm?", a: "El límite se refiere a las de más de 11 cm. Mide con precisión desde el tope del mango y, si tienes dudas, consulta las fuentes oficiales." },
    ],
  },

  "es:tool:sharpening-angle": {
    sections: [
      {
        h: "Para qué sirve la calculadora",
        p: [
          "Cuando afilas a mano con una piedra, el ángulo es la habilidad central: si lo mantienes constante, se forma un filo limpio; si baila, el filo se redondea. La calculadora traduce un ángulo en una medida que puedes ver: cuántos milímetros hay que levantar el lomo del cuchillo sobre la piedra para afilar a ese ángulo, por cada lado. Así puedes usar una referencia visual, por ejemplo una moneda, un taco o la propia piedra, en lugar de adivinar.",
        ],
      },
      {
        h: "La fórmula, sin misterio",
        p: [
          "La altura del lomo es el ancho de la hoja (desde el filo hasta el lomo) multiplicado por el seno del ángulo. Es trigonometría de triángulo rectángulo: la hoja es la hipotenusa y la altura es el lado opuesto al ángulo. Si la hoja tiene 25 mm de ancho y quieres afilar a 15° por lado, el lomo debe quedar a unos 6,5 mm de la piedra; a 20°, a unos 8,5 mm.",
        ],
        ul: [
          "Mide el ancho de la hoja en milímetros, desde el filo hasta el lomo, en la zona donde vayas a afilar.",
          "Introduce el ángulo que quieres por lado.",
          "Calza el lomo a la altura que indique y mantén esa referencia en cada pasada.",
          "Repite en el otro lado con la misma altura.",
        ],
      },
      {
        h: "Qué ángulo elegir",
        p: [
          "El ángulo adecuado depende del cuchillo y del uso: filos más finos cortan mejor y se desgastan antes; filos más obtusos aguantan más trabajo duro. La recomendación general de la [guía de afilado con piedra](/cuchillos/aceros-y-afilado/como-afilar-un-cuchillo) es respetar el ángulo que indique el fabricante y mantenerlo constante, y la de cuchillos de bushcraft con bisel scandi es seguir el bisel existente. En cuchillería de cocina japonesa se trabaja con ángulos más finos, como explica la [guía del cuchillo japonés](/cuchillos/cocina/cuchillo-japones).",
        ],
      },
      {
        h: "Límites de la herramienta",
        p: [
          "El cálculo da la altura, no la técnica. Una hoja que se estrecha hacia la punta pide recalcular la altura en cada zona, y un lomo desigual o un cuchillo con filo en doble bisel necesitan atención adicional. Tampoco sustituye a comprobar el resultado: la [guía](/cuchillos/aceros-y-afilado/como-afilar-un-cuchillo) explica cómo detectar la rebaba y cómo probar el filo con papel o un tomate. Apunta tus resultados en el [registro de afilado](/descargas), una ficha PDF gratuita.",
        ],
      },
    ],
    faq: [
      { q: "¿Qué pasa si el ancho de la hoja cambia a lo largo del filo?", a: "Que la altura del lomo cambia con él. Recalcula para la zona que estás afilando, sobre todo hacia la punta." },
      { q: "¿Sirve para afilar por los dos lados?", a: "Sí: la altura es por lado y se mantiene igual en ambos." },
      { q: "¿Qué ángulo uso si no lo sé?", a: "El que indique el fabricante. Si no lo publica, se indica como no publicado y conviene empezar por el que ya tiene el filo." },
    ],
  },

  "es:tool:pack-weight": {
    sections: [
      {
        h: "Una lista, un total y un porcentaje",
        p: [
          "La herramienta de peso de mochila sirve para algo muy concreto: saber cuánto llevas de verdad. Añades cada objeto con su categoría y su peso en gramos, marcas los que ya has guardado y la herramienta suma el total, te lo muestra por categorías y, si indicas tu peso corporal, calcula qué porcentaje de él supone la carga. También cuenta cuántos elementos te quedan por empaquetar.",
          "Todo se guarda en el almacenamiento local de tu navegador y no se envía a ningún servidor, como indica la [política de cookies](/cookies). Si borras los datos del sitio, la lista desaparece.",
        ],
      },
      {
        h: "Cómo sacarle partido",
        ol: [
          "Empieza por los diez esenciales de la [lista de mochila](/equipamiento-bushcraft/mochilas/lista-mochila-de-montana): orientación, protección solar, abrigo, iluminación, botiquín, fuego, reparaciones, comida, agua y refugio de emergencia.",
          "Pesa cada objeto en una balanza de cocina; el peso que publica un fabricante es orientativo y a veces no incluye fundas o accesorios.",
          "Agrúpalos por categorías (refugio, ropa, cocina, agua y comida, seguridad) para ver dónde se va el peso.",
          "Mira el porcentaje sobre tu peso corporal y decide qué se puede aligerar.",
          "Guarda la lista y revísala después de cada salida: lo que no usaste es candidato a quedarse en casa.",
        ],
      },
      {
        h: "Qué peso es razonable",
        p: [
          "No hay una cifra única. Depende de tu condición física, del terreno, de los días de salida y de la estación. Por eso la herramienta muestra el porcentaje y no una recomendación: te da un dato para decidir. Lo que sí repiten las guías es una prioridad: se aligera lo que sobra, pero nunca la seguridad. El agua y la comida, además, cambian de peso a lo largo del camino, así que conviene calcular la carga de salida y la de llegada.",
        ],
      },
      {
        h: "Cómo colocar el peso una vez calculado",
        p: [
          "Calcular no es lo mismo que cargar bien. La guía de mochila recomienda el peso pesado cerca de la espalda, lo que necesitas a mano arriba o en bolsillos, y todo agrupado en bolsas. Si el total te parece alto, no lo resuelvas solo quitando cosas de la lista: comprueba también el peso en vacío de la mochila y el de las piezas más pesadas, como el refugio y el saco, que suelen ser las mejores candidatas a mejorar. Si necesitas una versión en papel, tienes la [lista de mochila descargable](/descargas).",
        ],
      },
    ],
    faq: [
      { q: "¿Se guardan mis listas en algún servidor?", a: "No. Se guardan en tu navegador y no se envían a ningún servidor." },
      { q: "¿Qué porcentaje de mi peso debería llevar?", a: "Depende de tu condición, el terreno y la duración. La herramienta lo calcula; la decisión es tuya." },
      { q: "¿Cuenta el agua y la comida?", a: "Puedes añadirlas como objetos. Recuerda que su peso baja a lo largo de la ruta." },
    ],
  },

  "es:tool:knife-selector": {
    sections: [
      {
        h: "Tres preguntas, una lista de características",
        p: [
          "El selector de cuchillo no te recomienda un modelo: te dice qué características buscar. Responde a tres preguntas y devuelve el tipo de cuchillo (fijo o plegable), el rango de longitud de hoja, el tipo de acero (carbono o inoxidable) y, cuando procede, el grosor orientativo. Funciona en tu navegador y no guarda tus respuestas.",
        ],
        ul: [
          "**Qué vas a hacer**: tallar y trabajar madera, senderismo o trabajo duro.",
          "**Si va a haber humedad** frecuente.",
          "**Si estás empezando** o ya tienes experiencia afilando y manteniendo.",
        ],
      },
      {
        h: "Cómo se decide el resultado",
        p: [
          "Las reglas son sencillas y explicables, y se pueden contrastar con la [guía para elegir un cuchillo de bushcraft](/cuchillos/bushcraft-y-monte/cuchillo-bushcraft-como-elegirlo). Para senderismo propone una navaja plegable con hoja de 60 a 90 mm; para tallar, un cuchillo fijo de 80 a 110 mm y un grosor de 2,5 a 3,5 mm; y para trabajo duro, uno fijo de 100 a 130 mm y de 3 a 4 mm. En cuanto al acero, si hay humedad sugiere inoxidable; si estás empezando o vas a tallar, carbono, porque se afila con facilidad; y en el resto de casos, inoxidable.",
          "Son criterios generales, no una verdad universal: la [guía de aceros](/cuchillos/bushcraft-y-monte/aceros-para-cuchillos) matiza qué cambia en cada tipo de acero y por qué lo que más importa es el mantenimiento que estés dispuesto a hacer.",
        ],
      },
      {
        h: "Cómo usar el resultado",
        ol: [
          "Comprueba que la longitud de hoja sugerida cumple la normativa: las navajas de apertura manual no pueden pasar de 11 cm, y puedes verificarlo en el [comprobador de navajas y cuchillos](/herramientas/comprobador-de-navaja).",
          "Busca modelos que cumplan las características en los directorios de [cuchillos de bushcraft](/cuchillos/bushcraft-y-monte/directorio), [navajas](/cuchillos/navajas/directorio) o [supervivencia](/cuchillos/supervivencia/directorio).",
          "Revisa en cada ficha qué acero, qué bisel y qué funda trae, y qué publica el fabricante.",
          "Aprende a afilar antes de gastar más: la [guía de afilado](/cuchillos/aceros-y-afilado/como-afilar-un-cuchillo) es el siguiente paso.",
        ],
      },
      {
        h: "Límites",
        p: [
          "Una herramienta de tres preguntas no sustituye a probar un cuchillo en la mano ni a pensar en el uso concreto. No puntúa modelos ni compara marcas, y no tiene en cuenta preferencias personales como el tipo de mango. Sirve para acotar la búsqueda y para no dejarte llevar por la apariencia.",
        ],
      },
    ],
    faq: [
      { q: "¿Me recomienda un modelo concreto?", a: "No. Devuelve características a buscar: tipo, longitud de hoja, acero y grosor orientativo." },
      { q: "¿Por qué sugiere acero inoxidable con humedad?", a: "Porque pide menos cuidados frente a la corrosión. El carbono se afila con más facilidad pero se oxida si no se seca." },
      { q: "¿Se guardan mis respuestas?", a: "No. Todo ocurre en tu navegador." },
    ],
  },
};
