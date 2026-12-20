export function timeTax(r, { hrsOverride = null, wageOverride = null } = {}) {
  const hd = hrsOverride !== null ? hrsOverride : r.hrs_day;
  const wg = wageOverride !== null ? wageOverride : r.wage_usd_hr;
  const hrsYr = hd * 365;
  const shadowUsdYr = hrsYr * wg;
  const lpgUsdYr = r.lpg_mo_usd * 12;
  const ratio = shadowUsdYr / Math.max(1, lpgUsdYr);
  return { ...r, hd, wg, hrsYr, shadowUsdYr, lpgUsdYr, ratio };
}
