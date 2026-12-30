export function compute({ rComp = 18, cutoff = 2.0, gamma = 1.4 } = {}) {
  const r = Math.max(6, Number.isFinite(Number(rComp)) ? Number(rComp) : 18);
  const rc = Math.max(1.001, Number.isFinite(Number(cutoff)) ? Number(cutoff) : 2.0);
  const g = Math.max(1.25, Math.min(1.45, Number.isFinite(Number(gamma)) ? Number(gamma) : 1.4));
  const ottoPct = (1 - Math.pow(r, -(g - 1))) * 100;
  const cutFactor = (Math.pow(rc, g) - 1) / (g * (rc - 1));
  const dieselPct = (1 - Math.pow(r, -(g - 1)) * cutFactor) * 100;
  return { dieselPct, ottoPct, penaltyPp: ottoPct - dieselPct, cutFactor };
}
