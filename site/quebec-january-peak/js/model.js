export function heatPumpCop(tempC) {
  return Math.max(1.3, Math.min(3.8, 3.2 + 0.06 * tempC));
}
export function qcPeakAtTemp(tempC, { baseGw = 20, slopeGwPerC = 0.62, baseboardShare = 0.72, hpAdoption = 0.0 } = {}) {
  const heatingGw = Math.max(0, 15 - tempC) * slopeGwPerC;
  const elecHeatGw = heatingGw * baseboardShare;
  const cop = heatPumpCop(tempC);
  const hpSavedGw = elecHeatGw * hpAdoption * (1 - 1 / cop);
  const totalGw = baseGw + heatingGw - hpSavedGw;
  return { tempC, heatingGw, elecHeatGw, cop, hpSavedGw, totalGw, baselineGw: baseGw + heatingGw };
}
