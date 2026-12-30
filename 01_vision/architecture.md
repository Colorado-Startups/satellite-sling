# Satellite Sling Architecture

**One open-source cargo launch blueprint scaling across three modular tiers: Suborbital Test Sling, Mountain Orbital Mass Driver, and Orbital Skyhook Catcher.**

This specification defines the approved 3-Tier Hybrid Architecture for `Colorado-Startups/satellite-sling`. Figures marked as horizon goals belong to Clock 3a (`2030s to 2040s`) or Clock 3b (`15 to 20+ year horizon`), strictly separated from Clock 1 (`2026`, operating today) and Clock 2 (`2026 to 2028`, piloting or standing up). Provenance aligns with [`00_project_system/MASTER_PLAN.md`](../00_project_system/MASTER_PLAN.md) and `Colorado-Startups/fluxon-ridge` `02_substance/claims_register.md`.

```mermaid
flowchart LR
  T1["Tier 1: Suborbital Test Sling<br/>Clock 1/2 (2026-2028) -> Clock 3a<br/>Evacuated linear EM rail · Mach 3-9 goal<br/>Muzzle seal & high-g payload tests"] --> T2["Tier 2: Mountain Orbital Mass Driver<br/>Clock 3a (2030s-2040s)<br/>~10 mi (16.3 km) tunnel · 12k-14k ft exit<br/>~200 g / ~8 km/s east + apogee kick"]
  T2 --> T3["Tier 3: Orbital Skyhook Catcher<br/>Clock 3b (15-20+ yr horizon)<br/>Rotating MXER tether + EDT reboost<br/>Lower muzzle speed · Loop & Ring extensions"]
```

## Non-negotiable honesty anchors

- **Cargo-only forever:** `~200 g` sustained launch acceleration (`P-03`) excludes human passengers.
- **Circularization physics:** a ground mass driver alone puts a payload on a suborbital ellipse that returns to its launch altitude. Orbit requires either a small onboard apogee kick thruster (Tier 2) or an orbital momentum-exchange skyhook (Tier 3).
- **Atmospheric drag:** drag-free `4 km x 400 km` orbit math gives `v_p = 8,025.5 m/s` inertial and `dv_circ = 116.4 m/s`. Roughly `40 s` of dense-air exit drag (`I-01`, unverified) raises the required exit speed or onboard kick delta-v.
- **Venture probabilities:** `fluxon-ridge` open estimates place a `12%` chance on a kinetic launcher exceeding `100 km` by `2035` (`Q-02`, approved `2026-11-27`) and a `7%` chance on orbital delivery by `2040` (`Q-01`).
- **Coastal-first proving path (`E-08`):** full-scale orbital exit corridors favor downrange ocean clearance before any inland mountain site is considered.

## Sacred-land and federal park exclusions

- **Pikes Peak** (**Tavá Kaa-vi**, Sun Mountain, sacred to the Ute people per History Colorado) is **never** depicted or proposed as a launcher site. Note: the Ute name is cited directly from History Colorado (`fluxon-ridge` `S-16` records NHL status only).
- **Blanca Peak** (**Sisnaajini**, sacred to the Navajo per `fluxon-ridge` `S-20`) is **never** depicted or proposed as a launcher site.
- National Park (`S-18`, Great Sand Dunes NP / Crestones) and federal wilderness designations (`S-03`, Greenhorn; `S-09`, Spanish Peaks) remain explicit siting exclusions.

## The three modular tiers

| Tier | Clock Alignment | Technical Envelope | Key Subsystems | Related Challenges |
| --- | --- | --- | --- | --- |
| **Tier 1: Suborbital Test Sling** | Clock 1/2 (`2026 to 2028`) toward Clock 3a Mach 3 to 9 goal | Modular evacuated linear synchronous motor / coilgun rail on surface trestles | Vacuum tube, drive coils, capacitor banks, fast muzzle valve, ruggedized test sled | `CH-01`, `CH-02`, `CH-04`, `CH-07`, `CH-08`, `CH-10` |
| **Tier 2: Mountain Orbital Mass Driver** | Clock 3a (`2030s to 2040s` horizon target) | `~10 mi` (`16.3 km`, `P-03`) inclined evacuated tunnel exiting at `12,000 to 14,000 ft` (`P-02`), `~200 g` to `~8 km/s` eastward (`~Mach 24.5 to 24.7` at `260 K`, `P-10`) | Superconducting maglev track, underground pulsed-power galleries, plasma-window muzzle, ablative aeroshell + apogee kick thruster | `CH-01` to `CH-05`, `CH-07` to `CH-10` |
| **Tier 3: Orbital Skyhook Catcher** | Clock 3b (`15 to 20+ yr` horizon) | Rotating Momentum-Exchange / Electrodynamic-Reboost (`MXER`) tether in LEO catching `~4 to 6 km/s` slugs (goal) | High-strength braided tether (`Hoytether` heritage), counterweight hub, electrodynamic reboost rails, precision capture node | `CH-06`, `CH-07`, `CH-10` |

