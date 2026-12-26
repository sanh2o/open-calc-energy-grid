export function rocofHzPerSec(tripGw, capGw, hSec, f0 = 50) {
  const eKinGws = Math.max(0.1, hSec * capGw);
  return (tripGw * f0) / (2 * eKinGws);
}
export function secondsToTrip(rocof, marginHz = 0.5) {
  return marginHz / Math.max(1e-6, rocof);
}
