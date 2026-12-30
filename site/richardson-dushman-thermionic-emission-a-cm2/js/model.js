export function compute({ tempK = 2500, phiEv = 4.5 } = {}) {
  const T = Math.max(800, Math.min(3600, Number.isFinite(Number(tempK)) ? Number(tempK) : 2500));
  const phi = Math.max(1.2, Math.min(6.0, Number.isFinite(Number(phiEv)) ? Number(phiEv) : 4.5));
  const A = 120.17; // A / (cm^2 * K^2) universal constant
  const kEv = 8.617333e-5; // eV / K
  const lnJ = Math.log(A * T * T) - phi / (kEv * T);
  const log10J = lnJ / Math.LN10;
  const jAcm2 = Math.exp(Math.min(30, lnJ));
  return { jAcm2, log10J, phiOverKt: phi / (kEv * T) };
}
