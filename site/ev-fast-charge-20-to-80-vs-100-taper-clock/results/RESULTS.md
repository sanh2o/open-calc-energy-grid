# Results — EV Fast-Charging Taper: Why 80% → 100% Takes Forever

Above ~60–75% state-of-charge, constant-current (CC) switches to constant-voltage (CV) tapering to prevent lithium plating! Adding 10→80% (70 kWh) takes ~26 min on a 200 kW charger, while 80→100% (just 20 kWh!) takes ~24 min!

- Study ID: Tier 3 #825 (ev-fast-charge-20-to-80-vs-100-taper-clock)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Real charge curves vary by battery chemistry (LFP vs NMC), pre-conditioning temperature, and station cable current limits.
- Ignores station arrival detour and session handshake time (~1–2 min).
