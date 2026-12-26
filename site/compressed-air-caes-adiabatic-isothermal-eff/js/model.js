export const GAMMA_AIR = 1.4;
export function adiabaticTempC(pRatio, tInC = 25, gamma = GAMMA_AIR) {
  const tInK = tInC + 273.15;
  const tOutK = tInK * Math.pow(Math.max(1, pRatio), (gamma - 1) / gamma);
  return tOutK - 273.15;
}
export function isothermalWorkKjPerKg(pRatio, tInC = 25) {
  const R = 0.287; // kJ/(kg·K) for air
  return R * (tInC + 273.15) * Math.log(Math.max(1, pRatio));
}
export function adiabaticWorkKjPerKg(pRatio, tInC = 25, gamma = GAMMA_AIR) {
  const R = 0.287;
  return (gamma / (gamma - 1)) * R * (tInC + 273.15) * (Math.pow(Math.max(1, pRatio), (gamma - 1) / gamma) - 1);
}
export function heatSharePct(pRatio, tInC = 25) {
  const wIso = isothermalWorkKjPerKg(pRatio, tInC);
  const wAd = adiabaticWorkKjPerKg(pRatio, tInC);
  return wAd > 0 ? ((wAd - wIso) / wAd) * 100 : 0;
}
