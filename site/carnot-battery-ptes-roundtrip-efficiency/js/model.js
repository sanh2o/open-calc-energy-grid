export function compute({ hotTempC, turboEffPct, thermalRetPct }) {
  const T0 = 293.15;
  const Th = Math.max(350, Number(hotTempC) + 273.15);
  const eta = Math.max(0.65, Math.min(1.0, Number(turboEffPct) / 100));
  const ret = Math.max(0.70, Math.min(1.0, Number(thermalRetPct) / 100));
  const beta = Th / T0; // ideal isentropic temperature ratio T2s/T0
  const qCh = (beta - 1) / eta;
  const wCh = qCh - eta * (1 - 1 / beta);
  const copHp = qCh / wCh;
  const ThReal = 1 + ret * qCh;
  const TcReal = 1 - eta * (1 - 1 / beta);
  const wTurb = eta * ThReal * (1 - 1 / beta);
  const wComp = (TcReal / eta) * (beta - 1);
  const wDis = Math.max(0, wTurb - wComp);
  const rte = Math.max(0, wDis / wCh);
  const heatEngEff = wDis / Math.max(1e-9, ret * qCh);
  return { copHp, heatEngEff, rte, coldStoreC: TcReal * T0 - 273.15 };
}
