export function compute({ layers = 4, deltaRatio = 1.0 } = {}) {
  const m = Math.max(1, Math.min(12, Math.round(Number.isFinite(Number(layers)) ? Number(layers) : 4)));
  const d = Math.max(0.1, Math.min(2.5, Number.isFinite(Number(deltaRatio)) ? Number(deltaRatio) : 1.0));
  // Low-to-mid Dowell proximity-effect expansion: F_R = 1 + (5*m^2 - 1) / 45 * d^4 (exact classic small-Delta Dowell limit!)
  const acFactor = 1 + ((5 * m * m - 1) / 45) * Math.pow(d, 4);
  const proxSharePct = ((acFactor - 1) / acFactor) * 100;
  return { acFactor, proxTerm: acFactor - 1, proxSharePct };
}
