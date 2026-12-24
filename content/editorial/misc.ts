import type { EditorialMap } from "./types";

/** Índices (herramientas, descargas, directorios, ebooks), ebooks y páginas informativas (español). */
export const MISC: EditorialMap = {
  "es:tools": {
    sections: [
      {
        h: "Cuatro herramientas que se ejecutan en tu navegador",
        p: [
          "Las herramientas de esta sección son pequeñas calculadoras y comprobadores que resuelven una duda concreta sin registro y sin enviar tus datos a ningún servidor: todo ocurre en tu navegador. Están ligadas a las guías: cada una aplica en forma interactiva algo que la guía explica en texto.",
        ],
        ul: [
          "[Comprobador de navajas y cuchillos](/herramientas/comprobador-de-navaja): clasifica de forma orientativa un cuchillo según el Reglamento de Armas, con el tipo, la longitud de hoja y el número de filos. Complementa la [guía de normativa](/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley).",
          "[Calculadora de ángulo de afilado](/herramientas/angulo-de-afilado): traduce un ángulo en los milímetros que hay que levantar el lomo sobre la piedra. Complementa la [guía de afilado con piedra](/cuchillos/aceros-y-afilado/como-afilar-un-cuchillo).",
          "[Peso de mochila y lista de equipo](/herramientas/peso-de-mochila): suma el peso de tu lista, lo desglosa por categorías y lo compara con tu peso corporal. Complementa la [lista de mochila de montaña](/equipamiento-bushcraft/mochilas/lista-mochila-de-montana).",
          "[Selector de cuchillo](/herramientas/selector-de-cuchillo): con tres preguntas, devuelve las características que conviene buscar. Complementa la [guía para elegir un cuchillo de bushcraft](/cuchillos/bushcraft-y-monte/cuchillo-bushcraft-como-elegirlo).",
        ],
      },
      {
        h: "Qué son y qué no son",
        p: [
          "Son ayudas para decidir, no sentencias. El comprobador de navajas es orientativo y no es asesoramiento jurídico; el selector de cuchillo no puntúa modelos, solo propone características; la calculadora de ángulo da una altura, no una técnica; y la lista de mochila te enseña un porcentaje, no te dice cuánto debes llevar. En cada página explicamos las reglas que usa cada herramienta, para que puedas contrastarlas con las guías.",
        ],
      },
      {
        h: "Privacidad y datos",
        p: [
          "Las herramientas no piden registro. La lista de mochila guarda tus datos en el almacenamiento local de tu navegador, no en un servidor, y se borra si eliminas los datos del sitio, como detalla la [política de cookies](/cookies). El resto no almacena nada.",
        ],
      },
      {
        h: "Cuándo usar cada una",
        ol: [
          "Antes de comprar una navaja o un cuchillo: comprobador de navajas y, si dudas del tipo, selector de cuchillo.",
          "Antes de afilar: calculadora de ángulo, junto con la guía del método.",
          "Antes de salir al monte: lista de mochila, junto con las [fichas descargables](/descargas).",
          "Después de cada salida: revisa la lista y ajusta el peso.",
        ],
      },
    ],
    faq: [
      { q: "¿Las herramientas necesitan registro?", a: "No. Funcionan en tu navegador sin registro." },
      { q: "¿Qué datos se guardan?", a: "Solo la lista de mochila, en el almacenamiento local de tu navegador. No se envía a ningún servidor." },
      { q: "¿Puedo fiarme del comprobador de navajas?", a: "Es orientativo. Se basa en el Reglamento de Armas, pero no es asesoramiento jurídico." },
    ],
  },

  "es:downloads": {
    sections: [
      {
        h: "Cinco fichas en PDF para imprimir",
        p: [
          "Las descargas son hojas de comprobación y registro pensadas para usarse en papel, en casa o en la mochila. No requieren registro ni cuestan nada. Están ligadas a las guías de las que salen: la idea es llevar a la salida lo que la guía explica con calma.",
        ],
        ul: [
          "**Lista para la mochila de montaña**: comprobación para salidas de un día y con noche fuera. Sale de la [lista de mochila de montaña](/equipamiento-bushcraft/mochilas/lista-mochila-de-montana).",
          "**Lista de vivac**: material y comprobaciones para pasar la noche fuera. Se apoya en la guía de [vivac para principiantes](/equipamiento-acampada/hamacas-y-vivac/vivac-para-principiantes).",
          "**Ficha de nudos de acampada**: los cuatro nudos básicos y para qué sirve cada uno, de la guía de [nudos de acampada](/consejos-bushcraft/fuego-y-refugio/nudos-basicos-de-acampada). Solo para acampada: no sirve para asegurar personas.",
          "**Registro de afilado**: para apuntar ángulo, piedras y resultado de cada cuchillo, junto a la [guía de afilado](/cuchillos/aceros-y-afilado/como-afilar-un-cuchillo).",
          "**Ficha de salida y emergencia**: para dejar en casa antes de salir, con ruta, horarios y contactos, en línea con la [guía de botiquín y seguridad](/consejos-bushcraft/seguridad/botiquin-y-seguridad-en-montana).",
        ],
      },
      {
        h: "Cómo sacarles partido",
        ol: [
          "Imprime la lista y márcala a mano mientras haces la mochila, no al llegar al monte.",
          "Revisa la lista después de cada salida y anota lo que sobró y lo que faltó; la mejora llega con la repetición.",
          "Deja la ficha de salida y emergencia en casa con alguien de confianza: es la primera línea de seguridad, junto con avisar de tu ruta.",
          "Pega la ficha de nudos en la tapa de la caja de material y practica diez minutos al día durante un mes.",
          "Usa el registro de afilado para encontrar el ángulo y el grano que mejor funcionan con cada cuchillo.",
        ],
      },
      {
        h: "Idioma y formato",
        p: [
          "Las fichas están en español y son PDF listos para imprimir en A4. Si prefieres una versión digital con listas editables, la herramienta de [peso de mochila](/herramientas/peso-de-mochila) permite construir y guardar la tuya en el navegador. Y si quieres reunir todo el material del tema en un único documento, los [ebooks](/ebooks) agrupan las guías en PDF.",
        ],
      },
    ],
    faq: [
      { q: "¿Tienen coste o requieren registro?", a: "No. Son gratuitas y no piden registro." },
      { q: "¿En qué formato están?", a: "PDF, listos para imprimir." },
      { q: "¿Sustituyen a una guía?", a: "No. Son un apoyo de comprobación; la explicación completa está en las guías." },
    ],
  },

  "es:gear": {
    sections: [
      {
        h: "Cómo usar los directorios de material",
        p: [
          "Los directorios reúnen modelos concretos de cada categoría de material, explicados uno a uno. Cada modelo lleva una descripción de qué es, para quién encaja y qué conviene comprobar antes de comprarlo. No son clasificaciones ni pruebas comparativas: no decimos que hayamos probado nada que no hayamos probado, y no incluimos precios ni puntuaciones.",
          "Cuando hay una ficha técnica del modelo, sus datos proceden de la página del fabricante, con la fecha de consulta visible; lo que el fabricante no publica se indica como no publicado y no se rellena de memoria. Los enlaces de compra abren la búsqueda del modelo en Amazon y son de afiliación, sin coste extra para ti, como explica la [página de afiliación](/afiliados).",
        ],
      },
      {
        h: "Un directorio por categoría",
        ul: [
          "**Cuchillos**: [bushcraft](/cuchillos/bushcraft-y-monte/directorio), [supervivencia](/cuchillos/supervivencia/directorio), [navajas y multiusos](/cuchillos/navajas/directorio), [cocina](/cuchillos/cocina/directorio) y [piedras y afiladores](/cuchillos/aceros-y-afilado/directorio).",
          "**Equipo de bushcraft**: [mochilas](/equipamiento-bushcraft/mochilas/directorio), [hachas y sierras](/equipamiento-bushcraft/hachas-y-sierras/directorio), [material de fuego](/equipamiento-bushcraft/material-de-fuego/directorio) y [filtros de agua](/equipamiento-bushcraft/agua/directorio).",
          "**Equipo de acampada**: [tiendas](/equipamiento-acampada/tiendas-de-campana/directorio), [sacos de dormir](/equipamiento-acampada/sacos-de-dormir/directorio), [hornillos](/equipamiento-acampada/hornillos/directorio) y [hamacas, tarps y vivac](/equipamiento-acampada/hamacas-y-vivac/directorio).",
        ],
      },
      {
        h: "Primero la guía, después el modelo",
        p: [
          "El orden que mejor funciona es leer la guía de la categoría, decidir qué necesitas y solo entonces mirar modelos. Cada directorio enlaza a su guía, y cada subtema ([cuchillos](/cuchillos), [equipo de bushcraft](/equipamiento-bushcraft), [equipo de acampada](/equipamiento-acampada)) la sitúa en su contexto. Si empiezas por el modelo, es fácil comprar lo que sobra o lo que falta.",
        ],
      },
      {
        h: "Qué no encontrarás aquí",
        ul: [
          "Precios, ofertas ni cupones: cambian y no los publicamos.",
          "Puntuaciones ni «mejor de»: no hacemos pruebas comparativas.",
          "Imágenes de Amazon: las fotos son de dominio o licencia abierta, o imágenes creadas con IA, siempre indicadas como tales.",
        ],
      },
    ],
    faq: [
      { q: "¿Habéis probado los productos?", a: "No decimos que lo hayamos hecho. Explicamos para quién encaja cada uno y qué comprobar, con datos del fabricante cuando hay ficha." },
      { q: "¿Los enlaces son de afiliación?", a: "Sí. Abren la búsqueda del modelo en Amazon y no cuestan nada más al comprar." },
      { q: "¿Por qué no hay precios?", a: "Porque cambian continuamente y no queremos publicar datos que pueden quedar desfasados." },
    ],
  },

  "es:ebooks": {
    sections: [
      {
        h: "Qué es un ebook de Bushcraft España",
        p: [
          "Los ebooks reúnen en un PDF ordenado varias guías de la web, para leerlas sin conexión o imprimirlas. El contenido es el de las guías, que siguen disponibles gratis en el sitio; lo que aportan es el orden, el formato y la comodidad de tenerlo todo en un solo documento. Cada ebook tiene una muestra gratuita para descargar antes de decidir.",
        ],
        ul: [
          "[Manual de afilado de cuchillos](/ebooks/manual-de-afilado): reúne las guías de afilado con piedra, piedras de afilar y aceros para cuchillos.",
          "[Bushcraft desde cero](/ebooks/bushcraft-desde-cero): reúne siete guías para empezar, desde qué es el bushcraft hasta botiquín y seguridad, pasando por cuchillo, fuego, tarp, nudos y agua.",
        ],
      },
      {
        h: "Qué ofrecen respecto a leer las guías en la web",
        ul: [
          "Un orden de lectura pensado: del concepto a la práctica.",
          "Un único archivo que se lee sin conexión, útil para la montaña sin cobertura.",
          "Formato para imprimir.",
          "Una muestra gratuita para comprobar el estilo antes de decidir.",
        ],
      },
      {
        h: "Qué no son",
        p: [
          "No son una formación presencial ni sustituyen la práctica. Lo que publicamos es divulgativo y no sustituye a un curso ni al consejo de un profesional. Y no incluyen contenido secreto o distinto al de las guías: si prefieres leerlo en la web, es gratis.",
        ],
      },
      {
        h: "Cómo funciona la compra",
        p: [
          "Los dos títulos están publicados en Amazon como libro de tapa blanda, y el enlace está en esta página y en la de cada uno. La disponibilidad del PDF se indica en la página de cada ebook. Mientras no esté activa, puedes descargar la muestra gratuita y leer las guías completas en la web. Los términos y el tratamiento de datos están en el [aviso legal](/aviso-legal) y en la [política de privacidad](/privacidad).",
        ],
      },
    ],
    faq: [
      { q: "¿Los ebooks traen contenido distinto al de la web?", a: "No: reúnen y ordenan las guías en un PDF. La diferencia es el formato y la lectura sin conexión." },
      { q: "¿Están en Amazon?", a: "Sí. Manual de afilado de cuchillos y Bushcraft desde cero están publicados en Amazon como libro de tapa blanda, con Bushcraft España como autor." },
      { q: "¿Puedo probar antes de comprar?", a: "Sí, hay una muestra gratuita en la página de cada ebook." },
      { q: "¿Las guías son gratis en la web?", a: "Sí, todas." },
    ],
  },

  "es:ebook:manual-de-afilado": {
    sections: [
      {
        h: "Para quién es este manual",
        p: [
          "El Manual de afilado de cuchillos está pensado para quien quiere aprender a afilar en casa y en el monte sin ir saltando entre páginas. Ordena tres guías en una secuencia lógica: primero el método, después las piedras y por último los aceros, para entender por qué cada acero responde de forma distinta al afilado.",
        ],
      },
      {
        h: "Qué aprenderás en cada parte",
        ol: [
          "**Cómo afilar un cuchillo con piedra**: qué es afilar, qué ángulo usar, el método paso a paso, la rebaba, el bisel scandi, errores típicos y cómo comprobar el resultado. Lee la [guía completa](/cuchillos/aceros-y-afilado/como-afilar-un-cuchillo) en la web.",
          "**Piedras de afilar**: tipos y granos, cómo aplanarlas y cuidarlas y por qué una piedra media y una fina cubren casi todo. En la web: [piedras de afilar](/cuchillos/aceros-y-afilado/piedras-de-afilar).",
          "**Aceros para cuchillos de monte**: carbono frente a inoxidable, aceros de polvo, dureza HRC, mantenimiento y qué acero elegir según el uso. En la web: [aceros para cuchillos](/cuchillos/bushcraft-y-monte/aceros-para-cuchillos).",
        ],
      },
      {
        h: "Cómo completarlo",
        p: [
          "Apunta tus afilados en el [registro de afilado](/descargas), una ficha PDF gratuita, y usa la [calculadora de ángulo](/herramientas/angulo-de-afilado) para trasladar el ángulo a una referencia visual. Si buscas material, el [directorio de piedras y afiladores](/cuchillos/aceros-y-afilado/directorio) explica modelos concretos.",
        ],
      },
      {
        h: "Antes de decidir",
        p: [
          "Descarga la muestra gratuita para ver el estilo y el formato. El contenido de las guías es el mismo que el de la web, que puedes leer completa sin coste; el ebook añade el orden y la lectura sin conexión.",
        ],
      },
    ],
    faq: [
      { q: "¿Qué incluye?", a: "Las guías de afilado con piedra, piedras de afilar y aceros para cuchillos de monte, ordenadas en un PDF." },
      { q: "¿Hay muestra?", a: "Sí, una muestra gratuita con el primer capítulo." },
      { q: "¿Se puede comprar en papel?", a: "Sí, está publicado en Amazon como libro de tapa blanda. El enlace está en esta página." },
      { q: "¿Necesito material especial?", a: "No para empezar: el manual recomienda una piedra media y una fina y aprender con cuchillos baratos." },
    ],
  },

  "es:ebook:bushcraft-desde-cero": {
    sections: [
      {
        h: "Para quién es este ebook",
        p: [
          "Bushcraft desde cero es para quien va a hacer sus primeras salidas y quiere un orden para aprender. Reúne siete guías que cubren lo esencial de la práctica, de manera que se lean en una secuencia razonable: primero entender qué es y cómo empezar, después las herramientas y técnicas, y al final la seguridad.",
        ],
      },
      {
        h: "Los siete capítulos",
        ol: [
          "[Bushcraft para principiantes](/consejos-bushcraft/iniciacion/bushcraft-para-principiantes): plan de aprendizaje en ocho pasos, material mínimo y primera noche.",
          "[Cuchillo de bushcraft: cómo elegirlo](/cuchillos/bushcraft-y-monte/cuchillo-bushcraft-como-elegirlo): hoja, bisel, acero, mango y funda, con criterios y errores reales.",
          "[Cómo hacer fuego en el campo](/consejos-bushcraft/fuego-y-refugio/como-hacer-fuego): triángulo del fuego, yesca, estructuras y cómo apagarlo del todo.",
          "[Cómo montar un tarp](/consejos-bushcraft/fuego-y-refugio/como-montar-un-tarp): tres configuraciones, cumbrera y anclajes.",
          "[Nudos de acampada](/consejos-bushcraft/fuego-y-refugio/nudos-basicos-de-acampada): los cuatro que resuelven casi todo.",
          "[Agua en la montaña](/equipamiento-bushcraft/agua/agua-en-la-montana): cuánta llevar y cómo tratarla.",
          "[Botiquín y seguridad en montaña](/consejos-bushcraft/seguridad/botiquin-y-seguridad-en-montana): qué llevar y cómo actuar.",
        ],
      },
      {
        h: "Cómo leerlo",
        p: [
          "Lo razonable es avanzar un capítulo cada semana y practicar lo que explica antes de pasar al siguiente: los nudos en casa, el tarp en el jardín, el cuchillo con una madera blanda. Las guías de la web ofrecen más detalle sobre cada tema, y las [fichas descargables](/descargas) ayudan a organizar la primera salida.",
        ],
      },
      {
        h: "Lo que conviene tener claro",
        p: [
          "El ebook es divulgativo y no sustituye un curso presencial de primeros auxilios ni la formación en uso de herramientas. Y la práctica del bushcraft en España está sujeta a normas sobre fuego, acampada y espacios protegidos que debes consultar antes de salir. Descarga la muestra gratuita para valorar el formato antes de decidir.",
        ],
      },
    ],
    faq: [
      { q: "¿Qué guías incluye?", a: "Siete: principiantes, cuchillo, fuego, tarp, nudos, agua y botiquín." },
      { q: "¿Sirve si no tengo experiencia?", a: "Está pensado precisamente para eso: un orden para aprender desde cero." },
      { q: "¿Se puede comprar en papel?", a: "Sí, está publicado en Amazon como libro de tapa blanda. El enlace está en esta página." },
      { q: "¿Puedo leer las guías sin comprarlo?", a: "Sí, todas están gratis en la web." },
    ],
  },

  "es:info:about": {
    sections: [
      {
        h: "Qué es Bushcraft España",
        p: [
          "Bushcraft España es un sitio de contenido informativo sobre bushcraft, cuchillería y material de montaña, escrito en español y con una parte en inglés. Reúne guías largas y prácticas, directorios de modelos, herramientas interactivas, fichas descargables y ebooks. Los datos del titular y los contactos están en el [aviso legal](/aviso-legal).",
        ],
      },
      {
        h: "Cómo trabajamos",
        ul: [
          "**Normativa citada**: cuando hablamos de leyes, citamos el texto y los artículos, y recordamos que la información es divulgativa y no sustituye al asesoramiento jurídico.",
          "**Datos de fabricante con fecha**: las fichas técnicas recogen lo que publica el fabricante, con la fecha de consulta; lo que no publica se indica como no publicado, y no se rellena de memoria.",
          "**Nada de reseñas inventadas**: no decimos que hayamos probado un producto si no lo hemos probado, y no publicamos puntuaciones, valoraciones ni precios.",
          "**Imágenes etiquetadas**: las fotos son de dominio o licencia abierta con su autor, o imágenes creadas con IA, siempre indicadas como tales.",
          "**Fechas de actualización visibles** en las guías y las fichas.",
        ],
      },
      {
        h: "Qué encontrarás",
        ul: [
          "[Guías](/guias) de [cuchillos](/cuchillos), [equipo de bushcraft](/equipamiento-bushcraft), [equipo de acampada](/equipamiento-acampada) y [consejos de bushcraft](/consejos-bushcraft).",
          "[Directorios de material](/equipo) con modelos explicados uno a uno.",
          "[Herramientas](/herramientas) que funcionan en tu navegador.",
          "[Descargas](/descargas) gratuitas en PDF y [ebooks](/ebooks) con las guías ordenadas.",
        ],
      },
      {
        h: "Cómo se financia",
        p: [
          "El sitio es gratuito. Parte de los enlaces de compra son de afiliación de Amazon: si compras a través de ellos, podemos recibir una comisión sin coste extra para ti. Esa comisión no cambia los datos publicados ni compra recomendaciones; la [página de afiliación](/afiliados) lo detalla. También se venden ebooks, cuando la compra está disponible, y se muestra siempre qué es de pago y qué es gratis.",
        ],
      },
      {
        h: "Advertencia y correcciones",
        p: [
          "Las actividades al aire libre y el uso de herramientas de corte tienen riesgos, y lo que publicamos no sustituye a un curso, a un profesional sanitario ni a los servicios de emergencia (112). Si encuentras un error en un dato, una norma o una guía, puedes escribirnos a través de los datos de contacto del [aviso legal](/aviso-legal): lo revisaremos y, si procede, lo corregiremos con fecha visible.",
        ],
      },
    ],
  },

  "es:info:affiliates": {
    sections: [
      {
        h: "Cómo funciona la afiliación",
        p: [
          "Algunos enlaces de este sitio llevan a Amazon y son de afiliación. Si compras después de pulsarlos, Amazon puede pagarnos una comisión por la compra que cumpla los requisitos aplicables, y tú no pagas nada más. Esos enlaces se indican en la propia página, normalmente con el botón «Ver en Amazon» de los directorios, y llevan el atributo que señala a los buscadores que son publicidad.",
          "El enlace abre la búsqueda del modelo en Amazon España, no un anuncio concreto. Qué producto y qué vendedor eliges es decisión tuya. Los enlaces a nuestros propios libros sí pueden abrir directamente su ficha.",
        ],
      },
      {
        h: "Qué no cambia la comisión",
        ul: [
          "**Los datos**: las fichas técnicas recogen lo que publica el fabricante, con fecha de consulta, y no dependen de que el producto tenga o no enlace.",
          "**Las recomendaciones**: no ordenamos los modelos por comisión ni publicamos puntuaciones. Cada directorio explica para quién encaja cada modelo y qué conviene comprobar.",
          "**Las guías**: los criterios de elección están escritos antes y al margen de los productos. Si una guía dice que un cuchillo no necesita ciertas características, lo dice aunque el producto con esas características tenga enlace.",
          "**Los precios**: no los publicamos, porque cambian y porque la comisión no puede influir en ellos.",
        ],
      },
      {
        h: "Dónde verás los enlaces",
        p: [
          "En los [directorios de material](/equipo), en las fichas de modelos, al final de las guías que hablan de material y en las páginas de [nuestros libros](/ebooks). El contenido de las guías y las herramientas no depende de esos enlaces. Si un directorio no tiene enlaces activos en algún momento, la página lo indica.",
        ],
      },
      {
        h: "Nuestro compromiso",
        p: [
          "Seguiremos diciendo cuándo un producto no es recomendable para un uso, cuándo conviene no gastar más y cuándo lo mejor es aprender a afilar el cuchillo que ya tienes. Si detectas una recomendación que parezca guiada por la comisión, escríbenos a través de los datos de contacto del [aviso legal](/aviso-legal). Más sobre el proyecto en [Sobre la web](/sobre).",
        ],
      },
    ],
  },
};
