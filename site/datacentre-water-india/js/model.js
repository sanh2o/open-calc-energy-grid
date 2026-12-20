export function dcWater(hub, { pue = 1.45, wueLPerKwh = 1.8, util = 0.70 } = {}) {
  const itMwhDay = hub.mw * util * 24;
  const totalMwhDay = itMwhDay * pue;
  const mld = (totalMwhDay * 1000 * wueLPerKwh) / 1e6;
  const peopleEquiv = (mld * 1e6) / 135; // 135 LPCD Indian urban norm
  return { itMwhDay, totalMwhDay, mld, peopleEquiv, annualMillionL: mld * 365 };
}
export function totalPipelineWater(hubs, opts = {}) {
  const rows = hubs.map((h) => ({ ...h, ...dcWater(h, opts) }));
  return { rows, totalMw: rows.reduce((a, r) => a + r.mw, 0), totalMld: rows.reduce((a, r) => a + r.mld, 0), totalPeople: rows.reduce((a, r) => a + r.peopleEquiv, 0) };
}
