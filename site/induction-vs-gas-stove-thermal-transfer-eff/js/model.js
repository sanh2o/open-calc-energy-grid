export const WATER_CP = 4.184; // kJ/(kg·K)
export function usefulBoilKwh(liters, tStart = 20, tEnd = 100) {
  return (Math.max(0, liters) * WATER_CP * Math.max(0, tEnd - tStart)) / 3600;
}
export function stoveInputKwh(liters, eff, tStart = 20, tEnd = 100) {
  return usefulBoilKwh(liters, tStart, tEnd) / Math.max(0.05, eff);
}
export function boilTimeSec(liters, powerKw, eff, tStart = 20, tEnd = 100) {
  return (stoveInputKwh(liters, eff, tStart, tEnd) / Math.max(0.1, powerKw)) * 3600;
}
