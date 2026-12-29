export function compute({ vsKgDay, cnRatio, tempC }) {
  const vs = Math.max(10, Number(vsKgDay));
  const cn = Math.max(6, Math.min(60, Number(cnRatio)));
  const T = Math.max(10, Math.min(60, Number(tempC)));
  // C/N inhibition: sharp ammonia toxicity below 20, gentler N-limitation above 30
  const cnFactor = cn < 25
    ? Math.exp(-Math.pow((25 - cn) / 11, 2))
    : Math.exp(-Math.pow((cn - 25) / 26, 2));
  // Temperature kinetics: mesophilic 37C = 1.0, cold 18C ~ 0.56, thermophilic 55C = 1.12
  const tempFactor = T <= 37
    ? 0.35 + 0.65 * Math.exp(-Math.pow((37 - T) / 18, 2))
    : 1.0 + 0.12 * Math.min(1, (T - 37) / 18);
  const ch4PerKgVs = 0.42 * cnFactor * tempFactor;
  const dailyCh4M3 = vs * ch4PerKgVs;
  const dailyKwhTh = dailyCh4M3 * 9.97;
  const dailyElecKwh = dailyKwhTh * 0.35;
  return { cnFactor, tempFactor, ch4PerKgVs, dailyCh4M3, dailyKwhTh, dailyElecKwh };
}
