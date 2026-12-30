# CH-04: Pulsed Power and Maglev Coils

## Problem Statement
Accelerating a `1,000 kg` launch package (payload + aeroshell + sabot) to `8 km/s` yields `32 GJ` of kinetic energy (`0.5 * m * v^2`). Over a `4.08 s` shot (`~200 g`, `16.3 km` track), that demands `~7.8 GW` average and `~15.7 GW` peak mechanical power before electrical, inductive, and resistive losses (`P-07`, `P-08` unverified). Utility grids cannot supply multi-gigawatt pulses directly without severe voltage droop, and sliding-contact railguns erode rapidly at high energy.

## Current State
Clock 1/2 industrial precedents exist at megajoule scale. General Atomics EMALS and `3 to 10 MJ` Blitzer railguns validate pulsed capacitor conditioning and rapid thermal cycling. Sandia coilgun research demonstrates non-contact electromagnetic induction that eliminates rail-arc erosion. CERN HL-LHC operates `11 to 12 T` Nb3Sn quadrupole magnets and is advancing high-temperature superconductor (HTS) engineering, informing quench protection and guideway reliability. Scaling from megajoules to `32+ GJ` (energy stored in banks, flywheels, or SMES) remains a major capital and engineering gap.

## Target Goal
Clock 2 modular pulsed-power cell specification (capacitors, flywheel-alternators, or superconducting magnetic energy storage) and non-contact linear synchronous motor / induction coilgun topology achieving high electrical-to-kinetic efficiency with sub-millisecond timing synchronization along a `16.3 km` tunnel.

## How to Contribute
- Extend `03_hardware/astrodynamics/orbital_and_maglev_sim.py` to include coil switching losses, capacitor bank energy density, and thermal recovery time between shots.
- Evaluate utility recharge power needed for `1` shot/hour versus `1` shot/day (`32 GJ / 3600 s ~ 8.9 MW` before losses).
- Document quench-protection and cryogenics trade-offs comparing copper pulsed coils, Nb3Sn, and HTS tape.
