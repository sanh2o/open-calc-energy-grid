# Results — Solar Inverter DC/AC Oversizing: Why Clipping 2% at Noon Wins +29% Annual Energy

Oversizing panels to 1.35× inverter capacity clips only 1.1% of raw DC energy at clear summer noons while boosting annual AC output per inverter MW by +33.5% — turning a sharp noon spike into a wider, grid-friendly afternoon plateau!

- Study ID: Tier 3 #1325 (solar-inverter-dc-ac-clipping-ratio-opt)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Uses a symmetric 12-hour daylight profile rather than location-specific TMY3 hourly weather files.
- Excludes single-axis tracking (which widens morning/evening shoulders and lowers optimal ILR slightly) and inverter thermal derating.
