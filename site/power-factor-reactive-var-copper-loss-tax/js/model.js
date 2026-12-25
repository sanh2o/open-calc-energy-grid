export function powerTriangle(kw, pf) {
  const safePf = Math.min(1, Math.max(0.1, pf));
  const kva = kw / safePf;
  const kvar = Math.sqrt(Math.max(0, kva * kva - kw * kw));
  const lossMult = 1 / (safePf * safePf);
  const currentMult = 1 / safePf;
  return { kw, pf: safePf, kva, kvar, lossMult, currentMult };
}
export function capKvarNeeded(kw, pfOld, pfTarget = 0.95) {
  const q1 = kw * Math.tan(Math.acos(Math.min(1, Math.max(0.1, pfOld))));
  const q2 = kw * Math.tan(Math.acos(Math.min(1, Math.max(0.1, pfTarget))));
  return Math.max(0, q1 - q2);
}
