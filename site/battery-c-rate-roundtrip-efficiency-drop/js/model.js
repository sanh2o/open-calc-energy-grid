// fracR = (I_1C * R_internal) / V_oc (typical 0.05-0.12 depending on chemistry/age)
export function roundTripEff(cRate, fracR = 0.08) {
  const drop = cRate * fracR;
  if (drop >= 0.9) return 0;
  return (1 - drop) / (1 + drop);
}
export function heatPowerRatio(cRate) {
  // Relative to 1C heat dissipation (I^2 * R)
  return cRate * cRate;
}
export function chargeVoltage(voc, cRate, fracR = 0.08) {
  return voc * (1 + cRate * fracR);
}
