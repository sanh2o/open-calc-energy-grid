export function compute({ fomPct = 32, orthoConv = 1 } = {}) {
  const fom = Math.max(0.15, Math.min(1.0, (Number(fomPct) || 32) / 100));
  const conv = Number(orthoConv) >= 0.5 ? 1 : 0;
  // Minimum reversible work from 300 K -> 20.3 K LH2: ~3.23 kWh/kg (no ortho-para) or ~3.92 kWh/kg (with para)
  const minWorkKwh = conv ? 3.92 : 3.23;
  const actualKwhKg = minWorkKwh / fom;
  const lhvSharePct = (actualKwhKg / 33.33) * 100;
  const keptEnergyPct = Math.max(0, 100 - lhvSharePct);
  return { minWorkKwh, actualKwhKg, lhvSharePct, keptEnergyPct };
}
