export function gensetCostPerKwh(sfc, dieselRs = 92, omRs = 2.5) {
  return sfc * dieselRs + omRs;
}
export function segmentImpact(seg, { dieselRs = 92, gridRs = 9.5, loadFactor = 0.55 } = {}) {
  const costKwh = gensetCostPerKwh(seg.sfc, dieselRs, seg.om_rs);
  const annualTwh = (seg.gw * loadFactor * seg.hrs_day * 365) / 1000;
  const annualCostCr = (annualTwh * 1e9 * costKwh) / 1e7;
  const excessCr = (annualTwh * 1e9 * Math.max(0, costKwh - gridRs)) / 1e7;
  const co2Mt = annualTwh * seg.sfc * 2.68; // kg/L * TWh*1e9 / 1e9 = Mt
  return { costKwh, multipleVsGrid: costKwh / Math.max(0.5, gridRs), annualTwh, annualCostCr, excessCr, co2Mt };
}
export function fleetSummary(segments, opts = {}) {
  const rows = segments.map((s) => ({ ...s, ...segmentImpact(s, opts) }));
  return {
    rows,
    totalGw: rows.reduce((a, r) => a + r.gw, 0),
    totalTwh: rows.reduce((a, r) => a + r.annualTwh, 0),
    totalCostCr: rows.reduce((a, r) => a + r.annualCostCr, 0),
    totalCo2Mt: rows.reduce((a, r) => a + r.co2Mt, 0),
  };
}
