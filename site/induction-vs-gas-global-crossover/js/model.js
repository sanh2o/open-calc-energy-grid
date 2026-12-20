export function cookRatio(m, { indEff = 0.82, gasEff = 0.40 } = {}) {
  const crossover = indEff / gasEff;
  const priceRatio = m.elec / m.gas;
  const indUsefulCost = m.elec / indEff;
  const gasUsefulCost = m.gas / gasEff;
  const indWins = indUsefulCost <= gasUsefulCost;
  return { ...m, crossover, priceRatio, indUsefulCost, gasUsefulCost, indWins };
}
