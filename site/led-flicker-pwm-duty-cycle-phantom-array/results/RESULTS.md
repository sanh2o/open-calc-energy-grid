# Results — LED PWM Flicker: Why Car Taillights Paint Dotted Arcs

Cheap LED dimmers chop power on/off via PWM (100–400 Hz). During a fast 300°/s eye saccade, a 120 Hz taillight snaps 2.5° apart per flash — painting crisp floating dots! Push past 2,000 Hz (Δθ = 0.15°) and the phantom vanishes!

- Study ID: Tier 3 #729 (led-flicker-pwm-duty-cycle-phantom-array)
- Rows written to results/results.csv: 8

## What This Calculation Cannot Say
- Constant angular saccade speed approximation; real human eyes accelerate/decelerate in bell-shaped velocity profiles.
