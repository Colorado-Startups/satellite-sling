# Astrodynamics and Maglev Simulator

Stdlib-only physics verification script reproducing the exact baseline figures in [`00_project_system/MASTER_PLAN.md`](../../00_project_system/MASTER_PLAN.md). Designed to bridge later into `Astropy` and `tudatpy` (`poliastro` was archived read-only on `2023-10-14` and is excluded).

## Verified checks in `orbital_and_maglev_sim.py`

1. **Track kinematics:** `L = v^2 / (2 * a)` (`~16.3 km`, `~10.1 mi` at `~200 g` to `8 km/s`) and duration `t = v / a` (`4.08 s`).
2. **Mach check at `260 K`:** speed of sound `sqrt(gamma * R * T)` giving `~Mach 24.75` (`P-10` reports `~Mach 24.5 to 24.7` at `260 K`).
3. **Eastward Earth rotation bonus:** `465.1 * cos(lat) * sin(az)` giving `367.0 to 371.0 m/s` due east at `37.1°N to 37.9°N` and `~260.9 m/s` on a `135°` SE shot at `37.5°N`.
4. **Drag-free `4 km x 400 km` transfer ellipse:** using mean Earth radius `6,371 km` and `mu = 398,600.4418 km^3/s^2`, computes `v_p = 8,025.5 m/s` inertial and circularization burn `dv_circ = 116.4 m/s`.
5. **Kinetic energy and pulsed power:** `0.5 * m * v^2 = 32 GJ` for `1,000 kg` at `8 km/s`, `~7.8 GW` average and `~15.7 GW` peak over `4.08 s` before losses.
6. **Skyhook catch-speed delta-v reduction:** compares Tier 3 suborbital catches (`4.0` to `6.0 km/s`) against the `8.0 km/s` Tier 2 baseline.

## Usage

```bash
python3 03_hardware/astrodynamics/orbital_and_maglev_sim.py --self-test
python3 03_hardware/astrodynamics/orbital_and_maglev_sim.py --dry-run
```
