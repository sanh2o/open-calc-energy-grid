export function rotorScale(d, diamM, { exp = d.naive_exp } = {}) {
  const ratio = diamM / d.ref_diam_m;
  const powerMw = d.ref_mw * (ratio ** 2);
  const naiveMassT = d.ref_blade_t * (ratio ** d.naive_exp);
  const effMassT = d.ref_blade_t * (ratio ** exp);
  const naiveTPerMw = (3 * naiveMassT) / powerMw;
  const effTPerMw = (3 * effMassT) / powerMw;
  return { diamM, powerMw, naiveMassT, effMassT, naiveTPerMw, effTPerMw };
}
