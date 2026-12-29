export function compute({ cellVoltageV, cellCapMahG, ctpPct }) {
  const V = Math.max(2.0, Math.min(4.5, Number(cellVoltageV)));
  const C = Math.max(25, Math.min(130, Number(cellCapMahG)));
  const ctp = Math.max(0.50, Math.min(0.88, Number(ctpPct) / 100));
  const cellWhKg = V * C;
  const packWhKg = cellWhKg * ctp;
  const ev80KwhMassKg = 80000 / packWhKg;
  const nmcRefMassKg = 80000 / (3.70 * 74 * 0.75);
  const massVsNmcRatio = ev80KwhMassKg / nmcRefMassKg;
  const extraKgVsNmc = ev80KwhMassKg - nmcRefMassKg;
  return { cellWhKg, packWhKg, ev80KwhMassKg, massVsNmcRatio, extraKgVsNmc };
}
