export function hyperfocalM(fMm, fStop, cocMm = 0.03) {
  const hmm = (fMm * fMm) / (Math.max(0.7, fStop) * Math.max(0.001, cocMm)) + fMm;
  return hmm / 1000;
}
export function dofBoundsM(distM, fMm, fStop, cocMm = 0.03) {
  const H = hyperfocalM(fMm, fStop, cocMm);
  const near = (H * distM) / (H + distM);
  const far = distM >= H ? -1 : (H * distM) / (H - distM);
  return { near, far, H };
}
