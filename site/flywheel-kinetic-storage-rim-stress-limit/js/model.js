export function flywheelWhKg(sigmaMpa, rhoKgM3, shapeK = 0.5) {
  const jPerKg = shapeK * ((sigmaMpa * 1e6) / rhoKgM3);
  return jPerKg / 3600;
}
export function maxTipSpeedMs(sigmaMpa, rhoKgM3) {
  return Math.sqrt((sigmaMpa * 1e6) / rhoKgM3);
}
