export function optimalWash(park, { washCostOverride = null, soilMult = 1.0 } = {}) {
  const s = park.soil_rate * soilMult;
  const revDayMw = park.mwh_mw_day * 1000 * park.tariff_rs; // Rs/MW/day
  const cw = washCostOverride ?? park.wash_rs_mw;
  const tStarDays = Math.sqrt((2 * cw) / Math.max(1e-6, s * revDayMw));
  const avgDailyCost = Math.sqrt(2 * cw * s * revDayMw);
  const washesPerYr = 365 / tStarDays;
  const millionLPerGwYr = (washesPerYr * park.water_l_mw * 1000) / 1e6;
  return { revDayMw, cw, tStarDays, avgDailyCost, washesPerYr, annualCostLakhPerMw: (avgDailyCost * 365) / 1e5, millionLPerGwYr };
}
