# Tasks

*Canonical work ledger for Satellite Sling. Features and improvements live as mini-plan cards on [Project Board #72 ("Satellite Sling")](https://github.com/orgs/Colorado-Startups/projects/72) (`Ideas`, `Next`, `Doing`, `Done`). Bounded bugs, smoke tests, fact corrections, and quick fixes live in [GitHub Issues](https://github.com/Colorado-Startups/satellite-sling/issues) (off-board). Lifecycle: [`task_protocol.md`](task_protocol.md).*

```mermaid
flowchart LR
  BOARD["Project Board #72<br/>12 active 3-Tier cards<br/>(8 bootstrap drafts archived)"] --> PR["Branch + Signed Commit<br/>CI + Pinned-SHA Review"]
  ISSUES["GitHub Issues (Off-Board)<br/>#5-#8 open quick fixes"] --> PR
  PR --> DONE["Merged to main<br/>Pages + Wiki mirror"]
```

## Active queue ([Project Board #72](https://github.com/orgs/Colorado-Startups/projects/72))

Live board holds `12` active core 3-Tier mini-plan cards (`8` earlier bootstrap draft cards archived).

- **1 Done (`P0`):** Foundation, Governance, CC0 1.0 Licensing, Bastion CI & Planning Blueprint
- **4 Next (`P1`):** Three-Clock Vision & 10 Grand Challenges (`CH-01..CH-10`) Spec Pack; Stdlib Orbital Trajectory & Maglev Pulsed-Power Simulators; Parametric `build123d` Mechanical CAD Starter Pack (`0.14.0`); Interactive 3-Tier Three.js 3D Explorer (Vendored MIT Three.js `0.170.0`)
- **3 Next (`P2`):** High-G Ruggedized SmallSat Reference Spec (`CH-01`); Vacuum Muzzle, Plasma Window & Hypersonic Aeroshell Spec (`CH-02` & `CH-03`); Headless Blender 4.x Procedural 3D Pack & Provenance Registry
- **2 Ideas (`P2`):** Orbital Skyhook MXER Tether Dynamics & Electrodynamic Reboost Model (`CH-06`); GW-Scale Pulsed Power & Superconducting Linear Motor Design (`CH-04`)
- **2 Ideas (`P3`):** Reliability Nines, FAA Part 450/420 & Acoustic Corridor Framework (`CH-07` & `CH-08`); Siting Diligence, Sacred-Land Guardrails & Open CFD/Astrodynamics Bridge (`CH-09` & `CH-10`)

## Open bounded issues (off-board)

| Issue | Scope | Labels |
| --- | --- | --- |
| [#5](https://github.com/Colorado-Startups/satellite-sling/issues/5) | Cloud CI smoke test for pinned `build123d==0.14.0` STEP/STL export and B-Rep validity | `tooling`, `mechanical-cad`, `good first issue`, `P2` |
| [#6](https://github.com/Colorado-Startups/satellite-sling/issues/6) | Cloud CI smoke test for `Astropy`/`tudatpy` trajectory validation against stdlib baseline | `tooling`, `simulation`, `good first issue`, `P2` |
| [#7](https://github.com/Colorado-Startups/satellite-sling/issues/7) | Re-verify 2027 status of SpinLaunch, Green Launch, Longshot Space, and PuebloPlex Swisspod tests | `fact-correction`, `good first issue`, `P2` |
| [#8](https://github.com/Colorado-Startups/satellite-sling/issues/8) | Add automated WCAG 2.2 AA, navy-ink floor, and zero-console-error check in `pages.yml` | `viewer`, `accessibility`, `tooling`, `P2` |

## Seeded GitHub Discussions

- [#1 Announcements](https://github.com/Colorado-Startups/satellite-sling/discussions/1): Welcome to Satellite Sling (Fluxon Ridge)
- [#2 Ideas](https://github.com/Colorado-Startups/satellite-sling/discussions/2): 5/10/20-year breakthroughs and scaling tiers for Satellite Sling (updated with approved 3-Tier architecture)
- [#3 Q&A](https://github.com/Colorado-Startups/satellite-sling/discussions/3): Physics constraints, guardrails, and getting started with Satellite Sling
- [#4 Show and tell](https://github.com/Colorado-Startups/satellite-sling/discussions/4): 3D renders, CAD, simulations, and bench prototypes for Satellite Sling

## Done ledger

| Date | Milestone | Outcome |
| --- | --- | --- |
| `2026-12-27` | Repository bootstrap (`09101b2`) | Public `Colorado-Startups/satellite-sling` created; Ruleset `#30667330` active; Board `#72` & Discussions `#1`-`#4` created |
| `2026-12-27` | Planning Blueprint & CI Fix (`PR #9`, `fb85587`) | Added `.github/dependabot.yml`, `cloud-test.yml`/`.json`, `pages.yml`, `check_repo_integrity.py` (closed `#11`), `ISSUE_TEMPLATE/`, `DISCUSSION_TEMPLATE/`, stub `viewer/index.html`, `MASTER_PLAN.md`, `tasks.md`, `task_protocol.md`, aligned 3-Tier architecture + `CH-01..CH-10`; Pages live (`HTTP 200`, closed `#12`); Wiki mirrored (`44c1fece`, closed `#10`); `8` bootstrap drafts archived on Board `#72` |
| `2026-12-27` | Fluxon Ridge Cross-Link (`fluxon-ridge#321`, `2e356c8`) | Linked `Colorado-Startups/satellite-sling` and Board `#72` in `fluxon-ridge` `README.md`, updated `fluxon-ridge.wiki.git`, added `3` Board `#11` cards, Discussions `#322`-`#324`, and Issues `#325`-`#328` (auto-added to Board `#11`) |
| `2026-12-30` | Launch Blockers: 3-Tier Three.js Viewer & Core Specs (`feat/launch-blockers-viewer-and-specs`, draft PR pending) | Added `01_vision/` (`4` docs), `02_challenges/` (`README.md` + `CH-01..CH-10`), `03_hardware/` (`sling_assemblies.py`, `orbital_and_maglev_sim.py`), `05_3d_vision/` (`README.md`, `generate_sling_scenes.py`, `provenance.json`), upgraded `viewer/` to vendored MIT Three.js `0.170.0` 3-tier explorer, updated `ci.yml`, `LICENSING.md`, and `README.md` |
