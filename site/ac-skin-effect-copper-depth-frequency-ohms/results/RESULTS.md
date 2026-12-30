# Results — AC Skin Effect: Why 50 Hz Wastes Thick Copper Cores & 1 MHz Uses Just 66 Microns

In pure copper (ρ = 1.68×10⁻⁸ Ω·m), AC skin depth drops from 9.22 mm at 50 Hz mains power to 0.65 mm at 10 kHz and just 65.2 μm at 1 MHz — forcing power-electronics engineers to weave thousands of hair-thin insulated strands (Litz wire) instead of solid bars!

- Study ID: Tier 3 #1421 (ac-skin-effect-copper-depth-frequency-ohms)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Annular approximation omits Bessel-function phase profile and proximity effect in tightly wound transformer coils.
- Assumes non-magnetic copper (μ_r = 1); steel wires have dramatically thinner skin depth.
