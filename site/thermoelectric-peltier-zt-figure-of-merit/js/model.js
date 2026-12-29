export function compute({ thC, tcC, zt }) {
  const Th = Number(thC) + 273.15;
  const Tc = Math.min(Th - 1, Number(tcC) + 273.15);
  const ZT = Math.max(0.05, Number(zt));
  const carnot = (Th - Tc) / Th;
  const M = Math.sqrt(1 + ZT);
  const teEff = carnot * ((M - 1) / (M + Tc / Th));
  const fracCarnot = teEff / carnot;
  return { carnot, teEff, fracCarnot, wastePct: 1 - teEff };
}
