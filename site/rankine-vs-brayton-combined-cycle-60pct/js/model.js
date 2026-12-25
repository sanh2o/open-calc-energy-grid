export function combinedEfficiency(n1, n2) {
  return n1 + n2 * (1 - n1);
}
export function carnotLimit(tHotC, tColdC = 25) {
  return 1 - (tColdC + 273.15) / (tHotC + 273.15);
}
export function heatRateBtu(eff) {
  return 3412.14 / Math.max(0.05, eff);
}
