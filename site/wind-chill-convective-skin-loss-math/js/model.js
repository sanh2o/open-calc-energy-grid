export function windChillC(tempC, windKmh) {
  if (tempC > 10 || windKmh < 4.8) return tempC;
  const v = Math.pow(windKmh, 0.16);
  return 13.12 + 0.6215 * tempC - 11.37 * v + 0.3965 * tempC * v;
}
export function windPenaltyC(tempC, windKmh) { return tempC - windChillC(tempC, windKmh); }
