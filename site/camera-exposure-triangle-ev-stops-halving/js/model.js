export function ev100(fStop, shutterS, iso = 100) {
  const v = Math.log2((fStop * fStop) / Math.max(1e-6, shutterS)) - Math.log2(Math.max(25, iso) / 100);
  return Math.abs(v) < 1e-12 ? 0 : v;
}
export function equivShutterS(targetEv100, fStop, iso = 100) {
  return (fStop * fStop) / Math.pow(2, targetEv100 + Math.log2(Math.max(25, iso) / 100));
}
