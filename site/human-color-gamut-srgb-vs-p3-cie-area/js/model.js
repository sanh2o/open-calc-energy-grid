export function triArea(r, g, b) {
  return 0.5 * Math.abs(r[0] * (g[1] - b[1]) + g[0] * (b[1] - r[1]) + b[0] * (r[1] - g[1]));
}
export function visionShare(area, totalHuman = 0.335) {
  return area / totalHuman;
}
