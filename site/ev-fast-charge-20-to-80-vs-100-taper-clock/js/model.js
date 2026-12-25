export function chargeKwAtSoc(socPct, peakKw = 200) {
  if (socPct <= 50) return peakKw;
  // Smooth exponential taper above 50% SoC down to ~10% of peak at 100%
  const frac = Math.min(1, (socPct - 50) / 50);
  return peakKw * Math.max(0.08, Math.pow(1 - frac, 1.35) * 0.92 + 0.08);
}
export function chargeMinutes(s0, s1, packKwh = 80, peakKw = 200) {
  const step = 0.5;
  let mins = 0;
  for (let s = s0; s < s1; s += step) {
    const p = chargeKwAtSoc(s + step / 2, peakKw);
    const dkwh = (step / 100) * packKwh;
    mins += (dkwh / p) * 60;
  }
  return mins;
}
