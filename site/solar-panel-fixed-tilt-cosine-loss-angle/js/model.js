export function compute({ latDeg, tiltDeg, declDeg }) {
  const lat = Number(latDeg), tilt = Number(tiltDeg), decl = Number(declDeg);
  // Solar noon zenith angle z = lat - decl; incidence angle on south-facing tilt = |z - tilt|
  const zenith = lat - decl;
  const incDeg = Math.abs(zenith - tilt);
  const cosInc = incDeg >= 90 ? 0 : Math.cos(incDeg * Math.PI / 180);
  const lossPct = 1 - cosInc;
  const peakWm2 = 1000 * cosInc;
  return { incDeg, cosInc, lossPct, peakWm2 };
}
