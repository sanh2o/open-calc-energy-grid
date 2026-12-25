export function demandGW(h) {
  // Smooth illustrative grid demand curve (GW): trough 22 GW at 4h, peak 35 GW at 19h
  return 27.5 + 3.5 * Math.sin(((h - 7) / 24) * 2 * Math.PI) + 4.5 * Math.exp(-Math.pow((h - 19) / 2.8, 2));
}
export function solarGW(h, peakGW) {
  if (h <= 6 || h >= 18) return 0;
  return peakGW * Math.sin(((h - 6) / 12) * Math.PI);
}
export function netLoadGW(h, peakGW) {
  return demandGW(h) - solarGW(h, peakGW);
}
export function maxSunsetRampGWhr(peakGW) {
  let maxR = -1e9;
  for (let h = 13; h <= 19; h += 0.5) {
    const r = (netLoadGW(h + 1, peakGW) - netLoadGW(h, peakGW));
    if (r > maxR) maxR = r;
  }
  return maxR;
}
