export function compute({ ratio = 1.0, vSrc = 12, rSrc = 2 } = {}) {
  const k = Math.max(0.05, Number.isFinite(Number(ratio)) ? Number(ratio) : 1.0); // R_L / R_s
  const V = Math.max(1, Number.isFinite(Number(vSrc)) ? Number(vSrc) : 12);
  const Rs = Math.max(0.1, Number.isFinite(Number(rSrc)) ? Number(rSrc) : 2);
  const RL = k * Rs;
  const I = V / (Rs + RL);
  const pLoadW = I * I * RL;
  const pMaxW = (V * V) / (4 * Rs);
  const effPct = (k / (1 + k)) * 100;
  return { pLoadW, pMaxPct: (pLoadW / pMaxW) * 100, effPct, pLossW: I * I * Rs };
}
