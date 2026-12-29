export function compute({ spacingM, thickM, flowM3h }) {
  const L = Math.max(100, Number(spacingM));
  const H = Math.max(5, Number(thickM));
  const Q = Math.max(10, Number(flowM3h));
  // Effective volumetric heat capacity ratio gamma = phi + (1-phi)*(rho_r*c_r)/(rho_w*c_w)
  // For phi=0.20, rho_w*c_w=4.18 MJ/m3K, rho_r*c_r=2.30 MJ/m3K -> gamma = 0.6402
  const gamma = 0.20 + 0.80 * (2.30 / 4.18);
  const qM3Yr = Q * 8760;
  const breakthroughYr = (Math.PI * H * L * L * gamma) / (3 * qM3Yr);
  const hydraulicYr = (Math.PI * 0.20 * H * L * L) / (3 * qM3Yr);
  const mwThermal = (Q / 3600) * 4.18 * 45; // 45 C delta-T extraction
  const lifetimeGwh = mwThermal * breakthroughYr * 8.76;
  return { breakthroughYr, hydraulicYr, mwThermal, lifetimeGwh };
}
