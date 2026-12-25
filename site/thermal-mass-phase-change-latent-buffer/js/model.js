export function storageKjPerKg(m) {
  return m.mode === 'latent' ? m.latent : m.cp * m.dt;
}
export function equivalentDeltaT(latentKjKg, cpKjKgC) {
  return latentKjKg / Math.max(0.1, cpKjKgC);
}
export function massForKwh(kwh, kjPerKg) {
  return (kwh * 3600) / Math.max(0.1, kjPerKg);
}
