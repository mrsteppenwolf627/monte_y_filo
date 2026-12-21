import type { EditorialMap } from "./types";

/** Hubs de tema (español). Cada hub compite por el término general del tema; los subhubs, por la categoría concreta. */
export const HUBS: EditorialMap = {
  "es:hub:cuchillos": {
    sections: [
      {
        h: "Cómo está organizado el tema de cuchillos",
        p: [
          "Esta página es la entrada general a todo lo que publicamos sobre cuchillos y navajas. Cada subtema tiene su propia página con las guías que le corresponden, y esa página responde a una pregunta distinta: qué cuchillo llevar al monte, qué exigir a uno del que puedes depender, qué navaja cabe en una mochila de senderismo, qué cuchillos hacen falta en una cocina, cómo afilar y qué acero conviene, y qué dice la ley.",
          "Si ya sabes qué buscas, ve directamente al subtema. Si llegas sin una pregunta concreta, el orden que mejor funciona es el de los criterios: primero la normativa, después el uso, después la geometría y el acero, y al final el afilado, que es lo que mantiene útil cualquiera de las compras anteriores.",
        ],
        ul: [
          "[Bushcraft y monte](/cuchillos/bushcraft-y-monte): cuchillos de hoja fija para tallar, preparar yesca y trabajar en el campamento, y cuchillos de monte para el campo.",
          "[Supervivencia](/cuchillos/supervivencia): qué debe tener de verdad un cuchillo del que dependes y qué suele sobrar.",
          "[Navajas](/cuchillos/navajas): navajas plegables y multiherramientas para senderismo, con el límite legal de hoja.",
          "[Cocina](/cuchillos/cocina): los cuchillos de casa, del cuchillo de cocinero al jamonero y al japonés.",
          "[Aceros y afilado](/cuchillos/aceros-y-afilado): piedras, ángulos, aceros al carbono, inoxidables y damasco.",
          "[Normativa](/cuchillos/normativa): qué se puede tener y llevar en España, con la norma citada.",
        ],
      },
      {
        h: "Qué decide de verdad la calidad de un cuchillo",
        p: [
          "Casi todas nuestras guías llegan a las mismas conclusiones por caminos distintos. La primera es que el acero importa, pero menos de lo que sugiere el marketing: el tratamiento térmico pesa tanto como la composición, y un acero medio bien tratado, bien afilado y bien cuidado rinde más que uno de gama alta descuidado. Por eso la [guía de aceros](/cuchillos/bushcraft-y-monte/aceros-para-cuchillos) insiste en desconfiar de las expresiones comerciales que no vienen acompañadas de datos concretos.",
          "La segunda es que la geometría manda. El grosor de la hoja, el tipo de bisel y el ángulo del filo determinan qué tareas hace bien un cuchillo mucho antes que su dureza. En un cuchillo de bushcraft, la [guía de elección](/cuchillos/bushcraft-y-monte/cuchillo-bushcraft-como-elegirlo) recomienda una hoja fija de unos 9 a 11 cm, un grosor de 3 a 4 mm y un lomo recto a 90 grados, con bisel scandi o convexo y espiga completa si vas a golpear el lomo.",
          "La tercera es que un cuchillo sin filo es un cuchillo peligroso: obliga a apretar más y el resbalón llega antes. Aprender a [afilar con piedra](/cuchillos/aceros-y-afilado/como-afilar-un-cuchillo) antes de gastar más en acero es, casi siempre, la mejor inversión.",
        ],
      },
      {
        h: "Carbono o inoxidable, en dos líneas",
        p: [
          "Los aceros al carbono se afilan con facilidad y se oxidan si no los secas; los inoxidables piden menos cuidados y suelen afilarse con algo más de esfuerzo. Entre ambos están los semiinoxidables, y por encima los aceros de polvo, que retienen mejor el filo a cambio de un afilado más exigente. Ninguno es «el mejor»: la guía de aceros propone elegir según el uso, el mantenimiento que vayas a hacer y tu experiencia.",
        ],
      },
      {
        h: "La parte legal no es un detalle",
        p: [
          "En España casi todos los cuchillos y navajas son de tenencia libre para mayores de edad, pero hay excepciones que conviene conocer antes de comprar: están prohibidos los puñales, las navajas automáticas y los bastones-estoque, y las navajas de apertura manual no pueden superar los 11 cm de hoja medidos desde el tope del mango. Portar un arma blanca fuera de casa exige una necesidad que valoran los agentes según las circunstancias, de modo que lo prudente es llevar el cuchillo guardado en la mochila y solo para una actividad que lo justifique.",
          "Todo está desarrollado, con los artículos del Reglamento de Armas, en [Cuchillos y navajas en España: qué dice la ley](/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley), y tienes una herramienta que lo aplica caso a caso: el [comprobador de navajas y cuchillos](/herramientas/comprobador-de-navaja). Si dudas, acude a las fuentes oficiales o a un profesional: esta web es informativa y no sustituye el asesoramiento jurídico.",
        ],
      },
      {
        h: "Cómo tratamos los datos de modelos concretos",
        p: [
          "Además de las guías, publicamos [directorios de modelos](/equipo) y fichas técnicas. Aplican una regla sencilla: los datos proceden de la página del fabricante, con la fecha de consulta visible; lo que el fabricante no publica se indica como no publicado, y no se rellena de memoria. No damos precios ni valoraciones, y no decimos que hayamos probado nada que no hayamos probado. Algunos enlaces son de afiliación de Amazon; la [página de afiliación](/afiliados) explica qué significa y qué no cambia.",
        ],
      },
    ],
    faq: [
      { q: "¿Qué cuchillo es mejor para empezar en bushcraft?", a: "Uno de hoja fija de unos 9 a 11 cm, con un grosor de 3 a 4 mm, lomo recto, bisel scandi o convexo y funda fiable. La [guía para elegir un cuchillo de bushcraft](/cuchillos/bushcraft-y-monte/cuchillo-bushcraft-como-elegirlo) detalla cada criterio y por qué importa." },
      { q: "¿Es legal llevar un cuchillo al monte?", a: "Depende del tipo de cuchillo y de la necesidad que justifique llevarlo. Las navajas automáticas y los puñales están prohibidos, y las navajas manuales no pueden pasar de 11 cm de hoja. Lo prudente es llevarlo guardado y solo para una actividad que lo justifique; la [guía de normativa](/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley) explica los supuestos." },
      { q: "¿Acero al carbono o inoxidable?", a: "El carbono se afila con más facilidad pero se oxida si no se seca y se aceita; el inoxidable pide menos mantenimiento. La elección depende de cuánto cuidado vas a dedicarle, según la [guía de aceros](/cuchillos/bushcraft-y-monte/aceros-para-cuchillos)." },
      { q: "¿Qué hago antes de gastar más en un cuchillo mejor?", a: "Aprender a afilar y a mantener el que ya tienes. Un filo bien formado y un cuchillo limpio y seco rinden más que una mejora de acero sin técnica." },
    ],
  },

  "es:hub:equipamiento-bushcraft": {
    sections: [
      {
        h: "Qué entendemos por equipamiento de bushcraft",
        p: [
          "El equipamiento de bushcraft es el material con el que se trabaja en el monte: la mochila que lo transporta todo, las herramientas de corte, el fuego y el agua. Es distinto del equipo de dormir y cocinar, que tiene su propio tema en [equipamiento de acampada](/equipamiento-acampada), y del cuchillo, que tiene el suyo en [cuchillos](/cuchillos). Aquí tratamos lo que se lleva para trabajar, encender fuego, beber con seguridad y moverse con carga.",
          "El criterio de fondo es el mismo en todas las guías: llevar poco, llevarlo bien elegido y saber usarlo. La [guía de la mochila](/equipamiento-bushcraft/mochilas/lista-mochila-de-montana) lo resume con una idea útil: aligera lo que sobra, pero nunca la seguridad.",
        ],
      },
      {
        h: "Las cuatro áreas del tema",
        ul: [
          "[Mochilas](/equipamiento-bushcraft/mochilas): los diez esenciales, qué llevar en una salida de un día y con noche fuera, cómo colocar la carga y qué errores se repiten.",
          "[Hachas y sierras](/equipamiento-bushcraft/hachas-y-sierras): cuándo conviene un hacha, cuándo basta una sierra plegable, técnicas seguras y qué dice la normativa sobre cortar madera en el monte.",
          "[Material de fuego](/equipamiento-bushcraft/material-de-fuego): ferrocerio, cerillas, mecheros y yesca, y por qué conviene llevar más de un método.",
          "[Agua](/equipamiento-bushcraft/agua): cuánta llevar, de dónde sacarla y cómo tratarla con filtro, desinfección química o hervido.",
        ],
      },
      {
        h: "Primero la seguridad, después el peso",
        p: [
          "Reducir peso es un objetivo razonable, pero tiene un orden. Los diez esenciales de montaña (orientación, protección solar, abrigo, iluminación, botiquín, fuego, reparaciones, comida, agua y refugio de emergencia) no se aligeran; se aligera lo demás. La [guía de la mochila](/equipamiento-bushcraft/mochilas/lista-mochila-de-montana) propone un sistema de tres capas para la ropa, llevar una muda y empaquetar con el peso cerca de la espalda, agrupando el contenido en bolsas.",
          "La herramienta [Peso de mochila y lista de equipo](/herramientas/peso-de-mochila) permite anotar cada elemento con su peso real y comparar el total con tu propio peso. Todo se guarda en tu navegador y no se envía a ningún servidor.",
        ],
      },
      {
        h: "Dos herramientas que se complementan: cuchillo, sierra y hacha",
        p: [
          "Casi nadie necesita las tres. Un cuchillo fijo bien elegido cubre el trabajo fino, una sierra plegable resuelve el corte de ramas con poco peso y poco riesgo, y el hacha solo compensa cuando vas a procesar madera de más grosor y puedes llevar el peso extra. La [guía de hacha o sierra](/equipamiento-bushcraft/hachas-y-sierras/hacha-bushcraft) lo plantea como una decisión por uso, no por afición: el hacha es potente y peligrosa, y exige un tocón estable, el círculo de seguridad y la postura correcta.",
          "Y recuerda que cortar o recoger leña no siempre está permitido. Consulta la normativa de la zona antes de salir; la mayoría de espacios naturales protegidos tienen reglas propias sobre el fuego y la madera.",
        ],
      },
      {
        h: "Agua y fuego: dos sistemas con respaldo",
        p: [
          "En ambos casos la recomendación es tener más de una forma de resolver el problema. Para el agua, combina métodos: filtro, desinfección química y hervido según la salida, y no te fíes de la apariencia del agua. Para el fuego, un kit con tres métodos (mechero, cerillas y ferrocerio) reduce el riesgo de quedarte sin forma de encender. Lee antes si puedes encender fuego donde vas: en muchas zonas y épocas está prohibido, y el hornillo suele ser la primera opción.",
        ],
      },
      {
        h: "Cómo usar los directorios de material",
        p: [
          "Cada subtema tiene un directorio con modelos concretos, explicados uno a uno: qué es, para quién encaja y qué comprobar antes de comprarlo. No son una clasificación ni una prueba comparativa. Los datos de las fichas proceden del fabricante y llevan la fecha de consulta; lo que no publica se indica como tal. Algunos enlaces son de afiliación, como explica la [página de afiliación](/afiliados).",
        ],
      },
    ],
    faq: [
      { q: "¿Qué debe llevar siempre la mochila de montaña?", a: "Los diez esenciales: orientación, protección solar, abrigo, iluminación, botiquín, fuego, reparaciones, comida, agua y refugio de emergencia. La [guía de la mochila](/equipamiento-bushcraft/mochilas/lista-mochila-de-montana) explica por qué cada uno está en la lista." },
      { q: "¿Hacha o sierra plegable?", a: "Para casi todos los usos de una salida, una sierra plegable es más ligera y más segura. El hacha compensa solo si vas a procesar madera gruesa y puedes asumir el peso; la [guía](/equipamiento-bushcraft/hachas-y-sierras/hacha-bushcraft) lo desarrolla." },
      { q: "¿Se puede beber agua de un arroyo de montaña?", a: "No conviene fiarse de su apariencia: hay que tratarla. Se puede filtrar, desinfectar con productos químicos o hervir, y lo más fiable es combinar métodos. Detalle en [Agua en la montaña](/equipamiento-bushcraft/agua/agua-en-la-montana)." },
    ],
  },

  "es:hub:equipamiento-acampada": {
    sections: [
      {
        h: "Qué cubre el equipamiento de acampada",
        p: [
          "Este tema reúne lo necesario para dormir y comer fuera de casa: el refugio (tienda, tarp, hamaca o vivac), el aislamiento (saco y esterilla) y la cocina (hornillo). Es el equipo que decide si una noche en el monte es cómoda o miserable, y por eso conviene elegirlo con criterio y no por apariencia. El material de trabajo, como la mochila, el hacha o el filtro de agua, está en [equipamiento de bushcraft](/equipamiento-bushcraft).",
        ],
      },
      {
        h: "Los cuatro subtemas",
        ul: [
          "[Tiendas de campaña](/equipamiento-acampada/tiendas-de-campana): cómo definir el uso, qué estructura encaja con el terreno y la estación, y qué comparar más allá de la columna de agua y el precio.",
          "[Sacos de dormir](/equipamiento-acampada/sacos-de-dormir): cómo leer las temperaturas, plumón frente a sintético y por qué la esterilla es la mitad del sistema.",
          "[Hornillos](/equipamiento-acampada/hornillos): gas, alcohol, multicombustible y leña, con consumo, rendimiento en frío y seguridad.",
          "[Hamacas y vivac](/equipamiento-acampada/hamacas-y-vivac): refugios ligeros para dormir fuera, desde el tarp y la hamaca hasta la funda de vivac.",
        ],
      },
      {
        h: "Dormir fuera es un sistema, no un producto",
        p: [
          "Las guías insisten en una idea: el descanso depende de varias piezas que trabajan juntas. En una hamaca, por ejemplo, intervienen la tela, la suspensión, el tarp y el aislamiento inferior, y colgarla mal o dejar la espalda sin aislar anula el resto. En un saco, la temperatura de confort manda sobre la de límite, y la esterilla y su valor R importan tanto como el relleno. En una tienda, la ventilación, las costuras, las varillas y el suelo pesan más que una cifra de columna de agua.",
          "Por eso conviene decidir primero el uso (cuántas noches, qué estación, cuánto peso se puede cargar) y solo entonces mirar modelos. Elegir al revés suele terminar en material que sobra o que falta.",
        ],
      },
      {
        h: "Seguridad y normas que condicionan la elección",
        p: [
          "Tres reglas se repiten. La primera: nunca se cocina dentro de la tienda. La segunda: acampar y vivaquear están regulados y varían según la zona y la época; consulta la normativa y respétala antes de decidir dónde dormir. La tercera: avisa de tu ruta, lleva abrigo suficiente y renuncia a tiempo si el tiempo se tuerce. La [guía de vivac](/equipamiento-acampada/hamacas-y-vivac/vivac-para-principiantes) desarrolla cómo gestionar la condensación, aislar del suelo y elegir un lugar sin riesgos de terreno.",
        ],
      },
      {
        h: "Por dónde empezar si estás empezando",
        p: [
          "Si no estás seguro, una cúpula sencilla complementada con un tarp es una forma de aprender sin gastar mucho: la tienda resuelve el refugio básico y el tarp enseña a montar, tensar y anclar. Después puedes decidir si te interesa más la hamaca, el vivac con funda o una tienda de montaña más ligera. Para organizar la primera noche, la [lista de vivac](/descargas) es una ficha en PDF gratuita que puedes imprimir.",
        ],
      },
      {
        h: "Cómo usar los directorios",
        p: [
          "Cada subtema incluye un directorio de modelos explicados uno a uno, con para quién encaja cada uno y qué comprobar antes de comprarlo. No son pruebas ni rankings. Los datos de las fichas son del fabricante, con fecha de consulta, y los enlaces a Amazon son de afiliación (más en la [página de afiliación](/afiliados)).",
        ],
      },
    ],
    faq: [
      { q: "¿Qué temperatura de saco de dormir debo mirar?", a: "La de confort. Las de límite y extrema son referencias de supervivencia, no de descanso. Elige con margen de seguridad según tu perfil y las noches reales que vas a pasar, como explica la [guía de sacos](/equipamiento-acampada/sacos-de-dormir/saco-de-dormir-temperaturas)." },
      { q: "¿Se puede cocinar dentro de la tienda?", a: "No. Es una regla de seguridad que se repite en todas nuestras guías: ventilación insuficiente y riesgo de incendio. Cocina fuera, con el hornillo estable y protegido del viento." },
      { q: "¿Tienda, hamaca o vivac para empezar?", a: "Una cúpula sencilla suele ser lo más fácil, y un tarp complementa para aprender. La hamaca y el vivac piden más técnica de aislamiento y elección de lugar." },
    ],
  },

  "es:hub:consejos-bushcraft": {
    sections: [
      {
        h: "Qué encontrarás en consejos de bushcraft",
        p: [
          "Este tema reúne las técnicas y los hábitos del bushcraft: por dónde empezar, cómo hacer fuego cuando está permitido, cómo montar un refugio, qué nudos aprender y cómo prepararte para que una salida salga bien y, si algo falla, sepas qué hacer. Son guías largas y sin atajos, escritas para que se puedan practicar cerca de casa antes de depender de ellas.",
        ],
      },
      {
        h: "Tres subtemas, en el orden en que conviene leerlos",
        ol: [
          "[Iniciación](/consejos-bushcraft/iniciacion): qué es el bushcraft y qué no es, un plan de aprendizaje en ocho pasos y un calendario realista para el primer año.",
          "[Fuego y refugio](/consejos-bushcraft/fuego-y-refugio): cómo hacer fuego, cómo hacerlo sin mechero, cómo usar el ferrocerio, cómo montar un tarp y los cuatro nudos que resuelven casi todo.",
          "[Seguridad](/consejos-bushcraft/seguridad): botiquín, primeros auxilios básicos, cuándo llamar al 112 y qué incluir en un kit de supervivencia.",
        ],
      },
      {
        h: "Domina el abrigo antes que el fuego",
        p: [
          "Es una de las ideas más repetidas de la [guía para principiantes](/consejos-bushcraft/iniciacion/bushcraft-para-principiantes), y tiene lógica: el frío y la humedad son un riesgo mayor que la falta de fuego. La ropa en tres capas, un refugio razonable y comida y agua suficientes resuelven más situaciones que cualquier técnica de encendido. El fuego viene después, y siempre con una comprobación previa: ¿está permitido aquí y ahora?",
          "La [guía de fuego](/consejos-bushcraft/fuego-y-refugio/como-hacer-fuego) arranca precisamente por esa pregunta y detalla el triángulo del fuego, las tres etapas del combustible (yesca, astillas y leña), cómo apagarlo del todo y por qué el hornillo suele ser la primera opción.",
        ],
      },
      {
        h: "Cómo aprender sin hacerte daño",
        p: [
          "Las guías coinciden en un método: compra poco y bueno, aprende a usarlo, practica cerca de casa y haz una primera noche corta y cercana, con evaluación al volver. Practicar por fases y anotar los resultados funciona mejor que intentar técnicas difíciles en el monte. Los nudos, por ejemplo, se aprenden en diez minutos al día durante un mes, y el [tarp](/consejos-bushcraft/fuego-y-refugio/como-montar-un-tarp) se ensaya en el jardín antes de depender de él.",
          "Para quien prefiere un orden cerrado, el ebook [Bushcraft desde cero](/ebooks/bushcraft-desde-cero) reúne siete guías de este tema en un PDF que se lee sin conexión; todas ellas siguen disponibles gratis en la web.",
        ],
      },
      {
        h: "Respeto al entorno y a la normativa",
        p: [
          "Practicar bushcraft en España implica cumplir normas sobre fuego, acampada, corte de madera y espacios protegidos, que varían según la comunidad autónoma, el municipio y la época del año. Las guías remiten a las fuentes oficiales y animan a consultar antes de salir. También piden dejar el lugar mejor de como se encontró, apagar el fuego por completo y no cortar árboles vivos.",
        ],
      },
      {
        h: "Una advertencia necesaria",
        p: [
          "Lo que publicamos es divulgativo y no sustituye la formación presencial ni el consejo de un profesional sanitario. Un curso de primeros auxilios en montaña enseña con práctica lo que un texto solo resume. Ante una urgencia, llama al 112.",
        ],
      },
    ],
    faq: [
      { q: "¿Por dónde empiezo en el bushcraft?", a: "Por la planificación, la ropa, los nudos, el refugio y las herramientas básicas, con un plan de aprendizaje en ocho pasos y una primera noche corta y cercana. Está desarrollado en la [guía para principiantes](/consejos-bushcraft/iniciacion/bushcraft-para-principiantes)." },
      { q: "¿Se puede hacer fuego en cualquier sitio?", a: "No. Antes de encender hay que comprobar que es legal y seguro; en muchas zonas y épocas está prohibido. La [guía de fuego](/consejos-bushcraft/fuego-y-refugio/como-hacer-fuego) empieza por ahí." },
      { q: "¿Qué nudos conviene aprender primero?", a: "Cuatro: as de guía, ballestrinque, nudo tensor y vuelta con dos cotes. Sirven para acampada, no para asegurar personas. Paso a paso en [nudos de acampada](/consejos-bushcraft/fuego-y-refugio/nudos-basicos-de-acampada)." },
    ],
  },
};
