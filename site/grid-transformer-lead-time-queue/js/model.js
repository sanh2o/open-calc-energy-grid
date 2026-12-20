export function queueProjection(d, demandYr, { capMult = 1.0, yrs = 4 } = {}) {
  const capYr = d.base_cap_yr * capMult;
  const netYr = demandYr - capYr;
  const endQueue = Math.max(0, d.init_queue + netYr * yrs);
  const leadTimeYrs = endQueue / Math.max(1, capYr);
  const startLeadYrs = d.init_queue / Math.max(1, capYr);
  return { demandYr, capYr, netYr, endQueue, leadTimeYrs, startLeadYrs };
}
