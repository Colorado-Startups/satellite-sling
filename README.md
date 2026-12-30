# Satellite Sling

**An open-source community blueprint from [Fluxon Ridge](https://github.com/Colorado-Startups/fluxon-ridge) designing propellantless and ultra-low-fuel launch across three modular tiers: Suborbital Test Sling, Mountain Orbital Mass Driver, and Orbital Skyhook Catcher.**

Satellite Sling invites aerospace engineers, physicists, CAD builders, astrodynamics programmers, and 3D artists to model how electrical momentum, Earth's eastward rotation, and long-horizon orbital momentum exchange can replace disposable chemical rocket stages for cargo launch.

```mermaid
flowchart LR
  T1["Tier 1: Suborbital Test Sling<br/>Clock 1/2 (2026-2028) -> Clock 3a<br/>Evacuated linear EM rail · Mach 3-9 goal<br/>Muzzle seal & high-g payload tests"] --> T2["Tier 2: Mountain Orbital Mass Driver<br/>Clock 3a (2030s-2040s)<br/>~10 mi tunnel · 12k-14k ft muzzle<br/>~200 g / ~8 km/s east + apogee kick"]
  T2 --> T3["Tier 3: Orbital Skyhook Catcher<br/>Clock 3b (15-20+ yr horizon)<br/>Rotating MXER tether + electrodynamic reboost<br/>Lower muzzle speed · Loop & Ring extensions"]
```

## Live surfaces

| Surface | Link | What lives there |
| --- | --- | --- |
| **Project Board** | [Project #72 ("Satellite Sling")](https://github.com/orgs/Colorado-Startups/projects/72) | Session-sized mini-plan cards for features and improvements (`Ideas`, `Next`, `Doing`, `Done`) |
| **GitHub Discussions** | [Discussions](https://github.com/Colorado-Startups/satellite-sling/discussions) | Architecture debates, dated global research watch, Q&A, and CAD/3D showcases (`#1`-`#4`) |
| **GitHub Issues** | [Issues](https://github.com/Colorado-Startups/satellite-sling/issues) | Bounded bugs, smoke tests, fact corrections, and quick fixes (off-board) |
| **Wiki** | [Wiki](https://github.com/Colorado-Startups/satellite-sling/wiki) | Onboarding, 3-tier architecture, dated research atlas, and challenge summary |
| **3D Explorer** | [colorado-startups.github.io/satellite-sling](https://colorado-startups.github.io/satellite-sling/) | Live zero-CDN 3-tier Three.js `0.170.0` explorer (MIT vendored) |
| **Home Region Repo** | [Colorado-Startups/fluxon-ridge](https://github.com/Colorado-Startups/fluxon-ridge) | Fluxon Ridge ([`fluxon-ridge.coloradostartups.org`](https://fluxon-ridge.coloradostartups.org)) doctrine, claims register, and estimates (`Q-01`-`Q-05`) |

## Three Clocks (honesty first)

We keep what operates today strictly separate from what is piloting now and what lives on the 5 to 20+ year horizon.

| Clock | Status | Examples |
| --- | --- | --- |
| **Clock 1: Operating today (2026)** | Running or verified now | Open CAD/sim tools (`build123d`, `FreeCAD`, `Astropy`, `tudatpy`, `OpenFOAM`, `SU2`, `Blender`, `Three.js`), lab EM rails, `15,000 g` guided artillery precedent (`P-05`), Swisspod PuebloPlex vacuum tube |
| **Clock 2: Piloting or standing up (2026 to 2028)** | Early tests and standards | Subscale linear EM rail specs, vacuum-membrane and plasma-window coupon tests, ruggedized SmallSat subsystem standards |
| **Clock 3a: 2030s to 2040s horizon** | Speculative orbital cargo goal | Tier 1 Mach 3 to 9 suborbital qualification (respects `Q-02`, `12%` above `100 km` by 2035) and Tier 2 `~10 mi` mountain mass driver + apogee kick (respects `Q-01`, `7%` orbit by 2040) |
| **Clock 3b: 15 to 20+ year horizon** | Long-horizon orbital infrastructure | Tier 3 rotating MXER skyhook catcher, with Lofstrom Launch Loop and Birch Orbital Ring noted as planet-scale extensions |

## Non-negotiable honesty and sacred-land guardrails

- **Cargo-only forever:** `~200 g` sustained acceleration (`P-03`) excludes human passengers.
- **Circularization reality:** a ground sling alone produces a suborbital ellipse requiring either a small onboard apogee kick thruster (Tier 2) or an orbital momentum-exchange skyhook (Tier 3).
- **Sacred land rule:** Pikes Peak (**Tavá Kaa-vi**, Sun Mountain, sacred to the Ute people per History Colorado) and Blanca Peak (**Sisnaajini**, sacred to the Navajo per `fluxon-ridge` `S-20`) are never depicted or proposed as launcher sites.
- **Wilderness and park exclusions:** respect National Park (`S-18`) and federal wilderness designations (`S-03`, `S-09`) documented in `Colorado-Startups/fluxon-ridge`.
- **Single source of claims:** cross-link `Colorado-Startups/fluxon-ridge` doctrine, claims register, and estimates rather than duplicating conflicting numbers.

## Repository map

| Folder | Contents |
| --- | --- |
| [`00_project_system/`](00_project_system/) | Master plan, task protocol, and work ledger |
| [`01_vision/`](01_vision/) | 3-tier architecture, Three-Clock roadmap, dated research atlas, and fiction-only sci-fi archive |
| [`02_challenges/`](02_challenges/) | 10 open grand challenge specifications (`CH-01` to `CH-10`) with dependency graph |
| [`03_hardware/`](03_hardware/) | Parametric `build123d` mechanical CAD starter and stdlib astrodynamics/maglev baseline simulator |
| [`04_tools/`](04_tools/) | Voice linter, repo integrity, navy ink-floor, provenance, and footer checks |
| [`05_3d_vision/`](05_3d_vision/) | Procedural headless Blender 4.x scene script and provenance registry |
| [`viewer/`](viewer/) | Zero-CDN interactive 3-tier Three.js explorer deployed to GitHub Pages |

## 10 open grand challenges (`02_challenges/`)

| ID | Challenge | Target Tier |
| --- | --- | --- |
| [`CH-01`](02_challenges/CH-01_high_g_hardened_satellites.md) | High-g hardened satellites and avionics (`~200 g` to `1,000+ g`) | Tier 1 & Tier 2 |
| [`CH-02`](02_challenges/CH-02_vacuum_muzzle_and_plasma_window.md) | Vacuum muzzle seal and plasma window scaling | Tier 1 & Tier 2 |
| [`CH-03`](02_challenges/CH-03_hypersonic_aeroshell_and_heating.md) | Hypersonic aeroshell heating and sabot separation (`~Mach 24.5 to 24.7`) | Tier 2 |
| [`CH-04`](02_challenges/CH-04_pulsed_power_and_maglev_coils.md) | GW-scale pulsed power and superconducting linear motors | Tier 1 & Tier 2 |
| [`CH-05`](02_challenges/CH-05_orbital_circularization_and_kick_stage.md) | Orbital circularization and apogee kick delta-v budget | Tier 2 |
| [`CH-06`](02_challenges/CH-06_orbital_skyhook_momentum_exchange.md) | Orbital skyhook MXER tether dynamics and electrodynamic reboost | Tier 3 |
| [`CH-07`](02_challenges/CH-07_reliability_and_abort_safety.md) | Reliability nines, abort safety, and FAA Part 450/420 path | All Tiers |
| [`CH-08`](02_challenges/CH-08_acoustic_sonic_boom_and_airspace.md) | Acoustic sonic boom corridors and airspace safety | Tier 1 & Tier 2 |
| [`CH-09`](02_challenges/CH-09_siting_geology_and_sacred_land.md) | Siting geology, coastal-first proving path, and sacred-land exclusions | Tier 2 |
| [`CH-10`](02_challenges/CH-10_open_sim_and_subscale_testbed.md) | Open CFD/astrodynamics bridge and subscale testbed | All Tiers |

## How to join in

Read [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md), and [`00_project_system/MASTER_PLAN.md`](00_project_system/MASTER_PLAN.md) before opening your first pull request.

## Licensing

Everything owned by Colorado Startups in this repository is dedicated to the public domain under **CC0 1.0** (`LICENSE`). Code is dual-licensed **CC0 1.0 OR 0BSD**. Third-party exceptions are tracked in [LICENSING.md](LICENSING.md).

---

a Colorado Startups project
A joint effort with Colorado Compute
