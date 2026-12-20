export function cookingCost({ lpgRs = 803, elecRsKwh = 6.5, lpgEta = 0.58, indEta = 0.86, mealMj = 3.6 } = {}) {
  const lpgUsefulMj = 654.6 * lpgEta;
  const indUsefulMjPerKwh = 3.6 * indEta;
  const lpgRsPerMj = lpgRs / lpgUsefulMj;
  const indRsPerMj = elecRsKwh / indUsefulMjPerKwh;
  const crossoverRsKwh = lpgRsPerMj * indUsefulMjPerKwh;
  return {
    lpgRsPerMj,
    indRsPerMj,
    lpgPerMeal: lpgRsPerMj * mealMj,
    indPerMeal: indRsPerMj * mealMj,
    crossoverRsKwh,
    inductionCheaper: elecRsKwh < crossoverRsKwh,
  };
}
