export function cloudTonnes(volKm3, lwcGm3 = 0.5) {
  return Math.max(0, volKm3) * Math.max(0, lwcGm3) * 1000;
}
export function elephantCount(tonnes) { return tonnes / 5; }
