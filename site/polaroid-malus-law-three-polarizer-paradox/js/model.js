export function threeFilterPol(deg) {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r), s = Math.sin(r);
  const v = c * c * s * s;
  return v < 1e-15 ? 0 : v;
}
export function nFilterStair(n) {
  if (n <= 1) return 0;
  return Math.pow(Math.cos(Math.PI / (2 * n)), 2 * n);
}
