export function submergedFrac(rhoFluid, rhoIce = 917) {
  return Math.min(1, Math.max(0, rhoIce / Math.max(rhoIce, rhoFluid)));
}
export function meltExcessPct(rhoFluid, rhoFresh = 1000) {
  return (Math.max(1, rhoFluid) / rhoFresh - 1) * 100;
}
