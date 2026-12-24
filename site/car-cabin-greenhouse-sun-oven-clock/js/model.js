export function cabinTempC(tMin, ambientC = 30, dtMax = 26, tau = 21) {
  return ambientC + dtMax * (1 - Math.exp(-Math.max(0, tMin) / Math.max(5, tau)));
}
export function cabinRiseC(tMin, dtMax = 26, tau = 21) {
  return cabinTempC(tMin, 0, dtMax, tau);
}
