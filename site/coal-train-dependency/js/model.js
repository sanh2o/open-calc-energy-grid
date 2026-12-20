export function coalShock(d, { coalCutPct = 0.50, paxFareHikePct = 0.0 } = {}) {
  const coalRevCr = d.freight_rev_cr * d.coal_rev_share;
  const lostCoalRevCr = coalRevCr * coalCutPct;
  const paxDeficitCr = d.passenger_cost_cr - d.passenger_rev_cr;
  const newPaxRevCr = d.passenger_rev_cr * (1 + paxFareHikePct);
  const netGapCr = lostCoalRevCr - (newPaxRevCr - d.passenger_rev_cr);
  const equivPaxHikePct = (lostCoalRevCr / d.passenger_rev_cr) * 100;
  return { coalRevCr, lostCoalRevCr, paxDeficitCr, netGapCr, equivPaxHikePct, coalMtLost: d.freight_mt * d.coal_tonnage_share * coalCutPct };
}
export function shockTable(d) {
  return [0.2, 0.4, 0.5, 0.6, 0.8].map((cut) => ({ cutPct: Math.round(cut * 100), ...coalShock(d, { coalCutPct: cut }) }));
}
