# Results — Battery Warehouse Heat Death: Why 45 °C Cuts Shelf Life by 7× vs. 15 °C

Under Arrhenius Q10 ≈ 2.0 electrochemical kinetics, raising warehouse temperature from 15 °C to 45 °C accelerates parasitic self-discharge 8.0×! A pack that holds above 50% charge for 46.2 months in cool storage (3%/mo @ 25 °C) crashes to dead deep-discharge risk in just 5.8 months at 45 °C!

- Study ID: Tier 3 #1423 (battery-arrhenius-self-discharge-shelf-life)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Actual self-discharge depends on state-of-charge (SOC) and chemistry (LFP < NMC < NiMH) as well as BMS quiescent drain.
- Does not separate reversible charge loss from irreversible SEI calendar aging.
