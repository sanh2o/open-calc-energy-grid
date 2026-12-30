export function compute({ lossMw = 1000, sysGw = 20, inertiaSec = 5.0 } = {}) {
  const dP = Math.max(50, Number.isFinite(Number(lossMw)) ? Number(lossMw) : 1000);
  const S = Math.max(1, Number.isFinite(Number(sysGw)) ? Number(sysGw) : 20) * 1000; // MW
  const H = Math.max(0.5, Number.isFinite(Number(inertiaSec)) ? Number(inertiaSec) : 5.0);
  const f0 = 50;
  const rocofHzS = (dP * f0) / (2 * H * S);
  const secToDrop1Hz = 1.0 / rocofHzS;
  const kineticGws = (H * S) / 1000;
  return { rocofHzS, secToDrop1Hz, kineticGws };
}
