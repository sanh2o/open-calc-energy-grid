export function fanSwap({ oldW = 75, newW = 28, hrsDay = 12, stockM = 450, coincidence = 0.60, tariffRs = 7.0, priceDeltaRs = 1800 } = {}) {
  const savedW = Math.max(0, oldW - newW);
  const kwhSavedPerFanYr = (savedW * hrsDay * 365) / 1000;
  const rsSavedPerFanYr = kwhSavedPerFanYr * tariffRs;
  const paybackMonths = rsSavedPerFanYr > 0 ? (priceDeltaRs / rsSavedPerFanYr) * 12 : Infinity;
  const peakGwShaved = (stockM * 1e6 * savedW * coincidence) / 1e9;
  const coalPlantsAvoided = peakGwShaved / 1.0; // 1,000 MW unit equivalent
  const annualTwhSaved = (stockM * 1e6 * kwhSavedPerFanYr) / 1e9;
  return { savedW, kwhSavedPerFanYr, rsSavedPerFanYr, paybackMonths, peakGwShaved, coalPlantsAvoided, annualTwhSaved };
}
