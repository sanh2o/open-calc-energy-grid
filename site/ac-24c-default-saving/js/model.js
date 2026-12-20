export function acSavings({ fromC = 20, toC = 24, stockM = 100, unitKw = 1.45, coincidence = 0.48, hrsSeason = 900, tariffRs = 8.0, pctPerC = 0.06 } = {}) {
  const deltaC = Math.max(0, toC - fromC);
  const saveFrac = Math.min(0.60, deltaC * pctPerC);
  const peakGwShaved = (stockM * 1e6 * unitKw * coincidence * saveFrac) / 1e6;
  const kwhPerUnitYr = unitKw * hrsSeason * saveFrac;
  const rsPerUnitYr = kwhPerUnitYr * tariffRs;
  const nationalTwhYr = (stockM * 1e6 * kwhPerUnitYr) / 1e9;
  return { deltaC, saveFrac, peakGwShaved, kwhPerUnitYr, rsPerUnitYr, nationalTwhYr, nationalCostCr: (nationalTwhYr * 1e9 * tariffRs) / 1e7 };
}
