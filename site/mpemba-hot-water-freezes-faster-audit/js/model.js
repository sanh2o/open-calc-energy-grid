export const C_W = 4.186, L_F = 334.0;
export function heatToFreezeKj(tempC, evapFrac = 0) {
  const mRem = Math.max(0.05, 1 - Math.max(0, Math.min(0.6, evapFrac)));
  return mRem * (C_W * Math.max(0, tempC) + L_F);
}
export function breakEvenEvap(hotC, coldC) {
  const hHot = C_W * Math.max(0, hotC) + L_F;
  const hCold = C_W * Math.max(0, coldC) + L_F;
  return hHot > hCold ? 1 - hCold / hHot : 0;
}
