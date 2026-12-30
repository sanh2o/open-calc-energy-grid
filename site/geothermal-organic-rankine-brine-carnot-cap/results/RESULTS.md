# Results — Low-Heat Geothermal ORC: Why 120 °C Brine Converts Only 11% Into Electricity

Against 25 °C ambient air, 120 °C geothermal brine carries a hard Carnot ceiling of 24.2% — real Organic Rankine Cycle (ORC) plants capture ~55% of Carnot (13.3% gross), and parasitic brine-pump loads leave just 10.6% net electricity! Raising brine to 180 °C doubles net efficiency to 19.7%!

- Study ID: Tier 3 #1422 (geothermal-organic-rankine-brine-carnot-cap)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Uses constant 0.55 Carnot fraction; real brine cools along a glide curve (Lorenz cycle limit is lower than isothermal Carnot).
- Does not account for working-fluid choice (isobutane, R245fa, pentane).
