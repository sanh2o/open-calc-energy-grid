export function compute({ powerW, voltageV, oneWayM }) {
  const P = Math.max(100, Number(powerW));
  const V = Math.max(12, Number(voltageV));
  const L = Math.max(1, Number(oneWayM)) * 2; // round-trip copper meters
  const dropFrac = 0.02; // fixed 2% voltage drop limit
  const rho = 1.72e-8; // copper ohm*m
  const density = 8960; // kg/m3
  const amps = P / V;
  const maxR = (dropFrac * V) / amps; // = 0.02 * V^2 / P
  const areaM2 = (rho * L) / maxR;
  const areaMm2 = areaM2 * 1e6;
  const copperKg = areaM2 * L * density;
  const lossW = P * dropFrac;
  return { amps, areaMm2, copperKg, lossW };
}
