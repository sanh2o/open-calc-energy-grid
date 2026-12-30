export function compute({ tHotC = 565, tColdC = 25 } = {}) {
  const Th = Math.max(100, Number.isFinite(Number(tHotC)) ? Number(tHotC) : 565) + 273.15;
  const Tc = Math.max(0, Math.min(tHotC - 10, Number.isFinite(Number(tColdC)) ? Number(tColdC) : 25)) + 273.15;
  const carnotPct = (1 - Tc / Th) * 100;
  const caPct = (1 - Math.sqrt(Tc / Th)) * 100;
  return { caPct, carnotPct, gapPp: carnotPct - caPct, ratioPct: (caPct / carnotPct) * 100 };
}
