export function compute({ areaKm2, rangeM, effPct }) {
  const A = Math.max(0.1, Number(areaKm2)) * 1e6; // m^2
  const R = Math.max(0.5, Number(rangeM));
  const eff = Math.max(0.1, Math.min(0.85, Number(effPct) / 100));
  const rho = 1025, g = 9.81;
  // Potential energy per ebb tide (J) = 0.5 * rho * g * A * R^2
  const tideJ = 0.5 * rho * g * A * R * R;
  const tideMwh = (tideJ * eff) / 3.6e9;
  // 1.932 semi-diurnal tidal cycles per 24h day (12.42h period)
  const avgMw = (tideMwh * 1.932) / 24;
  const mwPerKm2 = avgMw / Math.max(0.1, Number(areaKm2));
  return { tideMwh, avgMw, mwPerKm2, annualGwh: (avgMw * 8760) / 1000 };
}
