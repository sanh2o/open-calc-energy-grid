export function solarBeamFrac(latDeg, tiltDeg, declDeg = 0) {
  // Solar noon incidence angle on equator-facing tilted plane
  const sunElevDeg = 90 - Math.abs(latDeg - declDeg);
  const incDeg = Math.abs((latDeg - declDeg) - tiltDeg);
  if (sunElevDeg <= 0 || incDeg >= 90) return 0;
  return Math.cos((incDeg * Math.PI) / 180);
}
export function cosineRetention(errorDeg) {
  return Math.max(0, Math.cos((errorDeg * Math.PI) / 180));
}
