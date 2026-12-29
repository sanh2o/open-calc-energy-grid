export function compute({ cellV, faradayEff, mwStack }) {
  const V = Math.max(1.0, Number(cellV));
  const etaF = Math.max(0.5, Math.min(1.0, Number(faradayEff) / 100));
  const MW = Math.max(0.1, Number(mwStack));
  const F = 96485.33212; // C/mol
  const M_H2 = 2.01588; // g/mol
  // Charge per kg H2 (C): (1000 / M_H2) * 2 * F
  const ahPerKg = ((1000 / M_H2) * 2 * F) / 3600;
  const kwhPerKg = (ahPerKg * V) / (1000 * etaF);
  const lhvEff = 33.33 / kwhPerKg;
  const kgPerHour = (MW * 1000) / kwhPerKg;
  return { ahPerKg, kwhPerKg, lhvEff, kgPerHour };
}
