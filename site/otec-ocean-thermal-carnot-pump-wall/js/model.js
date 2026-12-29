export function compute({ surfaceC, deepC, pipeLenM }) {
  const Th = Number(surfaceC) + 273.15;
  const Tc = Number(deepC) + 273.15;
  const dT = Math.max(4, Th - Tc);
  const L = Math.max(300, Math.min(3000, Number(pipeLenM)));
  const carnotEff = dT / Th;
  // 8°C combined evaporator + condenser pinch across closed-cycle NH3 exchangers, 80% turbine
  const dTcycle = Math.max(1, dT - 8);
  const grossEff = 0.80 * (dTcycle / (Th - 4));
  // Parasitic cold+warm pumping fraction scales with pipe friction and (24/dT)^1.5
  const pumpFrac = Math.min(0.95, (0.14 + 0.00022 * L) * Math.pow(24 / dT, 1.5));
  const netEff = Math.max(0, grossEff * (1 - pumpFrac));
  const coldFlowM3sPerMw = 4.2 * (24 / dT) / Math.max(0.15, 1 - pumpFrac);
  return { dT, carnotEff, grossEff, pumpFrac, netEff, coldFlowM3sPerMw };
}
