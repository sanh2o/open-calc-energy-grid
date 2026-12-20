export function slnpPhysics({ lightsM = 13.1, deltaW = 130, hrsNight = 11, uptime = 0.90 } = {}) {
  const peakMw = lightsM * deltaW * uptime; // M * W = MW
  const annualTwh = (peakMw * hrsNight * 365) / 1e6;
  return { peakMw, annualTwh };
}
export function impliedDeltaW({ lightsM = 13.1, claimedTwh = 8.8, hrsNight = 11, uptime = 0.90 } = {}) {
  return (claimedTwh * 1e6) / Math.max(1e-6, lightsM * hrsNight * 365 * uptime);
}
