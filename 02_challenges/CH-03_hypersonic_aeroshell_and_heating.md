# CH-03: Hypersonic Aeroshell and Heating

## Problem Statement
Exiting at `12,000 to 14,000 ft` (`36.3% to 41.1%` atmospheric mass below muzzle per NASA Glenn, `P-02`) at `~8 km/s` (`~Mach 24.5 to 24.7` at `260 K`, `P-10`) flips the usual rocket problem upside down. A rocket reaches Mach 25 in near-vacuum; a mass driver hits peak speed inside dense lower air. Roughly `40 s` of intense aerodynamic drag (`I-01`, unverified) generates extreme stagnation heat flux, dynamic pressure, and plasma blackout, and any reusable electromagnetic sabot must separate cleanly without colliding with the payload.

## Current State
Clock 1/2 aerothermodynamic tools (`OpenFOAM`, `SU2`) and ablation precedents exist from ICBM, capsule reentry, and hypersonic test programs, including academic labs such as CU Boulder Smead Aerospace / NSI Hypersonics IRT. No commercial orbital mass-driver aeroshell has flown at `~8 km/s` ascending from mountain altitude.

## Target Goal
Clock 3a slender high-ballistic-coefficient aeroshell and sacrificial or reusable sabot design that minimizes drag loss during the initial `~40 s` atmospheric climb, keeps structural and payload temperatures inside `CH-01` margins, and jettisons cleanly above the dense lower atmosphere before the apogee kick burn (`CH-05`).

## How to Contribute
- Build reproducible axisymmetric hypersonic drag and stagnation-heating benchmark cases using `SU2` or `OpenFOAM` in cloud CI (`CH-10`).
- Compare carbon-carbon, carbon-phenolic, and refractory ceramic nose-tip mass fractions for `1,000 kg` total launch mass.
- Analyze sabot petal separation kinematics under high dynamic pressure at `12,000 to 14,000 ft` exit density.
