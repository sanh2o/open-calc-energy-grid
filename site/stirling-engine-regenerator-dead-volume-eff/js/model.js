export function compute({ thC, tcC, compRatio, regenEff, gamma }) {
  const Th = Number(thC) + 273.15;
  const Tc = Math.min(Th - 10, Number(tcC) + 273.15);
  const rv = Math.max(1.1, Number(compRatio));
  const eps = Math.max(0, Math.min(1, Number(regenEff) / 100));
  const g = Math.max(1.1, Math.min(1.67, Number(gamma)));
  const carnot = 1 - Tc / Th;
  // Exact imperfect-regenerator Stirling efficiency:
  // eta = (Th - Tc) * ln(rv) / [ Th * ln(rv) + (1 - eps) * (Th - Tc) / (g - 1) ]
  const wNet = (Th - Tc) * Math.log(rv);
  const qIn = Th * Math.log(rv) + ((1 - eps) * (Th - Tc)) / (g - 1);
  const eff = wNet / qIn;
  const regenGain = eff - wNet / (Th * Math.log(rv) + (Th - Tc) / (g - 1));
  return { carnot, eff, fracCarnot: eff / carnot, regenGain };
}
