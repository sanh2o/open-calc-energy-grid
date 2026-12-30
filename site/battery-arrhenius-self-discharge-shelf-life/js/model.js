export function compute({ tempC, baseRateMoPct, months }) {
  const T = Number(tempC);
  const r25 = Math.max(0.002, Number(baseRateMoPct) / 100);
  const m = Math.max(1, Number(months));
  // Q10 = 2.0 relative to 25 C reference
  const accel = Math.pow(2, (T - 25) / 10);
  const effRate = r25 * accel;
  const remainPct = Math.exp(-effRate * m) * 100;
  const halfLifeMo = Math.log(2) / Math.max(1e-9, effRate);
  return { accel, effRatePct: effRate * 100, remainPct, halfLifeMo };
}
