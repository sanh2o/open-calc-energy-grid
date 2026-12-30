export function compute({ zt = 1.0, tHotC = 300, tColdC = 30 } = {}) {
  const z = Math.max(0.05, Number.isFinite(Number(zt)) ? Number(zt) : 1.0);
  const th = Math.max(60, Number.isFinite(Number(tHotC)) ? Number(tHotC) : 300) + 273.15;
  const tc = Math.max(0, Math.min(Number(tHotC) - 10, Number.isFinite(Number(tColdC)) ? Number(tColdC) : 30)) + 273.15;
  const carnotPct = (1 - tc / th) * 100;
  const m = Math.sqrt(1 + z);
  const ztFactor = (m - 1) / (m + tc / th);
  const effPct = carnotPct * ztFactor;
  return { effPct, carnotPct, secondLawPct: ztFactor * 100 };
}
