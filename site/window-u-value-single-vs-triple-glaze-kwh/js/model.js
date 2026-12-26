export function heatLossWatts(u, areaSqm, deltaK) {
  return u * Math.max(0, areaSqm) * Math.max(0, deltaK);
}
export function seasonalLossKwh(u, areaSqm, hdd) {
  // HDD in K·days -> multiply by 24 hours / 1000 W->kW
  return (u * Math.max(0, areaSqm) * Math.max(0, hdd) * 24) / 1000;
}
