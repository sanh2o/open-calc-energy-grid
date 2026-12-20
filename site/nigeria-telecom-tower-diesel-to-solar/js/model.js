export function towerPayback(d, dieselUsdL, { capex = d.solar_capex_usd, cutFrac = d.diesel_cut_frac } = {}) {
  const kwhYr = d.tower_kw * 8760;
  const dieselLYr = kwhYr * d.diesel_l_kwh;
  const savedLYr = dieselLYr * cutFrac;
  const annualSaveUsd = savedLYr * dieselUsdL;
  const paybackYrs = capex / Math.max(1, annualSaveUsd);
  return { dieselUsdL, kwhYr, dieselLYr, savedLYr, annualSaveUsd, paybackYrs };
}
