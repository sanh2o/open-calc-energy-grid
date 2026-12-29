export function compute({ surfC, skyC, emissivity }) {
  const sigma = 5.670374419e-8;
  const Ts = Number(surfC) + 273.15;
  const Tsky = Math.min(Ts, Number(skyC) + 273.15);
  const eps = Math.max(0.05, Math.min(1.0, Number(emissivity)));
  const radOut = eps * sigma * Math.pow(Ts, 4);
  const radIn = eps * sigma * Math.pow(Tsky, 4);
  const netCoolWm2 = radOut - radIn;
  const roof100Kw = (netCoolWm2 * 100) / 1000;
  return { radOut, radIn, netCoolWm2, roof100Kw };
}
