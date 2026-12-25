// Ultimate (no-recombination) efficiency at T_sun = 5778 K blackbody for bandgap Eg (eV)
const H_EV_S = 4.135667696e-15;
const KB_EV_K = 8.617333262e-5;
const T_SUN = 5778;
export function ultimateEfficiency(egEv) {
  const xG = egEv / (KB_EV_K * T_SUN);
  let num = 0, den = 0;
  const dx = 0.05;
  for (let x = 0.05; x <= 20; x += dx) {
    const bb = (x * x * x) / (Math.exp(x) - 1);
    den += bb * dx;
    if (x >= xG) num += (xG / x) * bb * dx;
  }
  return num / den;
}
export function shockleyQueisserApprox(egEv) {
  // Apply standard ~0.72 voltage/fill-factor Carnot+recombination knockdown for 1-sun AM1.5
  return ultimateEfficiency(egEv) * 0.72;
}
export function bandgapNm(egEv) {
  return 1239.84 / Math.max(0.1, egEv);
}
