export function packHeatKw(packKwh, cRate, rRatioAt1C = 0.025) {
  // rRatioAt1C = I^2*R / P at 1C (~2.5% resistive loss at 1C)
  const pNomKw = packKwh * cRate;
  return pNomKw * (rRatioAt1C * cRate);
}
export function peukertEffectivePct(cRate, k = 1.04) {
  return Math.min(100, Math.pow(Math.max(0.05, cRate), 1 - k) * 100);
}
export function chargeEffPct(cRate, rRatioAt1C = 0.025) {
  return Math.max(50, (1 - rRatioAt1C * cRate) * 100);
}
