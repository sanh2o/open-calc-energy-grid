export function compute({ flux1e13, daysShutdown, burnupShare }) {
  const phi = Math.max(0.5, Number(flux1e13)) * 1e13; // n/cm2/s
  const tSec = Math.max(0, Number(daysShutdown)) * 86400;
  const scale = Math.max(0.2, Number(burnupShare));
  const lamPm = Math.log(2) / (53.1 * 3600); // s^-1
  const gammaPm = 0.0108; // U-235 cumulative yield
  const nu = 2.43; // neutrons/fission
  const sigmaSm = 4.08e-20; // cm2 (40,800 barns)
  // Equilibrium worth during full power: -gammaPm / nu (independent of flux!)
  const eqWorthPcm = (gammaPm / nu) * 1e5 * scale; // ~444 pcm
  // Extra Pm-149 inventory converting permanently to Sm-149 during shutdown
  const sigmaF_over_sigmaSm = 1; // normalized ratio via reaction rate
  const extraFrac = (phi * sigmaSm / lamPm) * (1 - Math.exp(-lamPm * tSec));
  const postShutPcm = eqWorthPcm * (1 + extraFrac);
  const addedPcm = postShutPcm - eqWorthPcm;
  return { eqWorthPcm, addedPcm, postShutPcm, postShutPct: postShutPcm / 1000 };
}
