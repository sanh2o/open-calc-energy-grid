export function compute({ tipSpeedMs, rotorDiaM, setbackM }) {
  const v = Math.max(30, Number(tipSpeedMs));
  const D = Math.max(20, Number(rotorDiaM));
  const r = Math.max(50, Number(setbackM));
  // Reference IEC 61400-11 utility turbine: 105 dBA at v_ref = 75 m/s, D_ref = 100 m
  const lwDba = 105.0 + 50 * Math.log10(v / 75) + 10 * Math.log10(D / 100);
  // Hemispherical geometric spreading + 0.005 dB/m atmospheric absorption (ISO 9613-2)
  const lpDba = lwDba - 10 * Math.log10(2 * Math.PI * r * r) - 0.005 * r;
  const relPower = Math.pow(v / 75, 5);
  const rpm = (v * 60) / (Math.PI * D);
  return { lwDba, lpDba, relPower, rpm };
}
