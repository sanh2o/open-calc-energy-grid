export function dischargeTimeSec(whKg, wKg) {
  return (whKg / Math.max(1e-6, wKg)) * 3600;
}
export function massForEnergyKg(kwh, whKg) {
  return (Math.max(0, kwh) * 1000) / Math.max(1e-6, whKg);
}
export function massForPowerKg(kw, wKg) {
  return (Math.max(0, kw) * 1000) / Math.max(1e-6, wKg);
}
export function requiredSystemMassKg(kwh, kw, whKg, wKg) {
  return Math.max(massForEnergyKg(kwh, whKg), massForPowerKg(kw, wKg));
}
