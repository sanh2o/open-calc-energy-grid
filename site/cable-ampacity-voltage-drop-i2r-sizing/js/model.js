// Copper resistivity at 20C: 1.68e-8 ohm*m; area in mm^2
export function wireResistanceOhm(lengthM, areaMm2, roundTrip = true) {
  const rho = 1.68e-8;
  const dist = roundTrip ? 2 * lengthM : lengthM;
  return (rho * dist) / (areaMm2 * 1e-6);
}
export function voltageDropPct(powerW, volts, lengthM, areaMm2) {
  const I = powerW / Math.max(1, volts);
  const dv = I * wireResistanceOhm(lengthM, areaMm2, true);
  return (dv / Math.max(1, volts)) * 100;
}
export function lineLossW(powerW, volts, lengthM, areaMm2) {
  const I = powerW / Math.max(1, volts);
  return I * I * wireResistanceOhm(lengthM, areaMm2, true);
}
