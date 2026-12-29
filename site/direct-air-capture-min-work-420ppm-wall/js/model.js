export function compute({ co2Ppm, secondLawEffPct, captureFracPct }) {
  const x0 = Math.max(100e-6, Math.min(0.60, Number(co2Ppm) / 1e6));
  const eta2 = Math.max(0.03, Math.min(0.50, Number(secondLawEffPct) / 100));
  const f = Math.max(0.20, Math.min(0.98, Number(captureFracPct) / 100));
  const R = 8.31446, T = 298.15;
  // Exact isothermal Gibbs free energy of separating f*x0 moles pure CO2 from 1 mole feed
  const rem = 1 - f * x0;
  const x1 = (x0 * (1 - f)) / rem;
  const gMix = (x) => (x <= 0 || x >= 1) ? 0 : x * Math.log(x) + (1 - x) * Math.log(1 - x);
  const wMinJmol = R * T * (rem * gMix(x1) - gMix(x0)) / (f * x0);
  const wMinKjMol = wMinJmol / 1000;
  // 1 tonne CO2 = 1,000,000 / 44.01 = 22,722.1 mol; 1 kWh = 3600 kJ
  const minKwhTonne = (wMinKjMol * 22722.1) / 3600;
  const realKwhTonne = minKwhTonne / eta2;
  // Molar volume at 25C, 1 atm = 0.024465 m3/mol
  const gasVolumeM3Tonne = (22722.1 * 0.024465) / (x0 * f);
  return { wMinKjMol, minKwhTonne, realKwhTonne, gasVolumeM3Tonne };
}
