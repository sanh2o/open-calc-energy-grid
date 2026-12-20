export function siteLandMetrics(site, { mineYears = 30 } = {}) {
  const annualTwh = (site.mw * site.cf * 8760) / 1e6;
  const totalKm2 = site.plant_km2 + site.fuel_km2_yr * mineYears;
  const km2PerTwhYr = totalKm2 / Math.max(0.01, annualTwh);
  const haPerTwhYr = km2PerTwhYr * 100;
  const powerDensityWm2 = (site.mw * site.cf) / Math.max(0.01, totalKm2);
  return { ...site, annualTwh, totalKm2, km2PerTwhYr, haPerTwhYr, powerDensityWm2 };
}
export function summarizeSites(sites, opts = {}) {
  return sites.map((s) => siteLandMetrics(s, opts));
}
