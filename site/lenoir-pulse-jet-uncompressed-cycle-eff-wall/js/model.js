export function compute({ pMult = 4, gamma = 1.4 } = {}) {
  const a = Math.max(1.2, Math.min(16, Number.isFinite(Number(pMult)) ? Number(pMult) : 4));
  const g = Math.max(1.2, Math.min(1.5, Number.isFinite(Number(gamma)) ? Number(gamma) : 1.4));
  // Exact Lenoir cycle: eta = 1 - g * (a^(1/g) - 1) / (a - 1)
  const effPct = (1 - g * (Math.pow(a, 1 / g) - 1) / (a - 1)) * 100;
  const otto10Pct = (1 - Math.pow(10, -(g - 1))) * 100;
  return { effPct, wastePct: 100 - effPct, otto10Pct, gapToOttoPp: otto10Pct - effPct };
}
