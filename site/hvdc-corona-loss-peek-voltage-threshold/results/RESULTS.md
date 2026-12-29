# Results — High-Voltage Power Line Corona Loss: Why Rain Makes 400 kV Lines Hiss & Bleed MW

By Peek's Law, air ionizes into glowing violet corona once conductor voltage exceeds V_d = 21.1·m·r·ln(D/r): in heavy rain (m = 0.68), a single 15 mm radius wire at 400 kV bleeds 176 kW/km (17.6 MW per 100 km), while bundling to 30 mm effective radius eliminates it to zero!

- Study ID: Tier 3 #1227 (hvdc-corona-loss-peek-voltage-threshold)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Peek's formula is calibrated for fair-to-moderate excess voltage; severe rain/hoarfrost can create localized plume losses even slightly below nominal V_d.
- Sea-level air density (δ = 1.0) assumed; high altitudes lower V_d linearly with δ.
