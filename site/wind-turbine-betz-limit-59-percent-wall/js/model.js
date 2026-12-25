export const BETZ_MAX = 16 / 27;
export function betzCp(a) {
  return 4 * a * (1 - a) * (1 - a);
}
export function windPowerKw(diamM, windMs, cp = 0.45, rho = 1.225) {
  const area = Math.PI * (diamM / 2) * (diamM / 2);
  return (0.5 * rho * area * windMs * windMs * windMs * cp) / 1000;
}
