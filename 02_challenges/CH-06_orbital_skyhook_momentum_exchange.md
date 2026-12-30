# CH-06: Orbital Skyhook Momentum Exchange

## Problem Statement
Tier 2 mass drivers push payloads to `~8 km/s` (`~Mach 24.5 to 24.7`), imposing harsh muzzle heating (`CH-03`), `32 GJ` pulsed power demands (`CH-04`), and onboard kick stages (`CH-05`). A rotating orbital skyhook can intercept payloads at much lower suborbital speed (`~4 to 6 km/s` goal), sharply reducing kinetic energy (`0.5 * m * v^2`) and aerodynamic heating. However, catching a hypersonic slug with a kilometer-scale spinning tether at millimeter-second precision introduces extreme rendezvous, orbital decay, and micrometeoroid-survivability challenges.

## Current State
Clock 3b long-horizon infrastructure (`15 to 20+ yr`). Theoretical and flight-heritage foundations include NASA NIAC / Tethers Unlimited `MXER` (Momentum-Exchange / Electrodynamic-Reboost) and fail-safe braided `Hoytether` concepts, JAXA `KITE` electrodynamic tether lessons, and ESA EDT mission studies. Keith Lofstrom's Launch Loop and Paul Birch's Orbital Ring remain longer-horizon theoretical extensions. No orbital skyhook catcher has been built or flown.

## Target Goal
Clock 3b dynamic model quantifying tether mass ratio, capture-window timing tolerance, tip acceleration limits, Lorentz-force electrodynamic reboost recovery rate in Earth's magnetic field, and debris-avoidance protocols for catching suborbital Tier 1/2 cargo capsules.

## How to Contribute
- Add a simplified tether tip-velocity and momentum-transfer module to `03_hardware/astrodynamics/` checking catch-speed delta-v savings from `4.0 to 6.0 km/s`.
- Document micrometeoroid cut survival metrics for multi-strand `Hoytether` geometries vs single-line ribbons.
- Track orbital conjunction and Kessler-syndrome risk mitigation rules for kilometer-scale rotating structures.
