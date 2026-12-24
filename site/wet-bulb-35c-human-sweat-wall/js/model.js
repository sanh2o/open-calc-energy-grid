export function wetBulbC(tC, rhPct) {
  const T = tC, RH = Math.max(5, Math.min(99, rhPct));
  return T * Math.atan(0.151977 * Math.sqrt(RH + 8.313659))
    + Math.atan(T + RH)
    - Math.atan(RH - 1.676331)
    + 0.00391838 * Math.pow(RH, 1.5) * Math.atan(0.023101 * RH)
    - 4.686035;
}
export function heatMarginC(tC, rhPct, limitC = 35) { return limitC - wetBulbC(tC, rhPct); }
