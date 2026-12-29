export function compute({ heatLoadMw, coc, evapFracPct }) {
  const mw = Math.max(1, Number(heatLoadMw));
  const C = Math.max(1.5, Number(coc));
  const f = Math.max(0.5, Math.min(1.0, Number(evapFracPct) / 100));
  const hfg = 2.43; // MJ/kg latent heat of vaporization near 30 C
  const evapLps = (mw * f) / hfg; // kg/s == L/s
  const evapM3Day = evapLps * 86.4;
  const blowdownM3Day = evapM3Day / (C - 1);
  const makeupM3Day = evapM3Day + blowdownM3Day;
  const makeupLPerKwh = (makeupM3Day * 1000) / (mw * 24000);
  return { evapM3Day, blowdownM3Day, makeupM3Day, makeupLPerKwh };
}
