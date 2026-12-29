export function compute({ jAmpCm2, rOhmCm2, tempC }) {
  const j = Math.max(0.001, Number(jAmpCm2));
  const R = Math.max(0.05, Number(rOhmCm2));
  const T = Number(tempC) + 273.15;
  // Reversible Nernst voltage drops ~0.85 mV/K above 298K
  const eRev = 1.229 - 0.00085 * (T - 298.15);
  // Activation (Tafel) + ohmic + concentration polarization
  const vAct = j <= 0.002 ? 0 : 0.045 * Math.log(j / 0.001);
  const vOhm = j * R;
  const vConc = j > 1.2 ? 0.05 * Math.pow(j - 1.2, 2) : 0;
  const vCell = Math.max(0.1, eRev - vAct - vOhm - vConc);
  const lhvEff = vCell / 1.253;
  const powerWcm2 = vCell * j;
  const heatWcm2 = Math.max(0, (1.253 - vCell) * j);
  return { vCell, lhvEff, powerWcm2, heatWcm2 };
}
