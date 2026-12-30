export function compute({ chpElecPct, chpHeatPct, refElecPct }) {
  const ee = Math.max(0.1, Number(chpElecPct) / 100);
  const eh = Math.max(0, Number(chpHeatPct) / 100);
  const refE = Math.max(0.2, Number(refElecPct) / 100);
  const refH = 0.9; // EU benchmark condensing boiler
  const sepFuelNeeded = ee / refE + eh / refH;
  const pes = 1 - 1 / Math.max(1e-9, sepFuelNeeded);
  const totalEffPct = (ee + eh) * 100;
  return { totalEffPct, sepFuelNeeded, pes, pesPct: pes * 100 };
}
