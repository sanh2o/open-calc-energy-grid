# Results — Power Factor: Why 0.70 PF Doubles Grid Heat Loss

Apparent current scales as I = P / (V·PF), so resistive copper loss I²R skyrockets as 1 / PF²! Dropping from PF = 1.0 → 0.70 boosts line current +43% and sends wire heat loss soaring +104%!

- Study ID: Tier 3 #828 (power-factor-reactive-var-copper-loss-tax)
- Bundled hub: sanh2o/open-calc-energy-grid
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes pure sinusoidal waveforms; non-linear VFD/LED harmonics add distortion power factor not fixed by plain capacitors.
- Over-correcting past unity (leading PF) can cause dangerous voltage rise on lightly loaded feeders.
