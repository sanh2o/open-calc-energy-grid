export function compute({ voltV = 100, gapMm = 2 } = {}) {
  const V = Math.max(5, Number.isFinite(Number(voltV)) ? Number(voltV) : 100);
  const d = Math.max(0.2, Number.isFinite(Number(gapMm)) ? Number(gapMm) : 2) / 1000; // meters
  // Exact electron Child-Langmuir constant K = (4/9)*eps0*sqrt(2*e/me) = 2.334e-6 A/V^(3/2)
  const K = 2.334e-6;
  const jAm2 = K * Math.pow(V, 1.5) / (d * d);
  const jMaCm2 = jAm2 * 0.1; // 1 A/m^2 = 0.1 mA/cm^2
  const powerWm2 = jAm2 * V;
  return { jAm2, jMaCm2, powerKwM2: powerWm2 / 1000, perveanceMicro: (jAm2 * d * d / Math.pow(V, 1.5)) * 1e6 };
}
