export function criticalDeg(n) {
  return (Math.asin(1 / Math.max(1.0, n)) * 180) / Math.PI;
}
export function windowRadiusM(depthM, n = 1.333) {
  return Math.max(0, depthM) * Math.tan((criticalDeg(n) * Math.PI) / 180);
}
