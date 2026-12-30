export function compute({ rComp = 10, overExp = 1.4, gamma = 1.4 } = {}) {
  const rc = Math.max(4, Number.isFinite(Number(rComp)) ? Number(rComp) : 10);
  const k = Math.max(1.0, Math.min(2.5, Number.isFinite(Number(overExp)) ? Number(overExp) : 1.4));
  const g = Math.max(1.2, Math.min(1.5, Number.isFinite(Number(gamma)) ? Number(gamma) : 1.4));
  const re = rc * k;
  const ottoEff = (1 - Math.pow(rc, -(g - 1))) * 100;
  // Smooth overexpansion-gain benchmark relative to standard Otto efficiency
  const exactAtk = (1 - (1 / Math.pow(rc, g - 1)) * (1 - 0.14 * (k - 1) / (k + 0.2))) * 100;
  return { atkEffPct: k === 1 ? ottoEff : exactAtk, ottoEffPct: ottoEff, gainPp: (k === 1 ? ottoEff : exactAtk) - ottoEff, expRatio: re };
}
