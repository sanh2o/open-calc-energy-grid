export function airyUm(fStop, lambdaNm = 550) {
  return 2.44 * (lambdaNm / 1000) * Math.max(0.7, fStop);
}
export function airyPixels(fStop, pitchUm = 4.35, lambdaNm = 550) {
  return airyUm(fStop, lambdaNm) / Math.max(0.5, pitchUm);
}
