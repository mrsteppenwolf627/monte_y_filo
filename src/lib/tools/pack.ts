export interface PackItem { id: string; category: string; name: string; grams: number; packed: boolean }

export function packSummary(items: PackItem[], bodyKg: number) {
  const byCategory = new Map<string, number>();
  let grams = 0;
  for (const it of items) {
    const g = Number.isFinite(it.grams) && it.grams > 0 ? it.grams : 0;
    grams += g;
    byCategory.set(it.category, (byCategory.get(it.category) ?? 0) + g);
  }
  return {
    grams,
    percent: bodyKg > 0 ? (grams / 1000 / bodyKg) * 100 : null,
    byCategory: [...byCategory.entries()].filter(([, g]) => g > 0),
    pending: items.filter((i) => !i.packed).length,
  };
}
