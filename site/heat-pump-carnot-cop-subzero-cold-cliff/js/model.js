export function carnotCOP(tOutC, tInC = 21) {
  const th = tInC + 273.15;
  const tc = tOutC + 273.15;
  const dt = Math.max(1, th - tc);
  return th / dt;
}
export function realCOP(tOutC, tInC = 21, eta = 0.45) {
  return Math.max(1.0, eta * carnotCOP(tOutC, tInC));
}
