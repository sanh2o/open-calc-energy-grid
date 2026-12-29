export function compute({ headM, speedRatio, deflectDeg }) {
  const H = Math.max(10, Number(headM));
  const phi = Math.max(0, Math.min(1, Number(speedRatio)));
  const deg = Math.max(30, Math.min(180, Number(deflectDeg)));
  const g = 9.81;
  const jetSpeedMs = 0.98 * Math.sqrt(2 * g * H);
  const bucketMs = phi * jetSpeedMs;
  const rad = deg * Math.PI / 180;
  const hydraulicEff = 2 * phi * (1 - phi) * (1 - Math.cos(rad));
  const kwPerM3s = (1000 * g * H * hydraulicEff * 0.96) / 1000;
  return { jetSpeedMs, bucketMs, hydraulicEff, kwPerM3s };
}
