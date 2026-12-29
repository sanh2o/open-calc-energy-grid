export function compute({ tankM3, voyageDays, crackEffPct }) {
  const V = Math.max(5000, Number(tankM3));
  const days = Math.max(1, Math.min(60, Number(voyageDays)));
  const crack = Math.max(0.5, Math.min(1.0, Number(crackEffPct) / 100));
  // LH2: 70.85 kg/m3 * 33.33 kWh/kg = 2.3614 MWh/m3, boil-off 0.25%/day
  // NH3: 682 kg/m3 * 5.17 kWh/kg = 3.5259 MWh/m3, boil-off 0.025%/day
  const lh2Retain = Math.pow(1 - 0.0025, days);
  const nh3Retain = Math.pow(1 - 0.00025, days);
  const lh2Gwh = (V * 2.3614 * lh2Retain) / 1000;
  const nh3DirectGwh = (V * 3.5259 * nh3Retain) / 1000;
  const nh3DeliveredGwh = nh3DirectGwh * crack;
  const nh3ToLh2Ratio = nh3DeliveredGwh / lh2Gwh;
  return { lh2Gwh, nh3DeliveredGwh, nh3ToLh2Ratio, lh2BoilLossPct: 1 - lh2Retain };
}
