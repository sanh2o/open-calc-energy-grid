export function fluxWm2(distM, fireKw = 20, radFrac = 0.30) {
  const r = Math.max(0.3, distM);
  return (fireKw * 1000 * radFrac) / (4 * Math.PI * r * r);
}
export function ratioVsSun(distM, fireKw = 20, radFrac = 0.30) {
  return fluxWm2(distM, fireKw, radFrac) / 1000;
}
