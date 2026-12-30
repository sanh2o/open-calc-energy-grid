export function compute({ freqHz, radiusMm, relResistivity }) {
  const f = Math.max(1, Number(freqHz));
  const rMm = Math.max(0.1, Number(radiusMm));
  const rho = 1.68e-8 * Math.max(0.5, Number(relResistivity)); // copper baseline
  const mu0 = 4 * Math.PI * 1e-7;
  const deltaM = Math.sqrt(rho / (Math.PI * f * mu0));
  const deltaMm = deltaM * 1000;
  // Effective conducting annular area vs full solid cross-section
  const rIn = Math.max(0, rMm - deltaMm);
  const fullArea = Math.PI * rMm * rMm;
  const effArea = fullArea - Math.PI * rIn * rIn;
  const racRdc = fullArea / Math.max(1e-9, effArea);
  const activeSharePct = effArea / fullArea;
  return { deltaMm, deltaUm: deltaMm * 1000, racRdc, activeSharePct };
}
