export function compute({ freqHz, poles, slipPct, airGapKw }) {
  const f = Math.max(10, Number(freqHz));
  const P = Math.max(2, Math.round(Number(poles) / 2) * 2);
  const s = Math.max(0.001, Math.min(0.4, Number(slipPct) / 100));
  const Pg = Math.max(1, Number(airGapKw));
  const syncRpm = (120 * f) / P;
  const rotorRpm = syncRpm * (1 - s);
  const rotorLossKw = Pg * s;
  const mechKw = Pg * (1 - s);
  const rotorEff = 1 - s;
  const torqueNm = (mechKw * 1000) / ((2 * Math.PI * rotorRpm) / 60);
  return { syncRpm, rotorRpm, rotorLossKw, mechKw, rotorEff, torqueNm };
}
