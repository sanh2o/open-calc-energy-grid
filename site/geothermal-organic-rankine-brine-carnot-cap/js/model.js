export function compute({ brineC, ambientC, pumpLossPct }) {
  const Th = Number(brineC) + 273.15;
  const Tc = Math.min(Th - 10, Number(ambientC) + 273.15);
  const pump = Math.max(0, Math.min(0.6, Number(pumpLossPct) / 100));
  const carnotPct = (1 - Tc / Th) * 100;
  // Real binary ORC captures ~55% of Carnot gross
  const grossPct = carnotPct * 0.55;
  const netPct = grossPct * (1 - pump);
  const rejectedPct = 100 - netPct;
  return { carnotPct, grossPct, netPct, rejectedPct };
}
