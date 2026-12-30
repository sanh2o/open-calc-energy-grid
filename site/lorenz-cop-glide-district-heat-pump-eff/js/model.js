export function compute({ tSrcC = 0, tOutStartC = 30, tOutEndC = 70 } = {}) {
  const ts = Number(tSrcC) + 273.15;
  const t1 = Math.max(ts + 5, Number(tOutStartC) + 273.15);
  const t2 = Math.max(t1 + 0.1, Number(tOutEndC) + 273.15);
  const tLmn = (t2 - t1) / Math.log(t2 / t1);
  const copCarnot = t2 / (t2 - ts);
  const copLorenz = tLmn / (tLmn - ts);
  const gainPct = ((copLorenz - copCarnot) / copCarnot) * 100;
  return { tLmnC: tLmn - 273.15, copCarnot, copLorenz, gainPct };
}
