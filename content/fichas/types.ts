import type { ClusterId } from "../clusters";
import type { ToolId } from "../tools";

/**
 * Ficha de modelo (SEO programático curado). Reglas:
 * - `specs` solo lleva datos publicados por el fabricante en `source.url`, consultados en `source.checked`.
 * - Lo que el fabricante no publica va en `missing`, nunca se rellena de memoria.
 * - Nada de precios, valoraciones ni «probado»: la ficha es «Ficha técnica verificada».
 * - `sections` es la capa editorial propia; cada ficha escribe la suya (hay un test de similitud).
 */
export interface Ficha {
  slug: string;
  cluster: ClusterId;
  sub: string;
  brand: string;
  name: string;
  /** Referencia del fabricante, si la página oficial la publica. */
  mpn?: string;
  /** ids de content/products.ts que esta ficha amplía (para enlazar desde los directorios). */
  productIds?: string[];
  /** Texto de búsqueda en Amazon España. */
  query: string;
  title: string;
  description: string;
  /** Respuesta directa en dos frases (qué es, para quién, dato diferencial). */
  answer: string;
  forWho: string[];
  notFor: string[];
  specs: [string, string][];
  source: { url: string; label: string; checked: string };
  /** Datos habituales que la página del fabricante no publica o publica con contradicciones. */
  missing: string[];
  sections: { h: string; p: string[] }[];
  /** Cálculos propios a partir de los datos verificados: etiqueta, resultado, cómo se calcula. */
  calc: { label: string; value: string; how: string }[];
  /** Datos para la tabla comparativa: peso en gramos y un dato clave verificado. */
  cmp: { grams?: number; key: [string, string] };
  limits: string[];
  /** Preguntas frecuentes (se rellenan desde faq.ts). */
  faq?: { q: string; a: string }[];
  /** Alternativas (slugs de otras fichas) y por qué compararlas. */
  alternatives: { slug: string; why: string }[];
  /** Claves de guías en español (frontmatter `key`) para enlazar. */
  guides: string[];
  tool?: ToolId;
  /** Aviso legal para cuchillos y navajas: enlaza a la guía de normativa. */
  legal?: boolean;
  updated: string;
}
