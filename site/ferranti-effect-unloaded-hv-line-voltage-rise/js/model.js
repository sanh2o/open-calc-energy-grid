export function compute({ lengthKm = 400, freqHz = 50 } = {}) {
  const L = Math.max(20, Math.min(1100, Number(lengthKm) || 400));
  const f = Number(freqHz) >= 55 ? 60 : 50;
  // Lossless overhead line wave speed ~ 295,000 km/s => beta = 2*pi*f / v
  const beta = (2 * Math.PI * f) / 295000;
  const theta = Math.min(1.45, beta * L);
  const vrPu = 1 / Math.cos(theta);
  const risePct = (vrPu - 1) * 100;
  const quarterWaveKm = 295000 / (4 * f);
  return { vrPu, risePct, thetaDeg: theta * 180 / Math.PI, quarterWaveKm };
}
