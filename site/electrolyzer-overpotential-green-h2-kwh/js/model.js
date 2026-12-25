// Faraday: 1 kg H2 = 992.1 mol e- = 26,801 Ah (2 electrons per H2, 2.0159 g/mol)
export const AH_PER_KG_H2 = 26801.4;
export const LHV_KWH_KG = 33.33;
export const HHV_KWH_KG = 39.40;
export function kwhPerKgH2(cellV, faradayEff = 0.98) {
  return ((cellV * AH_PER_KG_H2) / 1000) / Math.max(0.5, faradayEff);
}
export function h2LhvEfficiency(cellV, faradayEff = 0.98) {
  return LHV_KWH_KG / kwhPerKgH2(cellV, faradayEff);
}
export function elecCostPerKg(cellV, dollarPerKwh, faradayEff = 0.98) {
  return kwhPerKgH2(cellV, faradayEff) * dollarPerKwh;
}
