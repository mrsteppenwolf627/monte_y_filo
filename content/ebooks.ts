/** Ebooks propios. El PDF completo se genera en private/ebooks y la muestra gratis en public/muestras. La compra está desactivada. */
export interface Ebook { id: string; title: string; description: string; forWho: string; chapters: string[]; sampleChapters: number;
  /** Edición en Amazon (KDP). Sin ASIN, el enlace abre la búsqueda del título. */
  amazon: { query: string; asin?: string } }

export const EBOOKS: Ebook[] = [
  {
    id: "manual-de-afilado", title: "Manual de afilado de cuchillos", description: "Ebook en PDF con las guías de afilado, piedras y aceros reunidas y ordenadas para tenerlas a mano sin conexión.",
    forWho: "Quien quiere aprender a afilar en casa y en el monte sin ir saltando entre páginas.",
    chapters: ["como-afilar-un-cuchillo", "piedras-de-afilar", "aceros-para-cuchillos"], sampleChapters: 1,
    amazon: { query: "Manual de afilado Bushcraft España", asin: "B0HX165C6R" },
  },
  {
    id: "bushcraft-desde-cero", title: "Bushcraft desde cero", description: "Ebook en PDF para empezar: qué es, qué cuchillo llevar, fuego, refugio, nudos, agua y seguridad.",
    forWho: "Quien va a hacer sus primeras salidas y quiere un orden para aprender.",
    chapters: ["bushcraft-para-principiantes", "cuchillo-bushcraft-como-elegirlo", "como-hacer-fuego", "como-montar-un-tarp", "nudos-basicos-de-acampada", "agua-en-la-montana", "botiquin-y-seguridad-en-montana"], sampleChapters: 1,
    amazon: { query: "Bushcraft desde cero Bushcraft España", asin: "B0HX1F8PRY" },
  },
];
