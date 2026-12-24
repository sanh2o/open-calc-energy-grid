export const MT_JOULES = 4.184e15;
export function mtPerHour(powerW = 6e14) { return (Math.max(0, powerW) * 3600) / MT_JOULES; }
export function mtPerDay(powerW = 6e14) { return mtPerHour(powerW) * 24; }
export function worldElectricMult(powerW = 6e14) { return powerW / 3e12; }
