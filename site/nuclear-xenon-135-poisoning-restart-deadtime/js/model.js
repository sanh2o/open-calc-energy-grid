export function compute({ hours, fluxScale }) {
  const t = Math.max(0, Number(hours));
  const f = Math.max(0.2, Math.min(2.5, Number(fluxScale)));
  const lamI = Math.LN2 / 6.57; // hr^-1
  const lamX = Math.LN2 / 9.14; // hr^-1
  // Normalized equilibrium Xe = 1.0; equilibrium I/Xe ratio rises with neutron flux burnout rate
  // At high-flux PWR (f=1), burnout sigma*phi ~ 6.0 * lamX, so parent I-135 inventory is (1 + 6.0*f) * Xe * lamX/lamI
  const burnoutMult = 1 + 6.0 * f;
  const I0 = burnoutMult * (lamX / lamI);
  const Xe0 = 1.0;
  const xeRel = Xe0 * Math.exp(-lamX * t) + (lamI * I0 / (lamX - lamI)) * (Math.exp(-lamI * t) - Math.exp(-lamX * t));
  const negPcm = 2800 * xeRel; // ~2800 pcm equilibrium worth at full power
  const iRemaining = Math.exp(-lamI * t);
  return { xeRel, negPcm, iRemaining, aboveEq: xeRel > 1.0 ? 1 : 0 };
}
