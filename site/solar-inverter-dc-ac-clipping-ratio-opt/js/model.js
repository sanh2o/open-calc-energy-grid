export function compute({ ilr, cloudClearPct, inverterKw }) {
  const ratio = Math.max(0.8, Math.min(2.0, Number(ilr)));
  const clearFrac = Math.max(0.3, Math.min(0.95, Number(cloudClearPct) / 100));
  const pInv = Math.max(10, Number(inverterKw));
  // Deterministic 10-band sky-clearness distribution centered around clearFrac
  const evalAnnual = (r) => {
    let rawAc = 0, clippedAc = 0;
    const bands = 10, hrs = 12, steps = 24;
    const dt = hrs / steps;
    for (let b = 0; b < bands; b++) {
      const u = (b + 0.5) / bands;
      // Sky transmission spreads from 0.25 (overcast) to 1.02 (crisp clear)
      const sky = Math.min(1.02, Math.max(0.20, clearFrac * (0.45 + 1.05 * u)));
      for (let s = 0; s < steps; s++) {
        const ang = Math.PI * (s + 0.5) / steps;
        const dcKw = pInv * r * 0.86 * sky * Math.pow(Math.sin(ang), 1.15);
        const idealKw = dcKw * 0.975;
        const actualKw = Math.min(pInv, dcKw) * 0.975;
        rawAc += idealKw * dt;
        clippedAc += actualKw * dt;
      }
    }
    const annualMwh = (clippedAc / bands) * 365 / 1000;
    const idealMwh = (rawAc / bands) * 365 / 1000;
    return { annualMwh, idealMwh };
  };
  const cur = evalAnnual(ratio);
  const base = evalAnnual(1.0);
  const clipLossFrac = Math.max(0, (cur.idealMwh - cur.annualMwh) / Math.max(1e-9, cur.idealMwh));
  const acCapFactor = cur.annualMwh / (pInv * 8.76);
  const gainVs1x = cur.annualMwh / base.annualMwh - 1;
  return { annualMwh: cur.annualMwh, clipLossFrac, acCapFactor, gainVs1x };
}
