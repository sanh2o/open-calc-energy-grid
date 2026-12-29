export function compute({ outerRadiusMm, kWmK, hWm2K }) {
  const r1 = 0.003; // 3 mm bare radius (6 mm OD wire/tube)
  const r2 = Math.max(r1, Number(outerRadiusMm) / 1000);
  const k = Math.max(0.015, Number(kWmK));
  const h = Math.max(2, Number(hWm2K));
  const dT = 50; // 50 K above ambient
  const rCond = Math.log(r2 / r1) / (2 * Math.PI * k);
  const rConv = 1 / (2 * Math.PI * r2 * h);
  const rTot = rCond + rConv;
  const rBare = 1 / (2 * Math.PI * r1 * h);
  const qWm = dT / rTot;
  const qBareWm = dT / rBare;
  const heatRatio = qWm / qBareWm;
  const rCritMm = (k / h) * 1000;
  return { qWm, qBareWm, heatRatio, rCritMm };
}
