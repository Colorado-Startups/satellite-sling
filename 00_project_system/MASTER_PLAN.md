# Satellite Sling Master Plan

- **Initialized:** `2026-12-27` (architecture aligned to the approved 3-Tier Hybrid plan)
- **Home Region:** [Fluxon Ridge](https://github.com/Colorado-Startups/fluxon-ridge) (Mesa Ridge and Austin Bluffs corridor; live hub [`fluxon-ridge.coloradostartups.org`](https://fluxon-ridge.coloradostartups.org))
- **Project Board:** [Project #72 ("Satellite Sling")](https://github.com/orgs/Colorado-Startups/projects/72)
- **Licensing:** `CC0 1.0` (docs, specs, CAD, 3D) and `CC0 1.0 OR 0BSD` (code)
- **Spend cap:** `$0` (free tiers and open-source tools only; paid Meshy APIs deferred)

## Approved 3-Tier Hybrid Architecture

```mermaid
flowchart LR
  T1["Tier 1: Suborbital Test Sling<br/>Clock 1/2 (2026-2028) -> Clock 3a<br/>Evacuated linear EM rail · Mach 3-9 goal"] --> T2["Tier 2: Mountain Orbital Mass Driver<br/>Clock 3a (2030s-2040s)<br/>~10 mi tunnel · 12k-14k ft · ~200 g east<br/>Aeroshell + apogee kick thruster"]
  T2 --> T3["Tier 3: Orbital Skyhook Catcher<br/>Clock 3b (15-20+ yr horizon)<br/>Rotating MXER tether + EDT reboost<br/>Launch Loop & Orbital Ring extensions"]
```

| Tier | Clock Alignment | Technical Scope | Honesty Anchors & Estimates |
| --- | --- | --- | --- |
| **Tier 1: Suborbital Test Sling** | **Clock 1 (2026):** open CAD/sim tools, lab EM rails, Excalibur `15,000 g` guided artillery precedent (`P-05`, verified), Swisspod PuebloPlex vacuum tube.<br/>**Clock 2 (2026 to 2028):** subscale linear EM rail specs, vacuum-membrane and plasma-window coupon tests, ruggedized SmallSat standards.<br/>**Clock 3a:** Mach 3 to 9 suborbital flight qualification (goal). | Modular evacuated linear synchronous motor / coilgun rail proving coil timing, vacuum muzzle valves, and high-g electronics survivability before orbital speeds. | `fluxon-ridge` open estimate `Q-02`: `12%` chance a kinetic launcher exceeds `100 km` by `2035` (approved `2026-11-27`). |
| **Tier 2: Mountain Orbital Mass Driver** | **Clock 3a (2030s to 2040s):** horizon engineering target. | Evacuated `~10 mi` (`16.3 km`, `P-03`) mountain-slope tunnel exiting at `12,000 to 14,000 ft` (`36.3% to 41.1%` atmospheric mass below muzzle per NASA Glenn, `P-02`). Design target `~200 g` to `~8 km/s` (`~Mach 24.5 to 24.7` at `260 K`, `P-10`; note older brief text wrote `Mach-23`). Eastward Earth rotation `465.1 * cos(lat) * sin(az)` adds `367.0 to 371.0 m/s` due east at `37.1°N to 37.9°N` (`~260.9 m/s` on a `135°` SE shot). Drag-free `4 km x 400 km` ellipse requires `v_p = 8,025.5 m/s` inertial and `dv_circ = 116.4 m/s`; ~40 s atmospheric drag (`I-01`, unverified) raises required exit speed or kick delta-v. | Cargo-only forever. `1,000 kg` at `8 km/s` equals `32 GJ` kinetic energy (`~7.8 GW` avg, `~15.7 GW` peak over `4.08 s` before losses; `P-07`, `P-08` unverified). Open estimate `Q-01`: `7%` orbit by `2040`. Coastal-first proving path (`E-08`). |
| **Tier 3: Orbital Skyhook Catcher** | **Clock 3b (15 to 20+ yr horizon):** long-horizon orbital infrastructure. | Rotating Momentum-Exchange / Electrodynamic-Reboost (`MXER`) tether in LEO catching slower suborbital slugs (`~4 to 6 km/s` goal), reducing muzzle shock, hypersonic heating, and circularization propellant. Keith Lofstrom Launch Loop and Paul Birch Orbital Ring documented as planet-scale extensions. | Strictly separated from Clock 1/2 hardware. World science fiction stays isolated in `01_vision/scifi_inspirations.md`. |

## Verified Global Research Baseline (`2026-12-27`)

| Domain | Key Anchors |
| --- | --- |
| **Fluxon Ridge & Colorado Corridor** | Colorado Springs / Fountain aerospace corridor (U.S. Space Force: Peterson, Schriever, Cheyenne Mountain; USAFA; UCCS; Fort Carson); PuebloPlex (Swisspod vacuum-tube hyperloop test facility, Voyager American Defense Complex); CU Boulder (Smead Aerospace / NSI Hypersonics IRT); Colorado School of Mines. |
| **Kinetic Launch Peers** | **SpinLaunch** (spun off Meridian Space in September 2026 to refocus on kinetic launch, hypersonics, and lunar mass drivers; 10 suborbital tests up to `30,000 ft` in 2021 to 2022; `10,000 g` CubeSat/OreSat survival tests); **Green Launch** (`~2.97 km/s` / Mach 9 single-stage light-gas gun, `>91%` propellant capture); **Longshot Space** (multi-injection gas accelerator, Oakland/Alameda toward Tonopah, NV; AFRL TACFI, MDA, 2026 South Park Commons round). |
| **Maglev, Plasma & Tethers** | **Brookhaven StarTram** (James Powell & George Maise) and **Ady Hershcovitch** magnetically confined plasma window (1995); **General Atomics** EMALS and Blitzer `3 to 10 MJ` railguns; **Sandia** coilguns; **CERN HL-LHC** `11 to 12 T` Nb3Sn quadrupole magnets and HTS roadmap; **NASA NIAC / Tethers Unlimited** MXER / Hoytether; **JAXA KITE** and **ESA** electrodynamic tethers. |
| **Open-Source Toolchain** | `build123d` (pinned `0.14.0` in cloud CI) and `FreeCAD` for CAD; stdlib Python + `Astropy` + `tudatpy` for astrodynamics (`poliastro` archived read-only `2023-10-14`); `OpenFOAM` and `SU2` for hypersonic CFD; headless `Blender` 4.x and vendored MIT `Three.js 0.170.0` for 3D visualization. |
| **World Sci-Fi Inspirations (Fiction Only)** | Robert Heinlein, Arthur C. Clarke, Gerard K. O'Neill, Neal Stephenson, Kim Stanley Robinson, Liu Cixin, and Iain M. Banks. Kept strictly separate from engineering claims. |

## Sacred-Land and Siting Guardrails

- **Pikes Peak** (**Tavá Kaa-vi**, Sun Mountain, sacred to the Ute people per History Colorado) is **never** depicted or proposed as a launch site. Note: the Ute name is cited directly from History Colorado, not from `fluxon-ridge`'s claims register (`S-16` records NHL status only).
- **Blanca Peak** (**Sisnaajini**, sacred to the Navajo per `fluxon-ridge` `S-20`) is **never** proposed as a launch site.
- National Park (`S-18`, Great Sand Dunes NP / Crestones) and federal wilderness designations (`S-03`, Greenhorn; `S-09`, Spanish Peaks) remain explicit siting constraints.

## 10 Grand Challenges (`02_challenges/`, queued on Board #72)

1. `CH-01`: High-G Hardened Satellites (`~200 g` to `1,000+ g`)
2. `CH-02`: Vacuum Muzzle & Plasma Window
3. `CH-03`: Hypersonic Aeroshell & Heating
4. `CH-04`: Pulsed Power & Maglev Coils
5. `CH-05`: Orbital Circularization & Kick Stage
6. `CH-06`: Orbital Skyhook Momentum Exchange
7. `CH-07`: Reliability & Abort Safety (FAA Part 450/420)
8. `CH-08`: Acoustic Sonic Boom & Airspace
9. `CH-09`: Siting Geology & Sacred Land
10. `CH-10`: Open Sim & Subscale Testbed

## Execution Waves (All Queued on Board #72)

| Wave | Scope |
| --- | --- |
| **Wave 1 (This PR #9)** | Foundation, CI/Dependabot/DCO fixes, `check_repo_integrity.py`, `MASTER_PLAN.md`, `tasks.md`, stub `viewer/index.html`, `wiki/`, Board #72 (12 core 3-Tier cards), Discussions `#1`-`#4`, and off-board Issues `#5`-`#8`, `#10`-`#12` |
| **Wave 2 (Next PR)** | `01_vision/` full docs (`architecture.md`, `three_clock_roadmap.md`, `research_atlas.md`, `scifi_inspirations.md`) and `02_challenges/CH-01..CH-10` |
| **Wave 3 (Next PR)** | `build123d==0.14.0` CAD starter, stdlib orbital & maglev simulators, Blender 4.x procedural GLB script, `provenance.json`, cloud CI targets |
| **Wave 4 (Next PR)** | Full 3-Tier vendored MIT `Three.js 0.170.0` explorer in `viewer/` deployed via `pages.yml` and browser-verified |
