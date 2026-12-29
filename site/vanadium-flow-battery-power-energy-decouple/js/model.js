export function compute({ durationHr, vrfbEnergyUsd, liEnergyUsd }) {
  const d = Math.max(0.5, Number(durationHr));
  const eVrfb = Math.max(40, Number(vrfbEnergyUsd));
  const eLi = Math.max(60, Number(liEnergyUsd));
  const pLi = 260;   // $/kW PCS + BOS
  const pVrfb = 900; // $/kW membrane stacks + pumps + PCS
  const liCapexKwh = pLi / d + eLi;
  const vrfbCapexKwh = pVrfb / d + eVrfb;
  const vrfbSavingsPct = (liCapexKwh - vrfbCapexKwh) / liCapexKwh;
  const crossoverHr = eVrfb < eLi ? (pVrfb - pLi) / (eLi - eVrfb) : 999;
  return { liCapexKwh, vrfbCapexKwh, vrfbSavingsPct, crossoverHr };
}
