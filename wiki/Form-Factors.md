# Three Architecture Tiers

| Tier | Clock | Role |
| --- | --- | --- |
| **Tier 1: Suborbital Test Sling** | Clock 1/2 (2026 to 2028) -> Clock 3a | Modular evacuated linear EM rail validating coil timing, vacuum-muzzle seals, and high-g ruggedized avionics (`Mach 3 to 9` qualification goal; respects `Q-02` `12%` above `100 km` by 2035) |
| **Tier 2: Mountain Orbital Mass Driver** | Clock 3a (2030s to 2040s) | Speculative `~10 mi` (`16.3 km`, `P-03`) mountain-slope evacuated tunnel exiting `12,000 to 14,000 ft` (`36.3% to 41.1%` air below, `P-02`), `~200 g` target to `~8 km/s` (`~Mach 24.5 to 24.7`, `P-10`), eastward rotation assist (`465.1 * cos(lat) * sin(az)`), ablative aeroshell + apogee kick thruster (`dv_circ ~116.4 m/s` drag-free baseline) |
| **Tier 3: Orbital Skyhook Catcher** | Clock 3b (15 to 20+ yr horizon) | Rotating MXER momentum-exchange and electrodynamic-reboost tether in LEO catching slower suborbital slugs, cutting muzzle shock, heating, and kick propellant; Launch Loop and Orbital Ring noted as long-horizon extensions |

## Shared open simulation and CAD layer

- Parametric `build123d` (pinned `0.14.0` in cloud CI) and `FreeCAD` starter assemblies.
- Stdlib Python ballistic/Earth-rotation/apogee-kick and pulsed-power starters, bridged to `Astropy`, `tudatpy`, `OpenFOAM`, and `SU2` (`poliastro` archived `2023-10-14`).
