export function geoCarnot(tHotC, tColdC = 25) {
  return Math.max(0, 1 - (tColdC + 273.15) / (tHotC + 273.15));
}
export function practicalGeoEff(tHotC, tColdC = 25, secondLaw = 0.45) {
  return geoCarnot(tHotC, tColdC) * secondLaw;
}
export function brineFlowKgSFor1MW(tHotC, tOutC = 65, eff = 0.12) {
  const dT = Math.max(5, tHotC - tOutC);
  const thermalKw = 1000 / Math.max(0.02, eff);
  return thermalKw / (4.186 * dT);
}
