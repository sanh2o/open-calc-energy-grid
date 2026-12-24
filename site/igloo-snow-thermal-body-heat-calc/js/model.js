export function domeAreaM2(radiusM = 1.6) { return 2 * Math.PI * radiusM * radiusM; }
export function deltaTC(heatW, thickM, kWmK, radiusM = 1.6) {
  return (Math.max(0, heatW) * Math.max(0.05, thickM)) / (Math.max(0.02, kWmK) * domeAreaM2(radiusM));
}
