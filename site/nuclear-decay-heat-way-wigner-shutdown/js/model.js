// Classic Way-Wigner approximation for fission-product beta+gamma decay heat
// tSec after shutdown, tRunSec prior full-power operation (default 1 year)
export function decayHeatFrac(tSec, tRunSec = 31536000) {
  const t = Math.max(1, tSec);
  return 0.066 * (Math.pow(t, -0.2) - Math.pow(t + tRunSec, -0.2));
}
export function decayHeatMW(p0MWt, tSec, tRunSec = 31536000) {
  return p0MWt * decayHeatFrac(tSec, tRunSec);
}
