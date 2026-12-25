# Results — Battery Round-Trip Efficiency: Why Fast Charging Heats Up

Internal resistance R causes IR voltage sag on discharge and IR voltage rise on charge! At R·I_1C = 0.08×V_oc, slow 0.2C achieves 96.8% round-trip efficiency — fast 2C plunges to 72.4% while dumping 100× more heat watts!

- Study ID: Tier 3 #928 (battery-c-rate-roundtrip-efficiency-drop)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Excludes AC/DC inverter losses (~3–5% each way) and auxiliary HVAC cooling power.
- Real Li-ion resistance depends nonlinearly on state-of-charge and temperature.
