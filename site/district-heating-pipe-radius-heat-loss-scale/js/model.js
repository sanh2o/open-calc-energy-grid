export function pipeThermalPowerMw(dMm, vMs, deltaTC = 30) {
  const r = dMm / 2000;
  const area = Math.PI * r * r;
  const mDot = area * vMs * 980; // kg/s hot water
  return (mDot * 4.184 * deltaTC) / 1000; // MW
}
export function lossPctPerKm(wPerM, powerMw) {
  const lossMwKm = (wPerM * 1000) / 1e6;
  return (lossMwKm / Math.max(1e-6, powerMw)) * 100;
}
