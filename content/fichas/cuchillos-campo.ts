import type { Ficha } from "./types";

const CHECKED = "2026-12-20";

/** Cuchillos de hoja fija: bushcraft y monte, y supervivencia. */
export const CUCHILLOS_CAMPO: Ficha[] = [
  {
    slug: "morakniv-companion",
    cluster: "cuchillos", sub: "bushcraft-y-monte",
    brand: "Morakniv", name: "Companion (C)", mpn: "11863",
    query: "Morakniv Companion acero al carbono",
    title: "Morakniv Companion (C): datos, para quién es y alternativas",
    description: "Ficha del Morakniv Companion en acero al carbono: hoja de 104 mm, 118 g y bisel scandi, con límites, cálculos propios y alternativas.",
    answer: "El Morakniv Companion (C) es un cuchillo de hoja fija de 104 mm, 2 mm de grosor y 118,4 g, con acero al carbono y bisel scandi. Encaja en quien quiere un cuchillo de campo ligero para tallar y preparar comida, no uno para golpear la hoja.",
    forWho: ["Quien empieza en bushcraft y quiere un cuchillo de hoja fija ligero.", "Tareas de tallado, yesca fina, cuerda y cocina de campamento.", "Quien está dispuesto a secar y aceitar un acero al carbono."],
    notFor: ["Partir leña golpeando la hoja: la hoja es fina (2 mm) y la espiga es la estándar de Morakniv, no pasante.", "Quien no quiere cuidar la oxidación y prefiere un acero inoxidable."],
    specs: [["Referencia", "11863"], ["Longitud de hoja", "104,0 mm"], ["Grosor de hoja", "2,0 mm"], ["Longitud del cuchillo", "219,0 mm (longitud total de producto: 233,0 mm)"], ["Peso", "118,4 g"], ["Acero", "Carbono alemán C100S (C.D. Wälzholz); dureza nominal 58,5 HRC"], ["Filo", "Bisel scandi"], ["Mango", "Polímero moldeado con superficie de goma TPE y protección de dedos"], ["Funda", "Polipropileno, ambidiestra, con clip de cinturón incluida"]],
    source: { url: "https://www.morakniv.com/en-eu/products/companion-c", label: "Morakniv, página del Companion (C)", checked: CHECKED },
    missing: ["La página no indica si la espiga es completa; no lo damos por hecho.", "No publica el ángulo exacto del bisel en esta referencia."],
    sections: [
      { h: "Qué es y qué lo distingue", p: [
        "El Companion es la entrada a la gama de campo de Morakniv. En la versión (C) usa acero al carbono C100S con una dureza nominal de 58,5 HRC y un bisel scandi, es decir, un bisel único y plano que arranca casi desde el lomo. Ese bisel es el que hace que sea fácil de afilar con una piedra y que corte la madera con poca fuerza.",
        "Es un cuchillo delgado: 2,0 mm de grosor de hoja frente a los 3,2 mm de los Garberg y Bushcraft Black que el mismo fabricante vende. Esa delgadez es su razón de ser, no un defecto: corta mejor, pesa menos y pide más cuidado en el uso."] },
      { h: "Cómo leer los números", p: [
        "Con 118,4 g y 104 mm de hoja, el Companion pesa 1,14 g por milímetro de hoja. El Bushcraft Black de Morakniv sale a 1,49 g/mm y el Garberg a 1,90 g/mm. Para el trabajo de un día, la diferencia no se nota; en la mano, sí: es un cuchillo que se olvida en el cinturón.",
        "La hoja ocupa el 47,5 % de la longitud del cuchillo (104 de 219 mm). Es una proporción muy habitual en cuchillos de bushcraft: suficiente hoja para controlar el corte y mango para sujetar con comodidad."] },
      { h: "El acero al carbono: lo que implica", p: [
        "El acero al carbono se afila con facilidad y mantiene bien el filo, pero se oxida si se guarda húmedo y se mancha con alimentos ácidos. El propio fabricante vende la versión inoxidable como Companion (S). Elegir entre las dos es decidir si quieres secar y aceitar la hoja a cambio de ese comportamiento de filo, o despreocuparte.",
        "Si vas a usarlo en cocina de campamento, límpialo y sécalo después de cada uso. Una película de aceite vegetal o mineral para guardarlo es suficiente en la mayoría de los casos."] },
      { h: "Qué no hay que pedirle", p: [
        "Una hoja de 2 mm con la espiga estándar de Morakniv no es una herramienta para golpear con un palo (batoning). Si ese es tu uso, el mismo fabricante ofrece el Garberg con espiga completa, que comparamos en su ficha. Para tallar, sacar virutas de yesca o preparar una cuña, el grosor de este Companion es una ventaja."] },
    ],
    calc: [
      { label: "Peso por mm de hoja", value: "1,14 g/mm", how: "118,4 g / 104 mm" },
      { label: "Hoja sobre longitud del cuchillo", value: "47,5 %", how: "104 mm / 219 mm" },
      { label: "Grosor frente al Garberg", value: "62,5 % del grosor (2,0 / 3,2 mm)", how: "datos de las fichas oficiales de ambos" },
    ],
    cmp: { grams: 118, key: ["Hoja", "104 mm, 2,0 mm de grosor"] },
    limits: ["Acero al carbono: se oxida si no se cuida.", "Hoja fina: no está pensada para golpearla.", "No hemos probado este cuchillo: los datos son del fabricante."],
    alternatives: [{ slug: "morakniv-bushcraft-black", why: "Misma marca, hoja más gruesa y recubrimiento negro DLC." }, { slug: "morakniv-garberg", why: "Espiga completa para golpear la hoja, a cambio de más peso." }, { slug: "ka-bar-becker-bk2", why: "El extremo opuesto: hoja de 6,35 mm y casi 454 g." }],
    guides: ["knife-guide", "hunting-knife", "sharpening"],
    tool: "knife-checker", legal: true,
    updated: CHECKED,
  },
  {
    slug: "morakniv-bushcraft-black",
    cluster: "cuchillos", sub: "bushcraft-y-monte",
    brand: "Morakniv", name: "Bushcraft Black Blade (C)", mpn: "12490",
    query: "Morakniv Bushcraft Black Blade carbono",
    title: "Morakniv Bushcraft Black (C): ficha técnica y para quién es",
    description: "Ficha del Morakniv Bushcraft Black Blade (C): hoja de 109 mm y 3,2 mm, acero C100S con DLC negro y 162 g. Datos oficiales, límites y alternativas.",
    answer: "El Morakniv Bushcraft Black Blade (C) es un cuchillo de hoja fija de 109 mm y 3,2 mm de grosor, con acero al carbono C100S recubierto de DLC negro y 161,9 g. Es un paso por encima del Companion en robustez sin llegar a la espiga completa del Garberg.",
    forWho: ["Quien quiere un cuchillo de campo algo más robusto que el Companion.", "Quien valora un recubrimiento negro que proteja la hoja de la oxidación superficial.", "Trabajo de campamento: tallar, preparar yesca, cuerda y leña fina."],
    notFor: ["Quien quiera espiga completa para golpear la hoja con frecuencia.", "Quien prefiera una hoja sin recubrimiento para ver y tratar el acero directamente."],
    specs: [["Referencia", "12490"], ["Longitud de hoja", "109,0 mm"], ["Grosor de hoja", "3,2 mm"], ["Longitud del cuchillo", "232,0 mm (longitud de producto: 258,0 mm)"], ["Peso", "161,9 g"], ["Acero", "Carbono C100S (C.D. Wälzholz, Alemania); dureza nominal 57,5 HRC"], ["Recubrimiento", "DLC (carbono tipo diamante), negro"], ["Filo", "Scandi, ángulo total 26–28° y de filo 37–39°"], ["Espiga", "Espiga estándar de Morakniv"], ["Mango", "Goma TPE antideslizante con protección de dedos"], ["Funda", "Polipropileno negro incluida, orientación derecha"], ["Compatible con ferrocerio", "Sí, según el fabricante"]],
    source: { url: "https://www.morakniv.com/en-eu/products/bushcraft-blackblade-c", label: "Morakniv, página del Bushcraft Black Blade (C)", checked: CHECKED },
    missing: ["No indica el espesor del recubrimiento DLC ni su dureza."],
    sections: [
      { h: "Dónde encaja en la gama", p: [
        "Morakniv vende tres escalones de cuchillo de campo que se parecen a simple vista y cambian en lo que importa. El Companion tiene 2,0 mm de hoja, este Bushcraft Black tiene 3,2 mm y el Garberg mantiene 3,2 mm pero con espiga completa. El Bushcraft Black es el escalón del medio: hoja gruesa con espiga estándar, a unos 160 g.",
        "Esa hoja de 3,2 mm aguanta mejor el trabajo con palanca, como abrir una rama o sacar una astilla de una cuña, que la del Companion. No la convierte en una herramienta de golpeo: para eso el fabricante propone el Garberg."] },
      { h: "El recubrimiento negro", p: [
        "La hoja lleva un recubrimiento DLC (carbono tipo diamante) negro sobre acero al carbono. Su función práctica es reducir la oxidación superficial y la reflexión. Que el acero de debajo sea al carbono no cambia: si el filo se afila hasta quitar el recubrimiento, esa zona vuelve a ser acero desnudo y necesita el mismo cuidado que cualquier hoja al carbono.",
        "Esto tiene una consecuencia práctica: cada vez que afilas, retiras parte del recubrimiento en el bisel. Por eso es habitual que el filo acabe con aspecto plateado y el resto de la hoja siga negro."] },
      { h: "Mango y funda", p: [
        "El mango es de goma TPE con un diseño antideslizante y protección de dedos, de modo que mantiene el agarre con las manos mojadas. La funda de polipropileno viene incluida y la página oficial de esta referencia la describe con orientación derecha; compruébalo si eres zurdo.",
        "El fabricante indica que el cuchillo es compatible con ferrocerio: el lomo está preparado para rascar chispas, un detalle útil si quieres practicar encendido sin un rascador aparte."] },
      { h: "Comparado con lo que cuesta cuidar", p: [
        "Un cuchillo al carbono con recubrimiento pide menos mimo que uno sin recubrir, pero no es inoxidable. Si tu prioridad es olvidarte del mantenimiento, el Garberg inoxidable de la misma marca o una navaja inoxidable cubren ese hueco. Si lo que quieres es un cuchillo de talla con algo más de cuerpo, este es el punto de equilibrio de la gama."] },
    ],
    calc: [
      { label: "Peso por mm de hoja", value: "1,49 g/mm", how: "161,9 g / 109 mm" },
      { label: "Hoja sobre longitud del cuchillo", value: "47 %", how: "109 mm / 232 mm" },
      { label: "Grosor frente al Companion", value: "+60 % (3,2 frente a 2,0 mm)", how: "datos de las fichas oficiales" },
    ],
    cmp: { grams: 162, key: ["Hoja", "109 mm, 3,2 mm de grosor"] },
    limits: ["Acero al carbono bajo el recubrimiento.", "Espiga estándar, no completa.", "No hemos probado este cuchillo: los datos son del fabricante."],
    alternatives: [{ slug: "morakniv-companion", why: "Más fino y ligero (118 g)." }, { slug: "morakniv-garberg", why: "Mismo grosor de hoja pero espiga completa." }, { slug: "gerber-strongarm", why: "Otro cuchillo de espiga completa con funda MOLLE." }],
    guides: ["knife-guide", "hunting-knife", "steels"],
    tool: "knife-checker", legal: true,
    updated: CHECKED,
  },
  {
    slug: "morakniv-garberg",
    cluster: "cuchillos", sub: "bushcraft-y-monte",
    productIds: ["morakniv-garberg", "morakniv-garberg-supervivencia"],
    brand: "Morakniv", name: "Garberg", mpn: "Variantes S (inoxidable) y Black Blade C (carbono con DLC)",
    query: "Morakniv Garberg",
    title: "Morakniv Garberg: espiga completa, datos y alternativas",
    description: "Ficha del Morakniv Garberg en sus versiones inoxidable (S) y carbono con DLC (C): hoja de 109 mm, 3,2 mm y espiga completa. Datos oficiales y límites.",
    answer: "El Morakniv Garberg es un cuchillo de hoja fija de 109 mm y 3,2 mm con espiga completa, que el fabricante presenta como apto para golpear la hoja. Existe en versión inoxidable 14C28N (207 g) y en carbono C100S con DLC negro (209 g).",
    forWho: ["Quien quiere partir leña fina golpeando la hoja (batoning) con un cuchillo de la gama Morakniv.", "Quien duda entre acero inoxidable y al carbono y quiere elegir con datos.", "Quien necesita un cuchillo robusto sin pasar de unos 210 g."],
    notFor: ["Quien busca el cuchillo más ligero posible para tallar: el Companion pesa 118 g.", "Trabajo muy pesado de tala: hay cuchillos mucho más gruesos, como el Becker BK2."],
    specs: [["Longitud de hoja", "109,0 mm (ambas versiones)"], ["Grosor de hoja", "3,2 mm"], ["Longitud total", "250,0 mm de producto; 229,0 mm de cuchillo"], ["Peso, versión S", "207,0 g"], ["Peso, versión Black Blade (C)", "209,0 g"], ["Acero, versión S", "Inoxidable 14C28N (Alleima, Suecia); 58 HRC nominal"], ["Acero, versión Black Blade (C)", "Carbono C100S (C.D. Wälzholz, Alemania); 57,5 HRC; recubrimiento DLC negro"], ["Filo", "Scandi, ángulo total 26–28° y de filo 37–39°"], ["Espiga", "Completa; la parte trasera expuesta sirve para golpear, rascar o chispear un ferrocerio"], ["Mango", "Poliamida moldeada con dibujo Dala y protección de dedos"], ["Funda", "Polipropileno negro, ambidiestra, con trabilla de cinturón"]],
    source: { url: "https://www.morakniv.com/en-us/products/garberg-s", label: "Morakniv, Garberg (S) y Garberg Black Blade (C)", checked: CHECKED },
    missing: ["La página no indica el número de referencia de ninguna de las dos versiones.", "No publica la longitud de funda ni su peso."],
    sections: [
      { h: "La espiga completa, el motivo de este cuchillo", p: [
        "En la gama Morakniv, la diferencia entre un Bushcraft Black y un Garberg no está en la hoja, que mide lo mismo (109 mm × 3,2 mm), sino en lo que hay dentro del mango. El Garberg tiene la espiga de metal recorriendo todo el mango y asomando por detrás. El fabricante la describe como utilizable para golpear, rascar o chispear un ferrocerio.",
        "Esa espiga completa es la razón por la que este cuchillo se compra para partir leña fina golpeando la hoja con un palo. Un cuchillo con espiga estándar puede hacerlo, pero el reparto de esfuerzos es peor."] },
      { h: "Inoxidable o carbono: la decisión real", p: [
        "La versión S usa el acero inoxidable 14C28N de Alleima (58 HRC nominal) y la versión Black Blade (C) usa acero al carbono C100S de 57,5 HRC con recubrimiento DLC. Los números de dureza son casi idénticos, así que no es una elección de potencia sino de mantenimiento.",
        "Si el cuchillo va a vivir en la mochila entre salidas, en ambientes húmedos o en contacto con comida, el inoxidable se perdona más. Si te gusta el comportamiento del acero al carbono y no te importa cuidarlo, la versión negra es la tuya."] },
      { h: "Cómo se compara con su propia familia", p: [
        "A 1,90 g por milímetro de hoja, el Garberg es casi un 70 % más pesado por milímetro que el Companion (1,14 g/mm). Ese peso extra es el que paga la espiga completa y el mango más grande. Para tallar finamente durante horas, el Companion es más cómodo; para trabajar con palo y cuchillo, el Garberg es el que no se queja.",
        "Frente al Becker BK2, que triplica el grosor de hoja con 6,35 mm, el Garberg es un cuchillo medio, que se puede llevar todo el día en el cinturón."] },
      { h: "Qué comprobar al comprar", p: [
        "Al ser un modelo con dos versiones muy parecidas, la búsqueda en Amazon puede mostrar ambas más variantes de color. Mira que la descripción diga Garberg (S) o Garberg Black Blade (C) para tener el acero que quieres. No damos referencia porque la página oficial no la publica."] },
    ],
    calc: [
      { label: "Peso por mm de hoja", value: "1,90 g/mm (S) y 1,92 g/mm (C)", how: "207 g / 109 mm y 209 g / 109 mm" },
      { label: "Hoja sobre longitud del cuchillo", value: "48 %", how: "109 mm / 229 mm" },
      { label: "Peso frente al Companion", value: "+75 % (207 g frente a 118,4 g)", how: "datos de las fichas oficiales" },
    ],
    cmp: { grams: 207, key: ["Espiga", "Completa; hoja 109 × 3,2 mm"] },
    limits: ["Pesa casi el doble que el Companion.", "Dos versiones con aceros distintos: comprueba cuál compras.", "No hemos probado este cuchillo: los datos son del fabricante."],
    alternatives: [{ slug: "morakniv-bushcraft-black", why: "Misma hoja, con espiga estándar." }, { slug: "ka-bar-becker-bk2", why: "Hoja de 6,35 mm para trabajo mucho más duro." }, { slug: "gerber-strongarm", why: "Espiga completa y funda MOLLE." }],
    guides: ["survival-knife", "knife-guide", "steels"],
    tool: "knife-checker", legal: true,
    updated: CHECKED,
  },
  {
    slug: "ka-bar-becker-bk2",
    cluster: "cuchillos", sub: "supervivencia",
    productIds: ["ka-bar-becker-bk2"],
    brand: "KA-BAR", name: "Becker BK2 Companion", mpn: "BK2",
    query: "KA-BAR Becker BK2 Campanion",
    title: "KA-BAR Becker BK2: hoja de 6,35 mm, datos y alternativas",
    description: "Ficha del KA-BAR Becker BK2 Companion: hoja de 133 mm y 6,35 mm en acero 1095 Cro-Van, 454 g. Datos oficiales, para quién es y qué le falta.",
    answer: "El Becker BK2 es un cuchillo de hoja fija muy gruesa: 133 mm de largo, 6,35 mm de grosor y unos 454 g, en acero 1095 Cro-Van. Es una herramienta de trabajo duro para quien acepta el peso, no un cuchillo de tallado fino.",
    forWho: ["Quien quiere una herramienta de hoja muy gruesa para trabajo duro y golpeo.", "Quien acepta llevar casi medio kilo en el cinturón o la mochila.", "Quien valora un acero al carbono resistente y sencillo de afilar."],
    notFor: ["Tallado fino, preparación de comida y tareas ligeras: el grosor estorba.", "Quien quiere el cuchillo más ligero posible.", "Quien no quiere cuidar la oxidación del acero al carbono."],
    specs: [["Longitud total", "10,5 in (266,7 mm)"], ["Longitud de hoja", "5,25 in (133,4 mm)"], ["Grosor de hoja", "0,25 in (6,35 mm)"], ["Ancho de hoja", "1,625 in (41,3 mm)"], ["Acero", "1095 Cro-Van; dureza 56–58 HRC"], ["Forma y afilado", "Punta drop point, afilado plano; ángulo de filo 20°"], ["Peso", "1,0 lb (453,6 g)"], ["Mango", "Ultramid, negro"], ["Funda", "Rígida de plástico compatible con MOLLE (BK2S), fabricada en Taiwán"], ["Fabricación del cuchillo", "Estados Unidos"]],
    source: { url: "https://www.kabar.com/p/BK2", label: "KA-BAR, página del BK2", checked: CHECKED },
    missing: ["La página no detalla el tipo de espiga; no la damos por completa ni por parcial."],
    sections: [
      { h: "Un cuchillo hecho para castigarse", p: [
        "Con 6,35 mm de grosor, la hoja del BK2 es más de tres veces la del Companion de Morakniv (2,0 mm) y el doble que la del Garberg (3,2 mm). Es el rasgo que define a este modelo: un cuchillo corto, ancho y muy rígido, pensado para palanquear, golpear y trabajar la madera con fuerza.",
        "El acero 1095 Cro-Van de 56–58 HRC es un acero al carbono con cromo y vanadio. Se afila bien y tolera golpes, a cambio de pedir cuidado contra la oxidación."] },
      { h: "El peso es el precio", p: [
        "Casi 454 g significan 3,40 g por milímetro de hoja, tres veces el Companion de Morakniv (1,14 g/mm). En una salida de un día se nota, y en un cinturón mucho más. Es un cuchillo que compensa si vas a usar su masa, no si lo llevas de reserva.",
        "A cambio, el cuchillo no tiene los puntos débiles de uno fino: la hoja de 6,35 mm no se dobla con las cargas que sí preocuparían en una de 2 mm."] },
      { h: "Corte frente a robustez", p: [
        "Una hoja tan gruesa no corta con la misma facilidad en tareas finas: el bisel parte de un grosor mayor y la hoja se mete peor en madera o en comida. Con un afilado plano y un ángulo de filo de 20 grados el filo es generoso, pero el cuerpo de la hoja sigue siendo el que manda. Si tu uso incluye comida, tallado y cuerda, un cuchillo de cuerpo más fino los hace mejor."] },
      { h: "Funda y normativa", p: [
        "La funda incluida es de plástico rígido y compatible con MOLLE, útil para engancharla a una mochila o un chaleco. Con 133 mm de hoja, este cuchillo supera los 11 cm: antes de llevarlo fuera del campo, consulta la guía de normativa y la herramienta de comprobación. No afirmamos que un modelo concreto sea legal en cualquier circunstancia."] },
    ],
    calc: [
      { label: "Peso por mm de hoja", value: "3,40 g/mm", how: "453,6 g / 133,4 mm" },
      { label: "Hoja sobre longitud total", value: "50 %", how: "5,25 in / 10,5 in" },
      { label: "Grosor frente al Companion de Morakniv", value: "3,2 veces (6,35 frente a 2,0 mm)", how: "datos de las fichas oficiales" },
    ],
    cmp: { grams: 454, key: ["Hoja", "133 mm, 6,35 mm de grosor"] },
    limits: ["Pesado: unos 454 g.", "Acero al carbono: pide secado y aceite.", "Hoja de más de 11 cm: revisar normativa.", "No hemos probado este cuchillo: los datos son del fabricante."],
    alternatives: [{ slug: "morakniv-garberg", why: "Espiga completa y la mitad del peso." }, { slug: "gerber-strongarm", why: "Funda MOLLE y menor peso declarado." }, { slug: "morakniv-bushcraft-black", why: "Un cuchillo más fino para tallar." }],
    guides: ["survival-knife", "law", "steels"],
    tool: "knife-checker", legal: true,
    updated: CHECKED,
  },
  {
    slug: "gerber-strongarm",
    cluster: "cuchillos", sub: "supervivencia",
    brand: "Gerber", name: "StrongArm (Coyote/Camp)", mpn: "1069216 (variante Camp gris consultada)",
    query: "Gerber StrongArm cuchillo hoja fija",
    title: "Gerber StrongArm: datos oficiales y contradicciones",
    description: "Ficha del Gerber StrongArm: acero 420HC, espiga completa, 228 mm de longitud total y funda MOLLE. Datos oficiales y los que la web contradice.",
    answer: "El Gerber StrongArm es un cuchillo de hoja fija de 228 mm de longitud total, acero 420HC, espiga completa y funda MOLLE multimontaje. La página oficial da dos longitudes de hoja distintas, así que la longitud de hoja no se publica aquí.",
    forWho: ["Quien busca un cuchillo de espiga completa con funda MOLLE para mochila o chaleco.", "Quien prefiere un acero 420HC sencillo de mantener.", "Quien quiere llevar el cuchillo en varias posiciones (scout o gota)."],
    notFor: ["Quien necesita saber la longitud exacta de hoja antes de comprar: la fuente se contradice.", "Quien prefiere un acero de gama alta."],
    specs: [["Longitud total", "8,98 in (228,1 mm)"], ["Acero", "420HC (alto carbono inoxidable), acabado stonewash"], ["Filo", "Liso, punta drop point"], ["Espiga", "Completa; el fabricante la presenta con superficie de golpeo"], ["Mango", "Nailon con fibra de vidrio y agarre en diamante"], ["Funda", "Multimontaje compatible con MOLLE; transporte en posición scout o de gota"]],
    source: { url: "https://www.gerbergear.com/en-us/shop/knives/all-knives/strongarm-camp-grey-1069216", label: "Gerber, StrongArm Camp Grey 1069216", checked: CHECKED },
    missing: ["Longitud de hoja: la lista de características dice 4,10 in y la tabla de especificaciones 4,8 in.", "Peso: la página muestra un valor que no encaja con las dimensiones, así que no lo publicamos.", "Dureza del acero: no figura."],
    sections: [
      { h: "Por qué mostramos tan pocos datos", p: [
        "La página oficial del StrongArm que consultamos contiene dos longitudes de hoja distintas (4,10 y 4,8 pulgadas) y un peso difícil de cuadrar con el resto. Cuando una fuente se contradice, publicar uno de los valores como cierto sería inventar. Preferimos dejar el hueco y decir por qué.",
        "El dato que sí es consistente es la longitud total, 8,98 in (228,1 mm), y el acero 420HC. Con eso se puede situar el cuchillo, pero no calcular ratios fiables de peso por milímetro."] },
      { h: "Espiga completa y funda MOLLE", p: [
        "Lo que este cuchillo vende es el conjunto: espiga completa con superficie de golpeo y una funda multimontaje que se puede fijar al cinturón o a una mochila con sistema MOLLE, en posición scout o de gota. Para quien monta su equipo en una mochila táctica, ese sistema de sujeción cuenta más que la hoja.",
        "El mango de nailon con fibra de vidrio y agarre en diamante es de los que no se estropean con el uso, pero tampoco aportan calidez en mano. Es una opción funcional."] },
      { h: "El acero 420HC", p: [
        "El 420HC es un acero inoxidable de alto carbono de la familia de los aceros de entrada: se afila con facilidad y se oxida muy poco, a cambio de un filo que se desgasta antes que en aceros de gama alta. Para un cuchillo de campo que se afila con regularidad, es un compromiso razonable. No es el acero que elegirías para un cuchillo de coleccionista, ni pretende serlo."] },
      { h: "Comparar antes de decidir", p: [
        "Frente al Becker BK2, este Gerber tiene otro enfoque: funda MOLLE y un acero más sencillo, sin una hoja de 6,35 mm. Frente a los Garberg y Bushcraft Black, el StrongArm es un cuchillo de aire más táctico. Si lo tuyo es tallar y preparar yesca, los Morakniv ofrecen datos más completos y claros."] },
    ],
    calc: [
      { label: "Longitud total en centímetros", value: "22,8 cm", how: "8,98 in × 2,54" },
      { label: "Datos contradictorios en la fuente", value: "2 (longitud de hoja y peso)", how: "revisión de la página oficial el 2026-12-20" },
    ],
    cmp: { key: ["Longitud total", "228 mm; hoja no verificada"] },
    limits: ["Longitud de hoja y peso no verificables en la fuente.", "Acero 420HC, de gama de entrada.", "No hemos probado este cuchillo: los datos son del fabricante."],
    alternatives: [{ slug: "morakniv-garberg", why: "Espiga completa con datos publicados sin contradicciones." }, { slug: "ka-bar-becker-bk2", why: "Hoja mucho más gruesa y funda MOLLE." }, { slug: "morakniv-bushcraft-black", why: "Más ligero y con datos completos." }],
    guides: ["survival-knife", "law"],
    tool: "knife-checker", legal: true,
    updated: CHECKED,
  },
];
