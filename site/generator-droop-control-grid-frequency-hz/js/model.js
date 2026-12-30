export function compute({ dfHz = 0.5, droopPct = 5, ratedMw = 1000 } = {}) {
  const df = Math.max(0, Number.isFinite(Number(dfHz)) ? Number(dfHz) : 0.5);
  const R = Math.max(1, Math.min(12, Number.isFinite(Number(droopPct)) ? Number(droopPct) : 5)) / 100;
  const P = Math.max(50, Number.isFinite(Number(ratedMw)) ? Number(ratedMw) : 1000);
  const f0 = 50;
  const fracAdded = (df / f0) / R;
  const addMw = Math.min(P, fracAdded * P);
  return { addMw, pctAdded: (addMw / P) * 100, mwPer01Hz: (0.1 / f0 / R) * P };
}
