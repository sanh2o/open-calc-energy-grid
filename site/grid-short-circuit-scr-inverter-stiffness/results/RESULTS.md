# Results — Grid Short-Circuit Ratio (SCR): Why Weak Rural Solar Lines Trip Off Randomly

Short-Circuit Ratio SCR = S_fault / P_inv measures electrical stiffness: a strong urban bus (SCR = 8.0) holds voltage rock-steady, while a weak remote line (SCR = 1.8) swings voltage sharply and trips PLL synchronization!

- Study ID: Tier 3 #1523 (grid-short-circuit-scr-inverter-stiffness)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Ignores neighboring inverter interactions (weighted SCR / ESCR).
- Actual stability threshold depends on X/R impedance ratio and specific PLL tuning.
