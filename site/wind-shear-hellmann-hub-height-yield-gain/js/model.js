export function compute({ refSpeedMs, hubHeightM, alpha }) {
  const v0 = Math.max(1, Number(refSpeedMs));
  const H = Math.max(20, Number(hubHeightM));
  const a = Math.max(0.05, Math.min(0.45, Number(alpha)));
  const H0 = 80; // reference hub height (m)
  const vHub = v0 * Math.pow(H / H0, a);
  const powerMult = Math.pow(H / H0, 3 * a);
  const powerGainPct = powerMult - 1;
  const speedGainPct = vHub / v0 - 1;
  return { vHub, speedGainPct, powerMult, powerGainPct };
}
