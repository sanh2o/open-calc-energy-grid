export function compute({ ambientC, irradianceWm2, gammaPctC }) {
  const Ta = Number(ambientC);
  const G = Math.max(50, Math.min(1300, Number(irradianceWm2)));
  const gamma = Math.max(0.15, Math.min(0.55, Number(gammaPctC))) / 100;
  // Standard Ross / NOCT=45C open-rack relation: T_cell = T_a + ((NOCT - 20)/800)*G
  const cellTempC = Ta + ((45 - 20) / 800) * G;
  const tempFactor = Math.max(0.5, 1 - gamma * (cellTempC - 25));
  const actualWattsPerKw = G * tempFactor;
  const thermalDerateFrac = 1 - tempFactor;
  return { cellTempC, tempFactor, actualWattsPerKw, thermalDerateFrac };
}
