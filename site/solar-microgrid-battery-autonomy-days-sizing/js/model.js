export function batterySizeKwh(dailyKwh, autonomyDays, dod = 0.85, invEff = 0.92) {
  return (Math.max(0, dailyKwh) * Math.max(0, autonomyDays)) / (Math.max(0.1, dod) * Math.max(0.1, invEff));
}
export function solarArrayKw(dailyKwh, sunHours = 4.5, derate = 0.78) {
  return Math.max(0, dailyKwh) / (Math.max(0.5, sunHours) * Math.max(0.2, derate));
}
