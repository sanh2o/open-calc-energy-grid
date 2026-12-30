export function compute({ faultMva = 300, invMw = 100 } = {}) {
  const sf = Math.max(20, Number(faultMva) || 300);
  const p = Math.max(5, Number(invMw) || 100);
  const scr = sf / p;
  // Approximate voltage sensitivity dV/dP ≈ 1/SCR (small-signal pu proxy)
  const voltSensPct = (1 / scr) * 100 * 0.1; // % voltage swing per 10% inverter step
  const weakFlag = scr < 3.0 ? 1 : 0;
  const maxSafeGflMw = sf / 3.0;
  return { scr, voltSensPct, weakFlag, maxSafeGflMw };
}
