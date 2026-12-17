/** Cuenta un evento sin cookies. Mejor esfuerzo: nunca bloquea la página. */
export function track(metric: "download" | "affiliate_click" | "tool_use" | "shop_interest", group = "") {
  const page = window.location.pathname;
  fetch("/api/event", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ metric, group, page }), keepalive: true }).catch(() => {});
}
