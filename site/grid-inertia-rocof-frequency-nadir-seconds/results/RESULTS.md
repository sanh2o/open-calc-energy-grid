# Results — Grid Inertia & RoCoF: Why Losing Spinning Turbines Speeds Blackouts

Swing equation RoCoF = ΔP · f₀ / (2 · H · S). A 50 Hz heavy synchronous grid (H = 5 s, 40 GW) drifts gently at −0.31 Hz/s — strip half the inertia as renewables scale (H = 2.5 s) and it plunges −0.63 Hz/s, tripping relays in 0.8 seconds!

- Study ID: Tier 3 #1021 (grid-inertia-rocof-frequency-nadir-seconds)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Primary frequency response (governors, load damping) halts the drop before a pure linear nadir.
- Synthetic inertia from grid-forming inverters behaves differently than rotating steel.
