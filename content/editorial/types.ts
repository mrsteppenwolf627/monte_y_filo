/**
 * Capa editorial propia de las páginas de hub, subhub, directorio, herramienta, ebook e índices.
 * Reglas (las mismas que las guías): contenido verificado, sin precios, sin «lo hemos probado» y sin datos inventados.
 * Los textos admiten enlaces `[texto](/ruta)` y negrita `**texto**`; todo lo demás se escapa.
 */
export interface Section { h: string; p?: string[]; ul?: string[]; ol?: string[] }
export interface Editorial { sections: Section[]; faq?: { q: string; a: string }[] }
/** Clave: `<idioma>:<page.key>`, por ejemplo `es:sub:cuchillos/cocina` o `en:tool:pack-weight`. */
export type EditorialMap = Record<string, Editorial>;
