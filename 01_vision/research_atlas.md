# Global Research Atlas

Dated research baseline (compiled `2026-12-27`) grounding Satellite Sling's Three-Clock architecture in real institutions, peer kinetic launchers, electromagnetic systems, and tether programs. Report stale entries through a GitHub Fact Correction Issue (see open Issue `#7`).

## Fluxon Ridge and Colorado corridor anchors (Clock 1)

| Institution / Facility | Relevance to Satellite Sling |
| --- | --- |
| **Colorado Springs / Fountain aerospace corridor** | Houses U.S. Space Force installations (Peterson, Schriever, Cheyenne Mountain), U.S. Air Force Academy (USAFA), UCCS, and Fort Carson; strong systems, RF, and orbital-operations talent base |
| **PuebloPlex** | Hosts the Swisspod vacuum-tube hyperloop test facility and the Voyager American Defense Complex; relevant precedent for low-pressure tube maintenance and large-site test governance |
| **CU Boulder (Smead Aerospace / NSI Hypersonics IRT)** | Active academic research in hypersonic aerothermodynamics, orbital mechanics, and guidance systems |
| **Colorado School of Mines** | Geotechnical tunneling, rock mechanics, underground excavation, and high-power electrical engineering capabilities |

## Kinetic launch peers (Clock 2)

| Organization | Approach & Verified Status (2026) | Key Lesson for Satellite Sling |
| --- | --- | --- |
| **SpinLaunch** | Spun off Meridian Space in September 2026 to refocus on kinetic launch, hypersonics, and lunar mass drivers; completed `10` suborbital tests up to `30,000 ft` (`2021 to 2022`); verified `10,000 g` CubeSat/OreSat survival tests | Demonstrates real commercial subsystem ruggedization orders of magnitude above `~200 g`, while illustrating the capital intensity of scaling rotary tether slings to orbit |
| **Green Launch** | Single-stage light-gas gun reaching `~2.97 km/s` (`Mach 9`) with `>91%` propellant capture | Proves rapid, repeatable high-Mach gas-gun test cadence for aeroshell, telemetry, and muzzle diagnostics |
| **Longshot Space** | Multi-injection gas accelerator scaling from Oakland/Alameda toward Tonopah, NV; backed by AFRL TACFI, MDA, and a 2026 South Park Commons round | Validates staged-energy injection architectures that keep peak barrel pressure and acceleration lower across long tracks |

## Electromagnetic acceleration, plasma windows, and magnets

| Program / Researcher | Technical Precedent | Clock |
| --- | --- | --- |
| **Brookhaven StarTram** (James Powell & George Maise) | Canonical superconducting maglev launch concepts separating atmospheric Gen-1 mountain-exit cargo tracks from elevated Gen-2 tubes | Clock 3a reference |
| **Ady Hershcovitch plasma window** (`1995`, Brookhaven National Laboratory) | Magnetically confined gas-discharge plasma barrier separating hard vacuum from atmosphere without solid sacrificial membranes during beam/projectile exit | Clock 2/3a (`CH-02`) |
| **General Atomics EMALS & Blitzer** | Shipboard electromagnetic aircraft launch system (EMALS) and `3 to 10 MJ` Blitzer railgun programs demonstrating pulsed power conditioning, thermal management, and rapid capacitor cycling | Clock 1/2 (`CH-04`) |
| **Sandia National Laboratories** | Multi-stage induction coilgun research avoiding sliding-contact rail erosion for high-mass projectiles | Clock 1/2 (`CH-04`) |
| **CERN HL-LHC** | `11 to 12 T` Nb3Sn quadrupole magnets and ongoing high-temperature superconductor (HTS) roadmap informing high-field guideway magnet reliability and quench protection | Clock 1/2 (`CH-04`) |

## Orbital tethers, skyhooks, and electrodynamic reboost (Clock 3b)

| Program / Concept | Technical Precedent | Key Challenge |
| --- | --- | --- |
| **NASA NIAC / Tethers Unlimited MXER & Hoytether** | Momentum-Exchange / Electrodynamic-Reboost (`MXER`) tether architectures and fail-safe multi-strand `Hoytether` braiding designed to survive micrometeoroid cuts | `CH-06` |
| **JAXA KITE** | Electrodynamic tether space-debris experiment providing flight operational lessons on deployment and Lorentz-force interaction | `CH-06` |
| **ESA electrodynamic tether (EDT) heritage** | European studies and mission engineering for propellantless drag/reboost tether propulsion in LEO | `CH-06` |
| **Lofstrom Launch Loop & Birch Orbital Ring** | Long-horizon active-support launch loop and orbital ring literature serving as upper-bound architecture references | Clock 3b reference |

## Open-source toolchain baseline (Clock 1)

| Layer | Approved Tools | Notes |
| --- | --- | --- |
| **Mechanical CAD** | `build123d` (pinned `0.14.0` in cloud CI), `FreeCAD` | Git-diffable parametric STEP/STL generation |
| **Astrodynamics & Maglev Sim** | Stdlib Python, `Astropy`, `tudatpy` | `poliastro` was archived read-only on `2023-10-14` and is excluded |
| **Hypersonic CFD** | `OpenFOAM`, `SU2` | Run in cloud CI / overflow runners, not on local laptops |
| **3D Visualization** | Headless `Blender` 4.x, vendored MIT `Three.js 0.170.0` | Zero-CDN browser explorer with `#001970` navy ink floor |

## Provenance note on sacred lands and exclusions

Pikes Peak (**Tavá Kaa-vi**, Sun Mountain) is sacred to the Ute people per History Colorado (`fluxon-ridge` `S-16` records NHL status only). Blanca Peak (**Sisnaajini**) is sacred to the Navajo per `fluxon-ridge` `S-20`. National Park (`S-18`) and federal wilderness designations (`S-03`, `S-09`) remain excluded from launch siting analysis.
