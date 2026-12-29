export function compute({ productPct, tailsPct, productKg }) {
  const xf = 0.00711;
  const xp = Math.max(0.015, Math.min(0.25, Number(productPct) / 100));
  const xw = Math.max(0.001, Math.min(0.0045, Number(tailsPct) / 100));
  const P = Math.max(1, Number(productKg));
  const V = (x) => (2 * x - 1) * Math.log(x / (1 - x));
  const feedRatio = (xp - xw) / (xf - xw);
  const tailsRatio = feedRatio - 1;
  const swuPerKg = V(xp) + tailsRatio * V(xw) - feedRatio * V(xf);
  const totalSwu = P * swuPerKg;
  const totalFeedKg = P * feedRatio;
  const depletedFrac = 1 - 1 / feedRatio;
  // Gas centrifuge uses ~50 kWh per SWU
  const centrifugeMwh = (totalSwu * 50) / 1000;
  return { feedRatio, swuPerKg, totalSwu, totalFeedKg, depletedFrac, centrifugeMwh };
}
