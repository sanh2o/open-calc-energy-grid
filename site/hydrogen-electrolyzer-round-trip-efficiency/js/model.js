export function chainEfficiency(steps) {
  return steps.reduce((prod, s) => prod * s, 1);
}
export function inputPerOutputKwh(steps) {
  return 1 / Math.max(1e-6, chainEfficiency(steps));
}
