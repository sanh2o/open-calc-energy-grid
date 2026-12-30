export function compute({ rhoSoil = 100, freqHz = 50 } = {}) {
  const rho = Math.max(5, Number.isFinite(Number(rhoSoil)) ? Number(rhoSoil) : 100);
  const f = Math.max(10, Number.isFinite(Number(freqHz)) ? Number(freqHz) : 50);
  // Carson exact equivalent return depth D_e = 658.5 * sqrt(rho / f) meters
  const depthM = 658.5 * Math.sqrt(rho / f);
  // Carson earth resistance r_e = 9.8696e-4 * f ohm/km (independent of rho!)
  const reOhmKm = 0.00098696 * f;
  // Skin depth delta = 503.3 * sqrt(rho / f)
  const skinM = 503.3 * Math.sqrt(rho / f);
  return { depthM, skinM, reOhmKm, depthKm: depthM / 1000 };
}
