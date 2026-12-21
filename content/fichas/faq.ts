/**
 * Preguntas frecuentes por ficha. Cada respuesta sale de los datos verificados de la propia ficha
 * (o dice expresamente que el fabricante no lo publica). Se pintan como texto visible; no llevan FAQPage.
 */
export const FAQ: Record<string, { q: string; a: string }[]> = {
  "morakniv-companion": [
    { q: "¿Se puede golpear la hoja del Companion para partir leña?", a: "No es lo que propone el fabricante para esta referencia: la hoja mide 2,0 mm y la página no indica espiga completa. Para golpear la hoja, la gama de Morakniv ofrece el Garberg, cuya espiga completa el fabricante describe como utilizable para golpear." },
    { q: "¿Qué diferencia hay entre el Companion (C) y el Companion (S)?", a: "El acero. La (C) es de carbono C100S de 58,5 HRC y se oxida si no se cuida; la (S) es la versión inoxidable de la misma familia. Esta ficha solo verifica la (C): consulta la página oficial de la (S) si te interesa." },
    { q: "¿Qué ángulo de afilado tiene?", a: "La página oficial no publica el ángulo de esta referencia. Para otros modelos Morakniv con bisel scandi indica 26–28° totales y 37–39° de filo; no lo extrapolamos al Companion sin confirmación." },
  ],
  "morakniv-bushcraft-black": [
    { q: "¿Se oxida si lleva recubrimiento negro?", a: "El acero de debajo es al carbono (C100S). El recubrimiento DLC protege la superficie, pero si el filo se afila hasta el metal, esa zona queda desnuda. Conviene secarlo y aceitarlo igual que un cuchillo al carbono sin recubrir." },
    { q: "¿Tiene espiga completa?", a: "La página oficial indica «Morakniv Standard Tang», es decir, la espiga estándar de la marca. La espiga completa con parte trasera expuesta la describe el fabricante en el Garberg." },
    { q: "¿Sirve para encender un ferrocerio?", a: "Sí, según el fabricante: la página oficial marca el cuchillo como compatible con ferrocerio. Aun así, practica antes con yesca seca y fina." },
  ],
  "morakniv-garberg": [
    { q: "¿Qué versión de Garberg me conviene, la inoxidable o la de carbono?", a: "Las durezas nominales son casi iguales (58 y 57,5 HRC). La decisión es de mantenimiento: la inoxidable 14C28N perdona más la humedad; la de carbono C100S con DLC pide secarla y aceitarla." },
    { q: "¿Cuánto pesa cada versión?", a: "207,0 g la versión S (inoxidable) y 209,0 g la Black Blade (C), según la página oficial. Los dos tienen 109 mm de hoja y 3,2 mm de grosor." },
    { q: "¿Se puede golpear la hoja para partir leña?", a: "El fabricante describe la parte trasera expuesta de la espiga completa como utilizable para golpear. Aun así, usa leña fina y un palo adecuado; una hoja de 3,2 mm no es un hacha." },
  ],
  "ka-bar-becker-bk2": [
    { q: "¿Cuánto pesa realmente el BK2?", a: "La página oficial indica 1,0 lb, unos 453,6 g. Con 133 mm de hoja y 6,35 mm de grosor, es el cuchillo más pesado de las fichas de cuchillos de campo de este lote." },
    { q: "¿La hoja de 133 mm tiene problemas legales en España?", a: "No afirmamos legalidad. La longitud de hoja supera los 11 cm que suelen citarse en la normativa; consulta la guía de normativa y la herramienta de comprobación antes de llevarlo." },
    { q: "¿Qué acero lleva?", a: "1095 Cro-Van, con dureza de 56–58 HRC según el fabricante. Es acero al carbono: seca y aceita la hoja tras usarla." },
  ],
  "gerber-strongarm": [
    { q: "¿Por qué no indicáis la longitud de hoja ni el peso?", a: "Porque la página oficial que consultamos da dos longitudes de hoja (4,10 y 4,8 pulgadas) y un peso que no encaja con las dimensiones. Preferimos no publicar un dato dudoso." },
    { q: "¿La espiga es completa?", a: "Sí, según la página oficial, que menciona espiga completa con superficie de golpeo." },
    { q: "¿Qué funda incluye?", a: "Una funda multimontaje compatible con MOLLE, con posiciones de transporte scout o de gota, según el fabricante." },
  ],
  "opinel-n8-inox": [
    { q: "¿Qué acero inoxidable lleva exactamente?", a: "El fabricante habla de acero inoxidable martensítico de origen europeo con 55–57 HRC y no nombra el grado. No lo completamos de memoria." },
    { q: "¿Se puede abrir con una mano?", a: "No está pensada para eso. El anillo Virobloc bloquea la hoja abierta y cerrada y se maneja con las dos manos." },
    { q: "¿Cuánto pesa?", a: "La página oficial de esta referencia no publica el peso ni la longitud cerrada. Sí publica 8,5 cm de hoja y 10,9 cm de mango." },
  ],
  "opinel-n8-carbono": [
    { q: "¿Se oxida la Opinel de carbono?", a: "Es un acero al carbono (XC90): se oxida si se guarda húmeda y se oscurece con alimentos ácidos. Seca la hoja tras usarla y, si va a quedar guardada, dale una gota de aceite." },
    { q: "¿Por qué se atasca la hoja a veces?", a: "El mango es de haya barnizada y la madera puede hincharse con la humedad. Déjala secar antes de guardarla; no es un defecto del acero." },
    { q: "¿Qué dureza tiene?", a: "La página oficial de la N°08 Carbon no publica la dureza HRC. La versión inoxidable sí publica 55–57 HRC, pero no es la misma aleación." },
  ],
  "victorinox-huntsman": [
    { q: "¿Qué funciones tiene la Huntsman?", a: "Quince: hoja grande y pequeña, sacacorchos, punzón, tijeras, sierra para madera, gancho multiuso, llavero, pinzas, mondadientes, abrelatas, abrebotellas, dos destornilladores y pelacables." },
    { q: "¿Cuánto pesa y cuánto mide?", a: "97 g y 91 mm según la página oficial, que no aclara si los 91 mm son con la navaja cerrada. Alto 21 mm y ancho 26 mm." },
    { q: "¿Tiene bloqueo la hoja?", a: "La página oficial de la Huntsman que consultamos no lo especifica; no lo damos por hecho. En la Spartan, en cambio, sí indica que las hojas no son bloqueables." },
  ],
  "victorinox-spartan": [
    { q: "¿Cuántas funciones tiene la Spartan y qué pesa?", a: "Doce funciones y 59 g, con 91 mm de largo cerrada, según la página oficial." },
    { q: "¿Se pueden bloquear las hojas?", a: "No. La página oficial indica que las hojas no son bloqueables ni se abren con una mano. Corta con el dedo fuera de la trayectoria de cierre." },
    { q: "¿Tiene sierra o tijeras?", a: "No: esas funciones están en la Huntsman. La Spartan incluye hojas, sacacorchos, lezna, llavero, pinzas, mondadientes, abrebotellas, abrelatas, destornilladores y pelacables." },
    { q: "¿Para quién es mejor la Spartan que la Huntsman?", a: "Para quien prioriza el peso: 59 g frente a 97 g. La Huntsman añade tres funciones, entre ellas sierra para madera y tijeras, a cambio de 38 g más. La página oficial de la Spartan indica que sus hojas no son bloqueables; la de la Huntsman no lo especifica." },
  ],
  "leatherman-wave-plus": [
    { q: "¿Cuánto pesa y mide la Wave+?", a: "8,5 oz (unos 241 g), 10,16 cm cerrada y 15,88 cm abierta, según la página oficial." },
    { q: "¿Qué garantía tiene?", a: "El fabricante indica una garantía de 25 años y que se fabrica en Portland, Oregón, con algunas piezas de origen global." },
    { q: "¿Qué longitud tiene la cuchilla?", a: "La página oficial no la publica; solo indica que las cuchillas son de acero 420HC, una lisa y otra dentada." },
  ],
  "victorinox-fibrox-chef-20": [
    { q: "¿Es un cuchillo forjado?", a: "No. La página oficial indica que no es forjado, es decir, que la hoja es estampada. Eso no lo hace peor por sí solo; cambia el peso y el tacto, no el uso básico." },
    { q: "¿Se puede lavar en el lavavajillas?", a: "El fabricante lo declara apto. Aun así, lavar a mano y secar cuida mejor el filo, y es lo que recomendamos en el directorio de cuchillos de cocina." },
    { q: "¿Qué acero lleva?", a: "La página oficial no lo indica. No lo damos de memoria: consúltalo con el fabricante si es un dato decisivo para ti." },
  ],
  "tojiro-dp-gyuto-210": [
    { q: "¿Qué significa núcleo VG10 con cobertura 13 cromo?", a: "Que el centro de la hoja, el que corta, es acero VG10 y las caras exteriores son acero inoxidable de 13 cromo. Combina un filo duro con resistencia a la oxidación." },
    { q: "¿Sirve para zurdos?", a: "Sí: la página oficial indica filo de doble bisel, utilizable por diestros y zurdos." },
    { q: "¿Se puede cortar hueso o congelados?", a: "No es lo recomendable: un núcleo duro se mella con torsión y golpes. Para huesos, usa un cuchillo más robusto." },
  ],
  "spyderco-sharpmaker": [
    { q: "¿Qué ángulos ofrece?", a: "30° (15° por lado) o 40° (20° por lado), según los agujeros de la base donde se colocan las piedras." },
    { q: "¿Sirve para reperfilar un cuchillo muy dañado?", a: "Las piedras son de alúmina cerámica media y fina, pensadas para mantener el filo. Para reperfilar, un abrasivo más agresivo, como el diamante, es más adecuado." },
    { q: "¿Pesa mucho o cabe en una mochila?", a: "La página oficial no publica peso ni dimensiones. Es un afilador de mesa con base y tapa de ABS; para el campo hay opciones más compactas." },
  ],
  "work-sharp-guided-field-sharpener": [
    { q: "¿Qué incluye el Guided Field Sharpener?", a: "Piedras de diamante gruesa (220) y fina (600), varilla cerámica, varilla cerámica para serrados, asentador de cuero, llave para puntas de flecha con trabilla y guía de usuario." },
    { q: "¿Cuánto pesa?", a: "4,6 oz, unos 130 g, según la página oficial. No publica dimensiones." },
    { q: "¿Son los ángulos por lado o inclusivos?", a: "La página solo dice 20° y 25°. No lo aclara, así que consulta el manual del fabricante antes de afilar un filo fino." },
  ],
  "gransfors-bruk-small-forest-axe": [
    { q: "¿Cuánto pesa y mide?", a: "1 kg y 50 cm, según la página oficial, que no aclara si los 50 cm son la longitud total o la del mango." },
    { q: "¿De qué es el mango?", a: "De nogal americano (hickory). La funda incluida es de cuero curtido vegetal." },
    { q: "¿Qué datos no publica el fabricante?", a: "El peso de la cabeza, el ancho del filo y el grado del acero." },
  ],
  "osprey-atmos-ag-65": [
    { q: "¿Qué carga recomienda el fabricante?", a: "De 14 a 18 kg. Si tu equipo supera ese rango, necesitas reducir peso o una mochila más grande." },
    { q: "¿Cuánto pesa la mochila vacía?", a: "2,092 kg en S/M (65 L) y 2,18 kg en L/XL (68 L), según la página oficial." },
    { q: "¿Qué talla me corresponde?", a: "La talla S/M corresponde a un torso de 43–52 cm según la página oficial; mídete el torso antes de elegir y consulta la tabla del fabricante para L/XL." },
  ],
  "deuter-futura-32": [
    { q: "¿Qué carga aguanta?", a: "El fabricante recomienda de 4 a 8 kg. Más allá, una mochila de más volumen y mejor reparto, como la de 65 L, es más cómoda." },
    { q: "¿Cuánto pesa y qué medidas tiene?", a: "1.350 g y 66 × 30 × 23 cm, según la página oficial." },
    { q: "¿Qué espalda tiene?", a: "AIRCOMFORT, con armazón de acero de muelle y espacio de ventilación entre la malla y la espalda. La longitud de espalda es de 44 a 54 cm." },
  ],
  "light-my-fire-swedish-firesteel-army": [
    { q: "¿Cuántas chispas da?", a: "Hasta 12.000 golpes, según el fabricante, con una temperatura de chispa de 2.980 °C." },
    { q: "¿Funciona mojado?", a: "La barra sí, según el fabricante. La yesca tiene que estar seca y fina para que prenda." },
    { q: "¿Qué lleva además de la barra?", a: "Un silbato integrado de 120 dB. La lista completa de piezas incluidas solo aparece en una imagen de la página oficial." },
    { q: "¿Qué debo llevar además del ferrocerio?", a: "Un segundo método de encendido, como un mechero o cerillas de tormenta, y yesca seca y fina en una bolsa estanca. La barra da la chispa; la yesca es lo que prende. La guía del ferrocerio explica cómo prepararla." },
  ],
  "lifestraw-personal": [
    { q: "¿Elimina virus?", a: "La página del producto no lo afirma: habla de bacterias, parásitos y microplásticos. Con riesgo viral, usa otro método, como hervir el agua." },
    { q: "¿Cuántos litros filtra?", a: "Hasta 4.000 litros (1.000 galones) según el fabricante; con agua turbia, la vida útil real será menor." },
    { q: "¿Qué tamaño de poro tiene?", a: "0,2 micras. El fabricante indica 46 g y 22,9 × 2,5 cm." },
  ],
  "dd-tarp-3x3": [
    { q: "¿Cuánto pesa con las piquetas?", a: "La página oficial da 790 g sin piquetas ni cuerdas y no publica el peso con ellas." },
    { q: "¿Es completamente impermeable?", a: "El fabricante indica poliéster 190T con PU de 3.000 mm y costura central sellada. No detalla si los bordes también lo están." },
    { q: "¿Qué incluye?", a: "La lona, cuatro piquetas con cuerdas y una bolsa de transporte." },
  ],
  "eno-doublenest": [
    { q: "¿Incluye cinchas?", a: "La página oficial indica compatibilidad con las cinchas de ENO pero no que estén incluidas. Confírmalo en la descripción del vendedor." },
    { q: "¿Cuánto aguanta?", a: "181 kg (400 lb), según el fabricante. Pesa 538 g y plegada mide 15 × 10 × 12,5 cm." },
    { q: "¿A qué distancia hay que colgarla?", a: "El fabricante indica una distancia de colgado de 2,8 m con un margen de 25 cm." },
    { q: "¿Sirve para dormir con frío?", a: "La página oficial no da datos de aislamiento. Una hamaca de una sola capa deja la espalda expuesta al aire, así que en noches frescas suele hacer falta una esterilla o un aislamiento inferior, además de un saco adecuado." },
  ],
  "msr-pocketrocket-2": [
    { q: "¿Qué cartuchos admite?", a: "Solo cartuchos de rosca con cierre automático. No admite cartuchos perforables." },
    { q: "¿Cuánto tarda en hervir un litro?", a: "3,5 minutos con MSR IsoPro, según el fabricante; con frío, viento o ollas anchas, más." },
    { q: "¿Tiene encendido piezo?", a: "La página oficial no lo incluye en las especificaciones y las opiniones de usuarios se contradicen. Lleva un mechero de reserva." },
    { q: "¿Cuánto gas necesito para una salida?", a: "El fabricante indica que un cartucho de 227 g hierve unos 16 litros de agua con IsoPro, unos 14,2 g de gas por litro. Multiplica por el agua que vayas a hervir y añade margen para el frío y el viento." },
  ],
  "trangia-27-2-ul": [
    { q: "¿Qué incluye el set?", a: "Dos cazuelas de 1 L, sartén de 18 cm, cortaviento superior e inferior, quemador de alcohol, asa y una correa de 61 cm." },
    { q: "¿Cuánto pesa?", a: "825 g y mide Ø185 × 100 mm plegado, según la página oficial." },
    { q: "¿Cuánto tarda en hervir?", a: "La página oficial no publica tiempos de ebullición; solo la potencia del quemador, 1.150 W." },
  ],
};
