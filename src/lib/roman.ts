const MAP: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

export function toRoman(num: number): string {
  let n = Math.max(0, Math.floor(num));
  let out = "";
  for (const [v, s] of MAP) {
    while (n >= v) {
      out += s;
      n -= v;
    }
  }
  return out;
}

/** Year as signed integer (BC = negative) → "753 BC" / "AD 476" */
export function formatYear(y: number): string {
  const r = Math.round(y);
  if (r <= 0) return `${r === 0 ? 1 : Math.abs(r)} BC`;
  return `AD ${r}`;
}

/** Ab Urbe Condita — years since the founding of Rome (753 BC = 1 AUC) */
export function toAUC(y: number): number {
  const r = Math.round(y);
  if (r <= 0) return 754 + (r === 0 ? -1 : r);
  return 753 + r;
}
