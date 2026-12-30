export function compute({ tInitC = 25, tInvK = 202, dropBar = 350 } = {}) {
  const t0 = Number.isFinite(Number(tInitC)) ? Number(tInitC) : 25;
  const T = t0 + 273.15;
  const Tinv = Math.max(20, Number.isFinite(Number(tInvK)) ? Number(tInvK) : 202);
  const dP = Math.max(1, Number.isFinite(Number(dropBar)) ? Number(dropBar) : 350);
  // Simplified van der Waals sign-exact JT coefficient mu_JT (K/bar) ~ 0.14*(Tinv/T - 1) scaled
  const muKPerBar = 0.09 * (1 - T / Tinv); // positive => cools on expansion (dP > 0), negative => WARMS
  const deltaTC = -muKPerBar * dP; // final - initial (°C)
  const cools = deltaTC < 0 ? 1 : 0;
  return { muKPerBar, deltaTC, tFinalC: t0 + deltaTC, cools };
}
