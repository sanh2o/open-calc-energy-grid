# Results — AC Induction Motor Slip: Why Rotor Efficiency Can Never Exceed (1 − s)

An induction motor's rotor can only generate torque by lagging behind synchronous speed (slip s = (N_s − N_r)/N_s). Exact air-gap power conservation dictates P_copper = s · P_gap and η_rotor = (1 − s): a heavy 10% slip wastes 10% straight into rotor heat!

- Study ID: Tier 3 #1126 (induction-motor-slip-torque-efficiency-drop)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Covers rotor slip losses; total motor efficiency also subtracts stator I²R, core hysteresis, and windage.
- Slip near stall exceeds breakdown torque and triggers protection trips.
