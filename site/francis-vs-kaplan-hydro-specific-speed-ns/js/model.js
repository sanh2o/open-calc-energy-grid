export function compute({ headM = 120, powerMw = 100, rpm = 300 } = {}) {
  const H = Math.max(3, Number(headM) || 120);
  const P = Math.max(1, Number(powerMw) || 100) * 1000; // kW
  const N = Math.max(30, Number(rpm) || 300);
  // Metric specific speed Ns (kW, m, rpm): N * sqrt(P_kW) / H^1.25
  const ns = (N * Math.sqrt(P)) / Math.pow(H, 1.25);
  const familyCode = ns < 60 ? 1 : (ns <= 350 ? 2 : 3); // 1=Pelton, 2=Francis, 3=Kaplan
  return { ns, familyCode, powerKw: P, headFactor: Math.pow(H, 1.25) };
}
