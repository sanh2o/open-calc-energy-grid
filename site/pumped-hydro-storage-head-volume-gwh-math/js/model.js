export function pumpedGwh(volM3, headM, eff = 0.85) {
  const joules = 1000 * volM3 * 9.81 * headM * eff;
  return joules / 3.6e12;
}
export function olympicPools(volM3) {
  return volM3 / 2500;
}
export function whPerM3(headM, eff = 0.85) {
  return (1000 * 9.81 * headM * eff) / 3600;
}
