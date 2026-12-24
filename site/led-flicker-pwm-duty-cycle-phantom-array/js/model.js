export function dotSpacingDeg(freqHz, eyeDps = 300) {
  return Math.max(0, eyeDps) / Math.max(10, freqHz);
}
export function pulsePeriodMs(freqHz) {
  return 1000 / Math.max(10, freqHz);
}
