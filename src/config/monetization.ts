/** Interruptores de monetización. Nada cobra ni envía nada en local. */
export const MONETIZATION = {
  amazon: {
    domain: "www.amazon.es",
    /** Misma cuenta de afiliados que Kakebo. Antes de publicar: dar de alta este dominio en Amazon Afiliados. */
    tag: import.meta.env?.PUBLIC_AMAZON_TAG?.trim() || "metodokakebo-21",
    /** IDs de seguimiento por grupo de páginas (créalos en Amazon y rellénalos). */
    groupTags: { guias: "", equipo: "", herramientas: "", libros: "" } as Record<string, string>,
  },
  /** Productos propios. "soon" = ficha visible sin botón de compra. */
  checkoutEnabled: false,
};
