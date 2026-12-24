export function angularDeg(diamKm, distKm) {
  return (2 * Math.atan(diamKm / (2 * Math.max(1, distKm))) * 180) / Math.PI;
}
export function eclipseRatio(moonDistKm, sunDistKm = 149597870) {
  return angularDeg(3474.8, moonDistKm) / angularDeg(1392700, sunDistKm);
}
