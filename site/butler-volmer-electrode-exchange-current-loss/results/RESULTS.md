# Results — Butler–Volmer Kinetics: Why Poor Catalysts Lose 0.3 V Before Any Current Flows

Because activation overpotential scales logarithmically as η = (RT / αF)·ln(j / j₀), a sluggish catalyst (j₀ = 10⁻⁶ A/cm²) wastes 0.79 V at 1 A/cm², 60 °C (~54% of the 1.48 V thermoneutral voltage!), whereas platinum (j₀ = 10⁻³ A/cm²) trims that barrier to 0.40 V (27%)!

- Study ID: Tier 3 #1425 (butler-volmer-electrode-exchange-current-loss)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Holds j₀ constant across temperature sweeps; real catalysts have Arrhenius-increasing j₀(T) that outweighs the linear T prefactor.
- Excludes ohmic membrane resistance and mass-transport bubble blockage at high current densities.
