export function dcPayback(d, trPerM, { dcCop = d.district_cop } = {}) {
  const kwTh = 3.517;
  const splitKwhTrYr = (kwTh / d.split_cop) * d.hrs_yr;
  const dcKwhTrYr = (kwTh / dcCop) * (1 + d.pump_penalty) * d.hrs_yr;
  const savedKwhTrYr = splitKwhTrYr - dcKwhTrYr;
  const savedUsdTrYr = savedKwhTrYr * d.elec_usd_kwh;
  const pipeCapexPerTr = d.pipe_capex_per_m / Math.max(0.1, trPerM);
  const totalCapexPerTr = pipeCapexPerTr + d.plant_extra_capex_tr;
  const paybackYrs = totalCapexPerTr / Math.max(1, savedUsdTrYr);
  const elecCutPct = (savedKwhTrYr / splitKwhTrYr) * 100;
  return { trPerM, splitKwhTrYr, dcKwhTrYr, savedUsdTrYr, totalCapexPerTr, paybackYrs, elecCutPct };
}
