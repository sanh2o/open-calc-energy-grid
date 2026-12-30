export function compute({ vOc = 0.68, iSc = 9.5, rSeriesOhm = 0.004 } = {}) {
  const voc = Math.max(0.2, Number.isFinite(Number(vOc)) ? Number(vOc) : 0.68);
  const isc = Math.max(0.5, Number.isFinite(Number(iSc)) ? Number(iSc) : 9.5);
  const rs = Math.max(0, Number.isFinite(Number(rSeriesOhm)) ? Number(rSeriesOhm) : 0.004);
  const vNorm = voc / 0.02585; // normalized to thermal voltage at 300 K
  const ff0 = (vNorm - Math.log(vNorm + 0.72)) / (vNorm + 1);
  const rChar = voc / isc;
  const rsNorm = Math.min(0.8, rs / rChar);
  const ff = Math.max(0.25, ff0 * (1 - rsNorm));
  const pMaxW = voc * isc * ff;
  const pLossPct = ((ff0 - ff) / ff0) * 100;
  return { ffPct: ff * 100, ff0Pct: ff0 * 100, pMaxW, pLossPct, rsNorm };
}
