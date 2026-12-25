export function transformerEff(loadFrac, kva, p0Kw, pscKw, pf = 0.9) {
  const outKw = loadFrac * kva * pf;
  const lossKw = p0Kw + loadFrac * loadFrac * pscKw;
  return outKw <= 0 ? 0 : outKw / (outKw + lossKw);
}
export function optimalLoadFrac(p0Kw, pscKw) {
  return Math.sqrt(p0Kw / Math.max(1e-6, pscKw));
}
