export function captureMetrics(m, { baseEur = 75, storageLift = 0.0 } = {}) {
  const effRatio = Math.min(1.05, m.capture_ratio + storageLift);
  const captureEur = baseEur * effRatio;
  const revLossPct = (1 - effRatio) * 100;
  return { ...m, effRatio, captureEur, revLossPct };
}
