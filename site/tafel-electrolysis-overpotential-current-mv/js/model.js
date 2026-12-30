export function compute({ jMa = 1000, j0Ma = 0.01, slopeMv = 120 } = {}) {
  const j = Math.max(0.01, Number.isFinite(Number(jMa)) ? Number(jMa) : 1000);
  const j0 = Math.max(1e-6, Number.isFinite(Number(j0Ma)) ? Number(j0Ma) : 0.01);
  const b = Math.max(20, Number.isFinite(Number(slopeMv)) ? Number(slopeMv) : 120);
  const etaMv = Math.max(0, b * Math.log10(j / j0));
  const cellV = 1.23 + etaMv / 1000;
  const effLhvPct = (1.23 / cellV) * 100;
  return { etaMv, cellV, effLhvPct, decades: Math.log10(j / j0) };
}
