export function compute({ currentA = 50, rIntMohm = 2.0, dEdTMvK = -0.35 } = {}) {
  const I = Number.isFinite(Number(currentA)) ? Number(currentA) : 50; // +discharge, -charge
  const R = Math.max(0.2, Number.isFinite(Number(rIntMohm)) ? Number(rIntMohm) : 2.0) / 1000;
  const dEdT = (Number.isFinite(Number(dEdTMvK)) ? Number(dEdTMvK) : -0.35) / 1000; // V/K
  const T = 298.15;
  const qJouleW = I * I * R;
  const qRevW = -I * T * dEdT; // positive = exothermic heating during discharge if dE/dT < 0
  const qTotalW = qJouleW + qRevW;
  return { qJouleW, qRevW, qTotalW, netCooling: qTotalW < 0 ? 1 : 0 };
}
