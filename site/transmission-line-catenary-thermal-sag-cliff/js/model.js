export function compute({ currentAmps, windMs, ambientC }) {
  const I = Math.max(100, Math.min(2000, Number(currentAmps)));
  const v = Math.max(0.2, Math.min(10, Number(windMs)));
  const Ta = Number(ambientC);
  // ACSR Drake 795 kcmil: D=0.0281m, R25=7.28e-5 ohm/m, alphaR=0.00403/C, qs=22 W/m, eps=0.5
  const D = 0.0281, R25 = 7.28e-5, alphaR = 0.00403, qs = 22, eps = 0.5, sigma = 5.670374e-8;
  // Forced + natural convection coefficient h_c (W/m2-K) calibrated to IEEE 738
  const hc = Math.max(8.5, 22.5 * Math.pow(v, 0.52));
  const areaPerM = Math.PI * D;
  const netHeat = (Tc) => {
    const R = R25 * (1 + alphaR * (Tc - 25));
    const qJoule = I * I * R;
    const qConv = hc * areaPerM * (Tc - Ta);
    const qRad = eps * sigma * areaPerM * (Math.pow(Tc + 273.15, 4) - Math.pow(Ta + 273.15, 4));
    return qJoule + qs - qConv - qRad;
  };
  let lo = Ta, hi = Ta + 260;
  for (let k = 0; k < 40; k++) {
    const mid = 0.5 * (lo + hi);
    if (netHeat(mid) > 0) lo = mid; else hi = mid;
  }
  const condTempC = 0.5 * (lo + hi);
  // 300m span, base sag 6.0m at 25C, thermal expansion 1.9e-5 /C
  const L = 300, S0 = 6.0, alphaL = 1.9e-5;
  const Lwire0 = L + (8 * S0 * S0) / (3 * L);
  const Lwire = Lwire0 + L * alphaL * (condTempC - 25);
  const sagM = Math.sqrt(Math.max(0.25, (Lwire - L) * 3 * L / 8));
  const extraSagM = sagM - S0;
  // Safe 90C ampacity under current wind & ambient
  const R90 = R25 * (1 + alphaR * (90 - 25));
  const qCool90 = hc * areaPerM * Math.max(1, 90 - Ta) + eps * sigma * areaPerM * (Math.pow(363.15, 4) - Math.pow(Ta + 273.15, 4));
  const ampacity90A = Math.sqrt(Math.max(0, (qCool90 - qs) / R90));
  return { condTempC, sagM, extraSagM, ampacity90A };
}
