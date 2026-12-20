export function atcHiddenBill(st, { kwhMonth = 200 } = {}) {
  const surchargeFactor = 1 / Math.max(0.1, 1 - st.atc_loss) - 1;
  const baseRs = kwhMonth * st.acs_rs;
  const hiddenRsMonth = baseRs * surchargeFactor;
  return { surchargeFactor, baseRs, hiddenRsMonth, hiddenRsYear: hiddenRsMonth * 12, effRsKwh: st.acs_rs * (1 + surchargeFactor) };
}
export function rankStates(states, opts = {}) {
  return states.map((s) => ({ ...s, ...atcHiddenBill(s, opts) })).sort((a, b) => b.hiddenRsMonth - a.hiddenRsMonth);
}
