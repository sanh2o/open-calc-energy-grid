export function compute({ albedoPct, heightM, bifacialityPct }) {
  const alpha = Math.max(0.05, Math.min(0.95, Number(albedoPct) / 100));
  const h = Math.max(0.1, Math.min(4.0, Number(heightM)));
  const phi = Math.max(0.4, Math.min(0.95, Number(bifacialityPct) / 100));
  const widthM = 2.0;
  const hw = h / widthM;
  // View-factor and self-shadowing clearance factor (Marion/NREL empirical form)
  const viewGeo = 0.65 * (1 - Math.exp(-1.8 * hw)) * (1 - 0.35 * Math.exp(-1.5 * hw));
  const rearRatio = alpha * viewGeo;
  const bifacialGain = rearRatio * phi;
  const totalYieldFactor = 1 + bifacialGain;
  const extraKwhPerKw = 1500 * bifacialGain;
  return { rearRatio, bifacialGain, totalYieldFactor, extraKwhPerKw };
}
