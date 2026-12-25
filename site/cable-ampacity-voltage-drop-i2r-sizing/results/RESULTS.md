# Results — Why Grid Lines Use 400,000 Volts: The I²R Copper Tax

Sending constant power P = V·I means current drops as 1/V, so Joule heating I²R plunges as 1/V²! Stepping a feeder from 120 V → 240 V slashes waste 4×; stepping 11 kV → 400 kV cuts losses by 1,322×!

- Study ID: Tier 3 #925 (cable-ampacity-voltage-drop-i2r-sizing)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Ignores AC skin effect, reactance, and temperature-driven resistivity rise at 75–90 °C.
- Assumes unity power factor and single-phase 2-conductor loop.
