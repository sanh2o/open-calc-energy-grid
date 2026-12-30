export function compute({ diamMm = 6, lengthCm = 20, watts = 45 } = {}) {
  const d = Math.max(2, Number(diamMm) || 6);
  const L = Math.max(5, Number(lengthCm) || 20) / 100; // m
  const Q = Math.max(1, Number(watts) || 45);
  const hfg = 2.26e6; // J/kg latent heat of water
  const massFlowMgS = (Q / hfg) * 1e6;
  // Scaled empirical capillary limit for sintered water-copper pipe: Q_max ≈ k * d^2.5 / L
  const qMaxW = (0.145 * Math.pow(d, 2.5)) / L;
  const loadPct = (Q / qMaxW) * 100;
  // Compare effective k vs solid copper (400 W/mK) over same area with dT=3 K
  const areaM2 = Math.PI * Math.pow(d / 2000, 2);
  const kEff = (Q * L) / (areaM2 * 3);
  const copperMult = kEff / 400;
  return { massFlowMgS, qMaxW, loadPct, copperMult };
}
