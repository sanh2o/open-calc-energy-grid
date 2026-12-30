export function compute({ logJ0, currentAcm2, tempC }) {
  const j0 = Math.pow(10, Number(logJ0));
  const j = Math.max(0.01, Number(currentAcm2));
  const T = Number(tempC) + 273.15;
  const R = 8.31446, F = 96485.3, alpha = 0.5;
  // Exact symmetric Butler-Volmer inverse: j = 2*j0*sinh(alpha*F*eta/(RT))
  const etaV = (R * T) / (alpha * F) * Math.asinh(j / (2 * j0));
  const vLossPct = etaV / 1.48; // relative to thermoneutral H2 voltage 1.48 V
  return { etaV, etaMv: etaV * 1000, vLossPct, cellVoltEst: 1.23 + etaV };
}
