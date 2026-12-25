export function peukertHours(cAh, amps, k = 1.25, hRate = 20) {
  const iRef = cAh / hRate;
  return hRate * Math.pow(iRef / Math.max(0.01, amps), k);
}
export function effectiveAh(cAh, amps, k = 1.25, hRate = 20) {
  return amps * peukertHours(cAh, amps, k, hRate);
}
