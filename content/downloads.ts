/** Fichas PDF. scripts/printables.mjs las genera en public/descargas a partir de este archivo. */
export interface Download { id: string; title: string; description: string; sections: { heading: string; items?: string[]; blankLines?: number }[] }

export const DOWNLOADS: Download[] = [
  {
    id: "lista-mochila-de-montana", title: "Lista para la mochila de montaña", description: "Lista de comprobación para salidas de un día y con noche fuera.",
    sections: [
      { heading: "Siempre", items: ["Agua", "Comida", "Capa impermeable", "Abrigo", "Gorra y protección solar", "Mapa o mapas descargados", "Móvil cargado y batería", "Frontal", "Botiquín", "Manta térmica", "Silbato"] },
      { heading: "Con noche fuera", items: ["Refugio", "Saco", "Esterilla", "Ropa seca para dormir", "Sistema de cocina permitido en la zona", "Bolsa de basura"] },
      { heading: "Antes de salir", items: ["Previsión revisada", "Ruta y hora de vuelta comunicadas", "Normativa de la zona consultada"] },
    ],
  },
  {
    id: "lista-vivac", title: "Lista de vivac", description: "Material y comprobaciones para pasar la noche fuera.",
    sections: [
      { heading: "Dormir", items: ["Saco (temperatura de confort adecuada)", "Esterilla", "Tarp o funda vivac", "Cuerda y piquetas", "Gorro y calcetines secos"] },
      { heading: "Comer y beber", items: ["Agua suficiente o método de tratamiento", "Cena y desayuno", "Cubierto y taza"] },
      { heading: "Comprobaciones", items: ["Vivac permitido en este lugar y fecha", "Fuego y hornillo: consultado", "Previsión sin tormenta", "Alguien sabe dónde duermo"] },
      { heading: "Notas", blankLines: 6 },
    ],
  },
  {
    id: "ficha-de-nudos", title: "Ficha de nudos de acampada", description: "Los cuatro nudos básicos y para qué sirve cada uno.",
    sections: [
      { heading: "As de guía: lazo fijo que no corre", items: ["Bucle en la cuerda", "Sacar el extremo por el bucle desde abajo", "Rodear el ramal largo", "Volver a meter por el bucle y apretar"] },
      { heading: "Ballestrinque: fijar a un palo o árbol", items: ["Vuelta al soporte", "Cruzar sobre ella", "Segunda vuelta", "Pasar el extremo bajo la última"] },
      { heading: "Tensor: vientos ajustables", items: ["Rodear la piqueta", "Dos vueltas hacia la piqueta", "Una tercera por fuera del bucle"] },
      { heading: "Vuelta con dos cotes: sencillo y fácil de soltar", items: ["Rodear el soporte", "Dos medios nudos sobre el ramal"] },
      { heading: "Aviso", items: ["Solo para acampada. No sirve para asegurar personas."] },
    ],
  },
  {
    id: "registro-de-afilado", title: "Registro de afilado", description: "Apunta ángulo, piedras y resultado de cada cuchillo.",
    sections: ["Cuchillo 1", "Cuchillo 2", "Cuchillo 3", "Cuchillo 4"].map((heading) => ({ heading, items: ["Ángulo por lado: ______", "Granos usados: ______", "Fecha: ______"], blankLines: 2 })),
  },
  {
    id: "ficha-de-emergencia", title: "Ficha de salida y emergencia", description: "Para dejar en casa antes de salir: ruta, horarios y contactos.",
    sections: [
      { heading: "Quién va (nombre y teléfono)", blankLines: 4 },
      { heading: "Ruta y alternativas", blankLines: 5 },
      { heading: "Hora de salida y hora límite de vuelta", blankLines: 2 },
      { heading: "Vehículo y lugar de aparcamiento", blankLines: 2 },
      { heading: "Si no he vuelto a la hora límite", items: ["Llamar a mi móvil", "Si no hay respuesta, llamar al 112 y leer esta ficha"] },
    ],
  },
];
