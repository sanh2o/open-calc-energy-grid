export function compute({ kv = 400, zOhm = 320 } = {}) {
  const V = Math.max(33, Number.isFinite(Number(kv)) ? Number(kv) : 400);
  const Z = Math.max(150, Number.isFinite(Number(zOhm)) ? Number(zOhm) : 320);
  const silMw = (V * V) / Z; // (kV)^2 / ohm === MW exact!
  const amps = (silMw * 1000) / (Math.sqrt(3) * V);
  return { silMw, amps, mwPer100kv: silMw / (V / 100) };
}
