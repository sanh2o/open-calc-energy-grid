export function feederPeak(d, coinc, { chargerKw = d.charger_kw, evShare = d.ev_share } = {}) {
  const evs = d.homes * evShare;
  const evKw = evs * chargerKw * coinc;
  const totalKw = d.base_heat_kw + evKw;
  const utilPct = (totalKw / d.tx_cap_kw) * 100;
  const overloadKw = Math.max(0, totalKw - d.tx_cap_kw);
  return { coinc, evKw, totalKw, utilPct, overloadKw, overloads: overloadKw > 0 };
}
