export function compute({ compRatio = 10, gamma = 1.4 } = {}) {
  const r = Math.max(2, Math.min(24, Number(compRatio) || 10));
  const g = Math.max(1.2, Math.min(1.67, Number(gamma) || 1.4));
  const effPct = (1 - Math.pow(r, 1 - g)) * 100;
  // Peak compression temp ratio from 300 K ambient
  const compTempK = 300 * Math.pow(r, g - 1);
  const compTempC = compTempK - 273.15;
  return { effPct, compTempC, pressureMult: Math.pow(r, g), wastePct: 100 - effPct };
}
