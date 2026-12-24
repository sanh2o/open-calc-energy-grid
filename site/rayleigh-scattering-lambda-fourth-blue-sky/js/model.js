export function rayleighRel(nm) {
  return Math.pow(550 / Math.max(300, nm), 4);
}
export function directTrans(nm, airmass = 1, tau550 = 0.10) {
  return Math.exp(-tau550 * rayleighRel(nm) * Math.max(0.5, airmass));
}
