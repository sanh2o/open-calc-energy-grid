export function backupCost(t, { kwhDay = 8, gridUsd = 0.14 } = {}) {
  const annualUsd = t.usd_kwh * kwhDay * 365;
  const multVsGrid = t.usd_kwh / gridUsd;
  const annualPremiumUsd = (t.usd_kwh - gridUsd) * kwhDay * 365;
  return { ...t, annualUsd, multVsGrid, annualPremiumUsd };
}
