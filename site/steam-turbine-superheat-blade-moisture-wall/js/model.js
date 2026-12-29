export function compute({ inletTempC, inletBar, turbineEffPct }) {
  const T1 = Math.max(200, Math.min(650, Number(inletTempC)));
  const P1 = Math.max(10, Math.min(280, Number(inletBar)));
  const etaT = Math.max(0.70, Math.min(0.95, Number(turbineEffPct) / 100));
  // Saturation temp correlation for water (accurate ~2-4C across 10-220 bar)
  const Tsat = Math.min(374, 100 * Math.pow(P1 / 1.013, 0.245));
  const superheatC = Math.max(0, T1 - Tsat);
  // Saturated vapor baseline at P1 + superheat enthalpy/entropy (condenser 0.08 bar: hf=173.9, hfg=2403, sf=0.5926, sfg=7.636)
  const hSat = 2795 - 0.85 * Math.max(0, P1 - 30) - 0.002 * Math.pow(Math.max(0, P1 - 100), 2);
  const sSat = 6.26 - 0.44 * Math.log(P1 / 30);
  const cp = 2.40 + 0.008 * P1; // pressure-adjusted kJ/kg-K superheated steam near vapor dome
  const h1 = hSat + cp * superheatC;
  const s1 = sSat + cp * Math.log((Math.max(T1, Tsat) + 273.15) / (Tsat + 273.15));
  const x2s = Math.min(1.0, Math.max(0.5, (s1 - 0.5926) / 7.636));
  const h2s = 173.9 + x2s * 2403;
  const workKjKg = etaT * Math.max(0, h1 - h2s);
  const h2 = h1 - workKjKg;
  const x2 = Math.min(1.0, Math.max(0.5, (h2 - 173.9) / 2403));
  const moistureFrac = Math.max(0, 1 - x2);
  const rankineEff = workKjKg / Math.max(100, h1 - 173.9);
  return { superheatC, workKjKg, moistureFrac, rankineEff };
}
