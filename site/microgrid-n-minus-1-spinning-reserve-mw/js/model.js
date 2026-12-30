export function compute({ loadMw, unitCount, largestMw }) {
  const L = Math.max(1, Number(loadMw));
  const n = Math.max(2, Math.round(Number(unitCount)));
  const maxU = Math.max(L / n, Number(largestMw));
  const reserveMw = maxU;
  const totalOnlineMw = L + reserveMw;
  const reservePct = reserveMw / L;
  // ~18% no-load fuel penalty per MW of spinning reserve
  const idlePenaltyPct = (reserveMw * 0.18) / L;
  return { reserveMw, totalOnlineMw, reservePct, idlePenaltyPct };
}
