export function inverterAnnualLoss(chem, { dailyBackupKwh = 0.6, tariffRs = 7.5, householdsM = 35 } = {}) {
  const cyclingLossKwh = dailyBackupKwh * 365 * (1 / chem.eta_rt - 1);
  const standbyLossKwh = (chem.standby_w * 24 * 365) / 1000;
  const totalLossKwh = cyclingLossKwh + standbyLossKwh;
  const nationalTwh = (totalLossKwh * householdsM * 1e6) / 1e9;
  const homeCostRs = totalLossKwh * tariffRs;
  return { cyclingLossKwh, standbyLossKwh, totalLossKwh, standbyShare: standbyLossKwh / Math.max(1e-6, totalLossKwh), homeCostRs, nationalTwh, nationalCostCr: (nationalTwh * 1e9 * tariffRs) / 1e7 };
}
