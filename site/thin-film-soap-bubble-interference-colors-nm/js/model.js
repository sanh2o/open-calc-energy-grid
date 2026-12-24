export function peakLambdaNm(dNm, m = 0, n = 1.33) {
  return (2 * n * Math.max(1, dNm)) / (m + 0.5);
}
export function filmBand(dNm) {
  if (dNm < 45) return 'Newton black (popping!)';
  if (dNm < 110) return 'Silvery white-blue';
  if (dNm < 160) return 'Gold / amber';
  if (dNm < 220) return 'Magenta / violet';
  return 'Multi-order pastel bands';
}
