export function jensenSpeedRatio(xOverD, ct = 0.80, k = 0.04) {
  const a = 1 - Math.sqrt(Math.max(0, 1 - ct));
  const denom = Math.pow(1 + 2 * k * Math.max(0, xOverD), 2);
  return Math.max(0, 1 - a / denom);
}
export function jensenPowerPct(xOverD, ct = 0.80, k = 0.04) {
  const vr = jensenSpeedRatio(xOverD, ct, k);
  return vr * vr * vr * 100;
}
