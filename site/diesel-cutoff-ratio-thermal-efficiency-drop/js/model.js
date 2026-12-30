export function compute({ compRatio = 18, cutoffRc = 2.0 } = {}) {
  const r = Math.max(10, Math.min(26, Number(compRatio) || 18));
  const rc = Math.max(1.01, Math.min(5.0, Number(cutoffRc) || 2.0));
  const g = 1.4;
  const ottoEff = (1 - Math.pow(r, 1 - g)) * 100;
  const cutFactor = (Math.pow(rc, g) - 1) / (g * (rc - 1));
  const dieselEff = (1 - Math.pow(r, 1 - g) * cutFactor) * 100;
  const penaltyPp = ottoEff - dieselEff;
  return { dieselEff, ottoEff, penaltyPp, cutFactor };
}
