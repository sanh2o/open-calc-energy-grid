export function compute({ deltaTC = 35, irradWm2 = 800, uLoss = 4.5 } = {}) {
  const dT = Math.max(0, Number.isFinite(Number(deltaTC)) ? Number(deltaTC) : 35);
  const G = Math.max(100, Number.isFinite(Number(irradWm2)) ? Number(irradWm2) : 800);
  const U = Math.max(0.5, Number.isFinite(Number(uLoss)) ? Number(uLoss) : 4.5);
  const eta0 = 0.78;
  const eff = Math.max(0, eta0 - (U * dT) / G);
  const usefulWm2 = eff * G;
  const stagDeltaT = (eta0 * G) / U;
  return { effPct: eff * 100, usefulWm2, lossPct: (eta0 - eff) * 100, stagDeltaT };
}
