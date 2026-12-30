function waterDensity(T) {
  // Smooth empirical Kell/Thiesen polynomial accurate 0-100 C (kg/m3)
  return 1000 * (1 - ((T + 288.9414) * Math.pow(T - 3.9863, 2)) / (508929.2 * (T + 68.12963)));
}
export function compute({ coldC, hotC, heightM }) {
  const Tc = Math.max(5, Math.min(75, Number(coldC)));
  const Th = Math.max(Tc + 1, Math.min(95, Number(hotC)));
  const H = Math.max(0.2, Number(heightM));
  const dRho = Math.max(0, waterDensity(Tc) - waterDensity(Th));
  const headPa = dRho * 9.80665 * H;
  const headMmW = headPa / 9.80665;
  // Illustrative flow rate proxy in 22mm ID loop (L/min) proportional to sqrt(headPa)
  const estFlowLpm = Math.sqrt(headPa / 120) * 1.4;
  return { dRho, headPa, headMmW, estFlowLpm };
}
