/** Interruptores de monetización. Nada cobra ni envía nada en local. */
export const MONETIZATION = {
  amazon: {
    domain: "www.amazon.es",
    /** Sin tag no hay afiliación (los enlaces funcionan igual). */
    tag: import.meta.env?.PUBLIC_AMAZON_TAG?.trim() || "",
    /** IDs de seguimiento por grupo de páginas (créalos en Amazon y rellénalos). */
    groupTags: { guias: "", equipo: "", herramientas: "" } as Record<string, string>,
  },
  /** Productos propios. "soon" = ficha visible sin botón de compra. */
  checkoutEnabled: false,
};
