/** Altura a la que hay que levantar el lomo para afilar a un ángulo dado (por lado). */
export function spineHeightMm(bladeWidthMm: number, angleDeg: number): number | null {
  if (!(bladeWidthMm > 0) || !(angleDeg > 0) || angleDeg >= 90) return null;
  return bladeWidthMm * Math.sin((angleDeg * Math.PI) / 180);
}
