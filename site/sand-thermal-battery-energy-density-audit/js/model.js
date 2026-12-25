export function thermalKwhPerTon(cpKjKgK, dtK) {
  return (1000 * cpKjKgK * dtK) / 3600;
}
export function thermalKwhPerM3(cpKjKgK, dtK, rhoKgM3) {
  return (rhoKgM3 * cpKjKgK * dtK) / 3600;
}
