# Grand Challenges (`CH-01` to `CH-10`)

Ten open physics, systems, siting, and verification walls separating today's lab electromagnetic rails from our Clock 3a orbital mass driver and Clock 3b skyhook blueprint. Every file states the problem, current `2026` baseline, horizon goal, and concrete ways to contribute.

```mermaid
flowchart LR
  CH04["CH-04<br/>Pulsed Power & Coils"] --> CH02["CH-02<br/>Vacuum Muzzle & Plasma"]
  CH02 --> CH03["CH-03<br/>Aeroshell & Heating"]
  CH01["CH-01<br/>High-G Satellites"] --> CH03
  CH03 --> CH05["CH-05<br/>Apogee Kick Stage"]
  CH03 --> CH06["CH-06<br/>MXER Skyhook"]
  CH04 --> CH07["CH-07<br/>Reliability & Abort"]
  CH02 --> CH08["CH-08<br/>Sonic Boom & Airspace"]
  CH09["CH-09<br/>Siting & Sacred Land"] --> CH08
  CH10["CH-10<br/>Open Sim & Testbed"] --> CH02
  CH10 --> CH04
  CH10 --> CH05
```

| ID | Challenge | Target Tier | Clock | Track |
| --- | --- | --- | --- | --- |
| [`CH-01`](CH-01_high_g_hardened_satellites.md) | High-g hardened satellites and avionics (`~200 g` to `1,000+ g`) | Tier 1 & Tier 2 | Clock 1/2 to 3a | Spacecraft / Electronics |
| [`CH-02`](CH-02_vacuum_muzzle_and_plasma_window.md) | Vacuum muzzle seal and plasma window scaling | Tier 1 & Tier 2 | Clock 2 to 3a | Vacuum / Plasma Physics |
| [`CH-03`](CH-03_hypersonic_aeroshell_and_heating.md) | Hypersonic aeroshell heating and sabot separation (`~Mach 24.5 to 24.7`) | Tier 2 | Clock 3a | Aerothermodynamics / Materials |
| [`CH-04`](CH-04_pulsed_power_and_maglev_coils.md) | GW-scale pulsed power and superconducting linear motors | Tier 1 & Tier 2 | Clock 1/2 to 3a | Power / Superconductors |
| [`CH-05`](CH-05_orbital_circularization_and_kick_stage.md) | Orbital circularization and apogee kick delta-v budget | Tier 2 | Clock 3a | Propulsion / Astrodynamics |
| [`CH-06`](CH-06_orbital_skyhook_momentum_exchange.md) | Orbital skyhook MXER tether dynamics and electrodynamic reboost | Tier 3 | Clock 3b | Orbital Mechanics / Tethers |
| [`CH-07`](CH-07_reliability_and_abort_safety.md) | Reliability nines, abort safety, and FAA Part 450/420 path | All Tiers | Clock 2 to 3b | Safety / Regulatory |
| [`CH-08`](CH-08_acoustic_sonic_boom_and_airspace.md) | Acoustic sonic boom corridors and airspace safety | Tier 1 & Tier 2 | Clock 2 to 3a | Acoustics / Operations |
| [`CH-09`](CH-09_siting_geology_and_sacred_land.md) | Siting geology, coastal-first proving path, and sacred-land exclusions | Tier 2 | Clock 2 to 3a | Geology / Siting / Ethics |
| [`CH-10`](CH-10_open_sim_and_subscale_testbed.md) | Open CFD/astrodynamics bridge and subscale testbed | All Tiers | Clock 1/2 | Simulation / CI |
