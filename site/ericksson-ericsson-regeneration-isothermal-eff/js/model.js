export function compute({ regenPct = 90, tHotC = 650, tColdC = 35, pRatio = 3 } = {}) {
  const eps = Math.max(0, Math.min(1, (Number.isFinite(Number(regenPct)) ? Number(regenPct) : 90) / 100));
  const Th = Math.max(200, Number.isFinite(Number(tHotC)) ? Number(tHotC) : 650) + 273.15;
  const Tc = Math.max(0, Math.min(tHotC - 20, Number.isFinite(Number(tColdC)) ? Number(tColdC) : 35)) + 273.15;
  const pr = Math.max(1.5, Number.isFinite(Number(pRatio)) ? Number(pRatio) : 3);
  // Ideal air: cp/R = 3.5; W_net = R*(Th - Tc)*ln(pr); Q_in = R*Th*ln(pr) + (1-eps)*cp*(Th - Tc)
  const wNet = (Th - Tc) * Math.log(pr);
  const qIn = Th * Math.log(pr) + (1 - eps) * 3.5 * (Th - Tc);
  const effPct = (wNet / qIn) * 100;
  const carnotPct = (1 - Tc / Th) * 100;
  return { effPct, carnotPct, lossPp: carnotPct - effPct, secondLawPct: (effPct / carnotPct) * 100 };
}
