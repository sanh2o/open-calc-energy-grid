export function compute({ stages = 2 } = {}) {
  const n = Math.max(1, Math.min(20, Math.round(Number.isFinite(Number(stages)) ? Number(stages) : 2)));
  // Newman (1983) exact formula for N equal-area ideal actuator disks in series:
  // Cp_max(N) = 8*N*(N+1) / (3*(2*N+1)^2)  ? Check: N=1 => 16/27=59.26%, N=2 => 48/75=16/25=64.00%, N->inf => 2/3=66.67%!
  const cpMaxPct = ((8 * n * (n + 1)) / (3 * Math.pow(2 * n + 1, 2))) * 100;
  const betzPct = (16 / 27) * 100;
  return { cpMaxPct, betzPct, gainPp: cpMaxPct - betzPct, infGapPp: (200 / 3) - cpMaxPct };
}
