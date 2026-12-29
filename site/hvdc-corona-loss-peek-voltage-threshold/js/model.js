export function compute({ lineKv, condRadiusMm, weatherFactor }) {
  const Vll = Math.max(66, Number(lineKv));
  const rCm = Math.max(0.5, Number(condRadiusMm) / 10);
  const m = Math.max(0.55, Math.min(1.0, Number(weatherFactor)));
  const Dcm = 1000; // 10 m phase spacing
  const freq = 50;
  const vPhKv = Vll / Math.sqrt(3);
  const vdPhKv = 21.1 * m * rCm * Math.log(Dcm / rCm);
  const vdLineKv = vdPhKv * Math.sqrt(3);
  const excess = Math.max(0, vPhKv - vdPhKv);
  // Peek's 3-phase corona loss formula (kW / km)
  const lossKwKm = 3 * 244 * (freq + 25) * Math.sqrt(rCm / Dcm) * excess * excess * 1e-5;
  const loss100KmMw = (lossKwKm * 100) / 1000;
  return { vdLineKv, vPhKv, lossKwKm, loss100KmMw };
}