## Tier 2 physics baseline (`1,000 kg` reference payload)

All numbers below reproduce directly in [`03_hardware/astrodynamics/orbital_and_maglev_sim.py`](../03_hardware/astrodynamics/orbital_and_maglev_sim.py):

| Parameter | Value | Basis / Provenance |
| --- | --- | --- |
| **Target muzzle exit speed** | `~8 km/s` (`~Mach 24.5 to 24.7` at `260 K`) | `P-10` (older brief text wrote `Mach-23`) |
| **Sustained acceleration** | `~200 g` (`1,961.3 m/s^2`) | `P-03` (cargo-only forever) |
| **Required tube length** | `~10 mi` (`16.3 km`, `16,315 m`) | `L = v^2 / (2 * a)` |
| **Acceleration duration** | `4.08 s` | `t = v / a` |
| **Exit elevation** | `12,000 to 14,000 ft` (`3.66 to 4.27 km`) | `P-02` (`36.3% to 41.1%` atmospheric mass below muzzle per NASA Glenn) |
| **Eastward rotation bonus** | `367.0 to 371.0 m/s` due east (`37.1°N to 37.9°N`) | `465.1 * cos(lat) * sin(az)` (`~260.9 m/s` on a `135°` SE shot) |
| **Drag-free `4 km x 400 km` ellipse** | `v_p = 8,025.5 m/s` inertial; `dv_circ = 116.4 m/s` | Mean Earth radius `6,371 km`, `mu = 398,600.4418 km^3/s^2` |
| **Kinetic energy (`1,000 kg` at `8 km/s`)** | `32 GJ` | `0.5 * m * v^2` before losses |
| **Pulsed power (`4.08 s` shot)** | `~7.8 GW` avg, `~15.7 GW` peak | Before electrical, coil, and drag losses (`P-07`, `P-08` unverified) |

## Five shared subsystems across the 3D Explorer

| Subsystem | Role | Primary Challenge Link |
| --- | --- | --- |
| **Pulsed Power & Maglev Coils** | Capacitor/flywheel energy discharge and precision-timed superconducting drive coils | [`CH-04`](../02_challenges/CH-04_pulsed_power_and_maglev_coils.md) |
| **Vacuum Tube & Plasma Window** | Evacuated launch bore, fast mechanical valves, and magnetically confined plasma muzzle seal | [`CH-02`](../02_challenges/CH-02_vacuum_muzzle_and_plasma_window.md) |
| **Hypersonic Aeroshell & Hardened Cargo** | High-g potted avionics, ablative nosecone, and clean sabot separation after exit | [`CH-01`](../02_challenges/CH-01_high_g_hardened_satellites.md) / [`CH-03`](../02_challenges/CH-03_hypersonic_aeroshell_and_heating.md) |
| **Apogee Kick & Orbital Skyhook** | Onboard circularization burn (Tier 2) or rotating LEO MXER tether catcher (Tier 3) | [`CH-05`](../02_challenges/CH-05_orbital_circularization_and_kick_stage.md) / [`CH-06`](../02_challenges/CH-06_orbital_skyhook_momentum_exchange.md) |
| **Safety, Acoustics & Siting** | Abort zones, sonic boom corridor, FAA Part 450/420 path, and sacred-land exclusions | [`CH-07`](../02_challenges/CH-07_reliability_and_abort_safety.md) / [`CH-08`](../02_challenges/CH-08_acoustic_sonic_boom_and_airspace.md) / [`CH-09`](../02_challenges/CH-09_siting_geology_and_sacred_land.md) |

## Planet-scale extensions (Clock 3b notes)

Beyond Tier 3 MXER skyhooks, long-horizon momentum architecture literature documents the **Keith Lofstrom Launch Loop** (active dynamically supported magnetic ribbon) and the **Paul Birch Orbital Ring** (ring station above LEO carrying static launch tracks). Satellite Sling records both strictly as long-horizon references rather than build targets.
