# Mechanical CAD (`build123d`)

Git-diffable parametric mechanical CAD starter pack for Satellite Sling using `build123d` (pinned `0.14.0` in cloud CI). Dimensions represent community v0.1 conceptual envelopes, not fabrication drawings.

## Assemblies in `sling_assemblies.py`

| Assembly | Purpose | Key Parameters |
| --- | --- | --- |
| `linear_em_rail_module` | Modular evacuated linear induction / maglev tube segment with outer coil ribs | `length_m`, `outer_radius_m`, `bore_radius_m`, `coil_rings` |
| `sabot_aeroshell_sled` | Slender hypersonic payload aeroshell nested inside a separable carrier sabot | `length_m`, `outer_radius_m`, `payload_radius_m` |
| `suborbital_test_sling` | Tier 1 surface-trestle evacuated test rail envelope (Clock 1/2 to 3a) | `envelope_m`, `rail_segments` |
| `mountain_mass_driver_module` | Tier 2 generic sloped-bore cutaway unit housing tube + power gallery bays (Clock 3a) | `envelope_m`, `bore_radius_m`, `gallery_bays` |
| `skyhook_catcher_node` | Tier 3 rotating LEO hub collar and docking cradle envelope (Clock 3b) | `envelope_m`, `tether_arms` |

## Usage

Stdlib-only validation (default in CI):

```bash
python3 03_hardware/mechanical_cad/sling_assemblies.py --dry-run
```

Full STEP/STL export (run in cloud CI or an environment with `build123d==0.14.0`):

```bash
python3 03_hardware/mechanical_cad/sling_assemblies.py --out build/
```

## Guardrails

- All mountain-slope geometry is strictly generic and abstract; Pikes Peak (**Tavá Kaa-vi**) and Blanca Peak (**Sisnaajini**) are never modeled as launch sites.
- Heavy B-Rep exports stay off local laptops when cloud CI runners are available (see open Issue `#5`).
