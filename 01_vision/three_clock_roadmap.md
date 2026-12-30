# Three-Clock Roadmap

Satellite Sling keeps what operates today strictly separate from early pilot work and speculative orbital horizons. Every figure, paper, and milestone is assigned to one clock so contributors and readers never mistake a 2040 target for 2026 hardware.

```mermaid
flowchart LR
  C1["Clock 1: Operating Today<br/>2026<br/>Open CAD/sim · lab EM rails<br/>15,000 g artillery · PuebloPlex tube"] --> C2["Clock 2: Piloting & Standards<br/>2026 to 2028<br/>Subscale EM rail specs<br/>Muzzle coupon & high-g tests"]
  C2 --> C3A["Clock 3a: Horizon Target<br/>2030s to 2040s<br/>Tier 1 Mach 3-9 · Q-02: 12% (2035)<br/>Tier 2 ~10 mi driver · Q-01: 7% (2040)"]
  C3A --> C3B["Clock 3b: Long-Horizon Infra<br/>15 to 20+ yr<br/>Tier 3 MXER skyhook catcher<br/>Launch Loop & Orbital Ring refs"]
```

## Clock 1: Operating today (`2026`)

Verified tools, physical precedents, and regional test infrastructure that exist right now:

- **Open-source engineering stack:** `build123d` (`0.14.0` pinned in cloud CI), `FreeCAD`, stdlib Python, `Astropy`, `tudatpy` (`poliastro` archived read-only `2023-10-14`), `OpenFOAM`, `SU2`, headless `Blender` 4.x, and vendored MIT `Three.js 0.170.0`.
- **High-g survival precedent:** M982 Excalibur `15,000 g` guided artillery precedent (`P-05`, verified) and SpinLaunch `10,000 g` CubeSat/OreSat qualification tests.
- **Regional vacuum and hypersonic infrastructure:** Swisspod vacuum-tube hyperloop test facility at PuebloPlex, Voyager American Defense Complex, CU Boulder Smead Aerospace / NSI Hypersonics IRT, Colorado School of Mines, and the Colorado Springs / Fountain aerospace corridor.
- **Electromagnetic launcher heritage:** General Atomics EMALS and Blitzer `3 to 10 MJ` railguns, Sandia coilgun research, and CERN HL-LHC `11 to 12 T` Nb3Sn magnet programs.

## Clock 2: Piloting or standing up (`2026 to 2028`)

Bounded community engineering deliverables achievable at `$0` direct spend in open repos and partner labs:

- **Subscale linear EM rail specifications:** parametric `build123d` assemblies, modular coil spacing rules, and timing budgets (`03_hardware/mechanical_cad/`).
- **Muzzle seal and plasma-window coupon plans:** comparative test plans for mechanical rupture membranes, fast flapper valves, and Ady Hershcovitch-style plasma windows (`CH-02`).
- **Ruggedized SmallSat standards:** open potting, connector retention, battery, and reaction-wheel screening specs targeting `~200 g` to `1,000+ g` (`CH-01`).
- **Open simulation baseline:** stdlib maglev/trajectory validation (`03_hardware/astrodynamics/`) bridged toward `Astropy`/`tudatpy` and `OpenFOAM`/`SU2` hypersonic drag studies (`CH-10`).
- **Interactive 3D blueprint:** zero-CDN Three.js explorer deployed to GitHub Pages with navy ink-floor (`#001970`) and accessibility checks.

## Clock 3a: Horizon orbital cargo target (`2030s to 2040s`)

Speculative, capital-intensive milestones gated by peer-reviewed breakthroughs and regulatory approval:

- **Tier 1 suborbital flight qualification (goal):** `Mach 3 to 9` evacuated linear EM shots validating muzzle seal cycling, sabot release, and high-g telemetry. Respects `fluxon-ridge` open estimate `Q-02` (`12%` probability a kinetic launcher exceeds `100 km` by `2035`, approved `2026-11-27`).
- **Tier 2 mountain orbital mass driver (goal):** `~10 mi` (`16.3 km`, `P-03`) tunnel exiting at `12,000 to 14,000 ft` (`P-02`), accelerating `~1,000 kg` cargo sleds at `~200 g` to `~8 km/s` (`~Mach 24.5 to 24.7` at `260 K`, `P-10`), paired with an ablative aeroshell and onboard apogee kick thruster (`dv_circ = 116.4 m/s` drag-free baseline, higher with atmospheric drag). Respects `fluxon-ridge` open estimate `Q-01` (`7%` probability of orbital delivery by `2040`).
- **Siting path:** coastal-first proving path (`E-08`) with zero launcher siting on sacred peaks (Pikes Peak / Tavá Kaa-vi, Blanca Peak / Sisnaajini), National Parks (`S-18`), or federal wilderness (`S-03`, `S-09`).

## Clock 3b: Long-horizon orbital infrastructure (`15 to 20+ yr`)

Concepts requiring mature orbital rendezvous, tethers, and sustained capital beyond near-term venture cycles:

- **Tier 3 rotating MXER skyhook catcher:** LEO momentum-exchange tether with electrodynamic reboost (`CH-06`) catching lower-speed suborbital payloads (`~4 to 6 km/s` goal) to reduce muzzle shock, thermal protection mass, and circularization propellant.
- **Planet-scale architecture references:** Keith Lofstrom Launch Loop and Paul Birch Orbital Ring tracked as theoretical upper bounds, never mixed into Clock 1/2 deliverables or budgets.

## Honesty checkpoints before advancing a clock

| Gate | Question | Evidence Required |
| --- | --- | --- |
| **Clock 1 to 2** | Does the spec match open physics and real vendor baselines? | Reproducible script output + dated source citation |
| **Clock 2 to 3a** | Have muzzle valves, pulsed power, and `200 g` electronics survived subscale tests? | Published test logs, FAA Part 450/420 corridor review, siting/tribal consultation |
| **Clock 3a to 3b** | Are launch rates high enough to justify orbital catchers and electrodynamic reboost? | Sustained suborbital cadence, orbital debris compliance, verified tether dynamics |
