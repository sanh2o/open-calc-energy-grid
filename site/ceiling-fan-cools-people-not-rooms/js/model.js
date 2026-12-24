export function kwhUsed(watts, hours, duty = 1.0) {
  return (Math.max(0, watts) * Math.max(0, hours) * Math.max(0, duty)) / 1000;
}
export function ratioToAc(fanWatts, hours = 8, acAvgW = 720) {
  return kwhUsed(acAvgW, hours, 1) / Math.max(0.01, kwhUsed(fanWatts, hours, 1));
}
