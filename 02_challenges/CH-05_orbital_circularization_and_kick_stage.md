# CH-05: Orbital Circularization and Kick Stage

## Problem Statement
By orbital mechanics, any ballistic object launched from a ground muzzle without additional delta-v travels along a closed ellipse that intersects its launch altitude (or hits the ground) within one orbit. Satellite Sling Tier 2 therefore cannot reach stable LEO using a tunnel alone. It must carry a ruggedized onboard apogee kick thruster (and attitude control) that survives `~200 g` launch acceleration (`CH-01`) and hypersonic ascent (`CH-03`).

## Current State
Drag-free baseline math (mean Earth radius `6,371 km`, `mu = 398,600.4418 km^3/s^2`) for a `4 km x 400 km` transfer ellipse requires inertial perigee speed `v_p = 8,025.5 m/s` and circularization burn `dv_circ = 116.4 m/s`. Earth's eastward rotation adds `367.0 to 371.0 m/s` due east at `37.1°N to 37.9°N` (`~260.9 m/s` on a `135°` SE shot). Roughly `40 s` of dense-air atmospheric drag (`I-01`, unverified) raises both the required muzzle speed and kick-stage delta-v margin substantially.

## Target Goal
Clock 3a kick-stage trade study minimizing dry mass fraction while surviving `~200 g` axial acceleration, achieving precise orbital insertion (`400 km` reference LEO), and guaranteeing safe controlled deorbit or graveyard disposal if the muzzle exits short of nominal velocity.

## How to Contribute
- Parameterize kick-stage propellant mass fraction against drag-loss scenarios (`200 m/s` to `1,500 m/s` total onboard delta-v) using the rocket equation inside `03_hardware/astrodynamics/`.
- Compare solid kick motors, hybrid thrusters, and green monopropellant systems for `200 g` structural tolerance.
- Cross-check stdlib calculations against `Astropy` or `tudatpy` (see open Issue `#6`).
