export function heatLossPct(rVal, rBase = 2) {
  return rBase / Math.max(rBase, rVal);
}
export function heatSavedPct(rOld, rNew, rBase = 2) {
  return heatLossPct(rOld, rBase) - heatLossPct(rNew, rBase);
}
export function heatWatts(areaM2, dtC, rImperial) {
  // Convert imperial R (ft²·°F·hr/BTU) to SI RSI (m²·K/W) = R / 5.678
  const rsi = Math.max(0.1, rImperial / 5.678);
  return (areaM2 * dtC) / rsi;
}
