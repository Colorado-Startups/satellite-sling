# CH-10: Open Sim and Subscale Testbed

## Problem Statement
Ambitious kinetic launch proposals often collapse under spreadsheet optimism because CAD geometry, electromagnetic coil losses, hypersonic drag, and orbital circularization live in disconnected, closed tools. Without a unified open simulation bridge and a realistic subscale Tier 1 testbed spec, contributors cannot independently verify claims or reproduce results.

## Current State
Clock 1 open-source building blocks are operating today (`2026`): `build123d` (pinned `0.14.0` in cloud CI) and `FreeCAD` for parametric CAD; stdlib Python, `Astropy`, and `tudatpy` for astrodynamics (`poliastro` archived read-only `2023-10-14`); `OpenFOAM` and `SU2` for hypersonic CFD; headless `Blender` 4.x and vendored MIT `Three.js 0.170.0` for 3D visualization. This repo already runs zero-spend stdlib CI checks and cloud-test workflows (`.github/cloud-test.json`).

## Target Goal
End-to-end reproducible open pipeline connecting parametric `build123d` sled/muzzle geometry -> `OpenFOAM`/`SU2` drag polars -> `tudatpy`/`Astropy` orbital trajectory verification -> automated GLB/Three.js viewer updates, anchored to a realistic Tier 1 bench/subscale rail testbed specification suitable for university or regional test-track partners (such as PuebloPlex-class vacuum-tube sites).

## How to Contribute
- Help complete cloud CI smoke tests for `build123d==0.14.0` STEP/STL validity (open Issue `#5`) and `Astropy`/`tudatpy` trajectory cross-checks (open Issue `#6`).
- Connect `03_hardware/astrodynamics/orbital_and_maglev_sim.py` outputs to JSON benchmark fixtures for drag-inclusive ascent comparisons.
- Draft a low-cost, instrumented bench coilgun test-track plan specifying optical gate speed traps and high-g IMU telemetry.
