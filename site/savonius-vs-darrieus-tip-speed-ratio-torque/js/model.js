export function compute({ tsr = 7.5, radiusM = 50, windMs = 10 } = {}) {
  const l = Math.max(0.4, Math.min(15, Number(tsr) || 7.5));
  const R = Math.max(2, Number(radiusM) || 50);
  const v = Math.max(2, Number(windMs) || 10);
  const tipSpeedMs = l * v;
  const rpm = (tipSpeedMs / (2 * Math.PI * R)) * 60;
  // Smooth bell approximation anchored to 3-blade peak Cp=0.48 at lambda=7.5
  const cp = Math.max(0.05, Math.min(0.50, 0.48 * Math.exp(-Math.pow((l - 7.5) / 3.8, 2))));
  const torqueCoeff = cp / l;
  return { cp, tipSpeedMs, rpm, torqueCoeff };
}
