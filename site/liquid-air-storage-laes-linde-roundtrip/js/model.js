export function compute({ coldRecyclePct, expandTempC, turboEffPct }) {
  const rCold = Math.max(0, Math.min(0.95, Number(coldRecyclePct) / 100));
  const Texp = Math.max(280, Number(expandTempC) + 273.15);
  const eta = Math.max(0.70, Math.min(0.95, Number(turboEffPct) / 100));
  // Claude liquefaction ~0.44 kWh/kg at 85% turbo without cold recycle; cold recycle cuts up to 52%
  const wChargeKwhKg = 0.44 * (0.85 / eta) * (1 - 0.52 * rCold);
  // 3-stage reheat turbine expansion from 100 bar to 1 bar (air cp=1.005 kJ/kg-K, k=1.4 -> (k-1)/k=0.2857)
  const stageDrop = 1 - Math.pow(100, -0.2857 / 3);
  const wDisKwhKg = eta * (3 * 1.005 * Texp * stageDrop / 3600);
  const rte = Math.min(0.90, wDisKwhKg / wChargeKwhKg);
  // Energy density of liquid air tank (870 kg/m3)
  const tankKwhPerM3 = 870 * wDisKwhKg;
  return { wChargeKwhKg, wDisKwhKg, rte, tankKwhPerM3 };
}
