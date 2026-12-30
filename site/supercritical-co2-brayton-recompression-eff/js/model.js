export function compute({ tHotC = 650, pRatio = 2.6, tColdC = 35 } = {}) {
  const Th = Math.max(300, Number(tHotC) || 650) + 273.15;
  const Tc = Math.max(20, Math.min(80, Number(tColdC) || 35)) + 273.15;
  const pr = Math.max(1.4, Math.min(5.0, Number(pRatio) || 2.6));
  const carnotPct = (1 - Tc / Th) * 100;
  // Simplified recuperated sCO2 efficiency anchored to recuperator eff=0.92, eta_t=0.90, eta_c=0.85, low near-crit Zc factor
  const k = 0.22; // (gamma-1)/gamma effective for sCO2
  const tau = Math.pow(pr, k);
  const wTurb = 0.90 * Th * (1 - 1 / tau);
  const wComp = (Tc * (tau - 1) / 0.85) * 0.72; // near-critical compressibility benefit ~28% less comp work
  const netW = Math.max(0, wTurb - wComp);
  const tTurbOut = Th - wTurb;
  const qIn = Math.max(1, Th - (0.92 * tTurbOut + 0.08 * (Tc + wComp)));
  const effPct = Math.max(5, Math.min(carnotPct - 2, (netW / qIn) * 100));
  return { effPct, carnotPct, secondLawPct: (effPct / carnotPct) * 100, backWorkRatio: wComp / Math.max(1, wTurb) };
}
