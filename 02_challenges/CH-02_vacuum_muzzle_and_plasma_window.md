# CH-02: Vacuum Muzzle and Plasma Window

## Problem Statement
An electromagnetic orbital launcher must accelerate a payload inside a near-vacuum tube (`<10 Pa` goal) so hypersonic shock heating and drag do not crush or melt the sled before exit. At the muzzle, however, the tube meets ambient air at `12,000 to 14,000 ft` (`P-02`). An open end would flood the `~10 mi` (`16.3 km`, `P-03`) bore with a supersonic inrush shock wave; a thick solid door risks colliding with a `~8 km/s` projectile.

## Current State
Clock 2/3a research frontier (`2026`). Mechanical rupture diaphragms work for single-shot light-gas guns (for example Green Launch at `~2.97 km/s` / Mach 9) but generate debris and require replacement per shot. Ady Hershcovitch demonstrated magnetically confined plasma windows at Brookhaven National Laboratory (`1995`) to separate vacuum from atmosphere for small particle and laser apertures, but scaling aperture diameter to meter-class spacecraft barrels at multi-megawatt arc power remains unproven.

## Target Goal
Clock 2 subscale coupon spec and Clock 3a architecture combining fast staged mechanical shutters, differential pumping plenums, and a magnetically confined plasma window scaled for repeatable, debris-free muzzle cycling without delaying or destabilizing a `~Mach 24.5 to 24.7` exiting aeroshell.

## How to Contribute
- Summarize published plasma-window power-per-area scaling laws (`W/cm^2`) against candidate bore diameters.
- Compare single-use burst membranes, rotary/guillotine fast valves, and hybrid plasma-plus-shutter stacks for Tier 1 testing.
- Share `OpenFOAM` or `SU2` transient muzzle-inrush boundary conditions referencing `CH-10`.
