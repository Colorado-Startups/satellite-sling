#!/usr/bin/env python3
"""Parametric mechanical CAD starter for Satellite Sling (build123d).

Defines modular components and 3-tier parametric envelopes:
- linear_em_rail_module (evacuated bore + external coil rings)
- sabot_aeroshell_sled (payload aeroshell + carrier sabot envelope)
- suborbital_test_sling (Tier 1)
- mountain_mass_driver_module (Tier 2 generic abstract slope housing)
- skyhook_catcher_node (Tier 3 LEO tether hub & capture cradle)

All dimensions are meters and represent community v0.1 conceptual envelopes.
No real mountain or sacred peak geometry is depicted.

Run stdlib validation (CI default):
  python3 03_hardware/mechanical_cad/sling_assemblies.py --dry-run

Run STEP/STL export (cloud runner or local build123d==0.14.0 env):
  python3 03_hardware/mechanical_cad/sling_assemblies.py --out build/
"""

from __future__ import annotations

import argparse
import importlib.metadata
import json
import sys
from dataclasses import asdict, dataclass
from pathlib import Path


@dataclass(frozen=True)
class RailModuleSpec:
    name: str
    length_m: float
    outer_radius_m: float
    bore_radius_m: float
    wall_m: float
    coil_rings: int


@dataclass(frozen=True)
class SledSpec:
    name: str
    length_m: float
    sabot_radius_m: float
    aeroshell_radius_m: float
    nose_length_m: float


@dataclass(frozen=True)
class TierEnvelope:
    name: str
    tier: int
    clock: str
    width_m: float
    depth_m: float
    height_m: float
    wall_m: float
    sub_count: int
    notes: str


LINEAR_RAIL = RailModuleSpec(
    name="linear_em_rail_module",
    length_m=12.0,
    outer_radius_m=2.2,
    bore_radius_m=1.6,
    wall_m=0.18,
    coil_rings=6,
)

SABOT_SLED = SledSpec(
    name="sabot_aeroshell_sled",
    length_m=6.4,
    sabot_radius_m=1.45,
    aeroshell_radius_m=0.95,
    nose_length_m=2.2,
)

TIER_ENVELOPES: tuple[TierEnvelope, ...] = (
    TierEnvelope(
        name="suborbital_test_sling",
        tier=1,
        clock="Clock 1/2 -> 3a",
        width_m=6.0,
        depth_m=24.0,
        height_m=6.5,
        wall_m=0.25,
        sub_count=4,
        notes="Surface-trestle modular evacuated linear EM rail section for muzzle-seal and high-g tests.",
    ),
    TierEnvelope(
        name="mountain_mass_driver_module",
        tier=2,
        clock="Clock 3a (2030s-2040s)",
        width_m=14.0,
        depth_m=24.0,
        height_m=10.0,
        wall_m=0.45,
        sub_count=6,
        notes="Generic abstract ridge-tunnel bay with bore clearance and flanking pulsed-power galleries.",
    ),
    TierEnvelope(
        name="skyhook_catcher_node",
        tier=3,
        clock="Clock 3b (15-20+ yr)",
        width_m=10.0,
        depth_m=10.0,
        height_m=12.0,
        wall_m=0.25,
        sub_count=2,
        notes="Orbital MXER hub docking cradle and counterweight collar envelope.",
    ),
)


def validate_specs() -> list[str]:
    errs: list[str] = []
    if LINEAR_RAIL.bore_radius_m >= LINEAR_RAIL.outer_radius_m:
        errs.append("LINEAR_RAIL bore_radius_m must be < outer_radius_m")
    if LINEAR_RAIL.outer_radius_m - LINEAR_RAIL.bore_radius_m < LINEAR_RAIL.wall_m:
        errs.append("LINEAR_RAIL radial thickness smaller than wall_m")
    if LINEAR_RAIL.coil_rings < 1 or LINEAR_RAIL.length_m <= 0.0:
        errs.append("LINEAR_RAIL must have positive length and >= 1 coil ring")

    if SABOT_SLED.aeroshell_radius_m >= SABOT_SLED.sabot_radius_m:
        errs.append("SABOT_SLED aeroshell_radius_m must be < sabot_radius_m")
    if SABOT_SLED.sabot_radius_m >= LINEAR_RAIL.bore_radius_m:
        errs.append(
            f"SABOT_SLED sabot_radius_m ({SABOT_SLED.sabot_radius_m} m) must fit inside "
            f"LINEAR_RAIL bore_radius_m ({LINEAR_RAIL.bore_radius_m} m)"
        )
    if SABOT_SLED.nose_length_m >= SABOT_SLED.length_m:
        errs.append("SABOT_SLED nose_length_m must be < length_m")

    for env in TIER_ENVELOPES:
        if env.width_m <= 0.0 or env.depth_m <= 0.0 or env.height_m <= 0.0 or env.wall_m <= 0.0:
            errs.append(f"{env.name}: all dimensions and wall_m must be positive")
            continue
        inner_w = env.width_m - 2.0 * env.wall_m
        inner_h = env.height_m - 2.0 * env.wall_m
        if env.tier in (1, 2):
            min_bore_d = 2.0 * LINEAR_RAIL.outer_radius_m
            if inner_w < min_bore_d or inner_h < min_bore_d:
                errs.append(
                    f"{env.name}: inner bay ({inner_w:.2f} x {inner_h:.2f} m) smaller than rail OD {min_bore_d:.2f} m"
                )
        if env.tier == 3 and (inner_w < 2.0 * SABOT_SLED.aeroshell_radius_m):
            errs.append(f"{env.name}: inner width smaller than payload aeroshell diameter")
        if env.sub_count < 1:
            errs.append(f"{env.name}: sub_count must be >= 1")
    return errs


def build_cad(out_dir: Path) -> dict[str, object]:
    import build123d as bd  # imported lazily so --dry-run stays stdlib-only

    bd_version = importlib.metadata.version("build123d")
    out_dir.mkdir(parents=True, exist_ok=True)
    exported: list[str] = []
    solids: list[dict[str, object]] = []

    def _validate_and_export(name: str, part: object) -> None:
        if not bool(getattr(part, "is_valid", False)):
            raise RuntimeError(f"{name}: exported B-Rep solid is invalid")
        vol = float(getattr(part, "volume", 0.0))
        if vol <= 0.0:
            raise RuntimeError(f"{name}: exported B-Rep solid has non-positive volume ({vol})")
        step_path = out_dir / f"{name}.step"
        stl_path = out_dir / f"{name}.stl"
        bd.export_step(part, str(step_path))
        bd.export_stl(part, str(stl_path))
        if step_path.stat().st_size <= 0 or stl_path.stat().st_size <= 0:
            raise RuntimeError(f"{name}: exported STEP or STL file is empty")
        exported.extend([str(step_path), str(stl_path)])
        solids.append(
            {
                "name": name,
                "is_valid": True,
                "volume_m3": round(vol, 3),
                "step_bytes": step_path.stat().st_size,
                "stl_bytes": stl_path.stat().st_size,
            }
        )

    # 1. Modular linear EM rail section with external drive-coil collars.
    with bd.BuildPart() as rail:
        bd.Cylinder(radius=LINEAR_RAIL.outer_radius_m, height=LINEAR_RAIL.length_m)
        bd.Cylinder(
            radius=LINEAR_RAIL.bore_radius_m,
            height=LINEAR_RAIL.length_m + 0.2,
            mode=bd.Mode.SUBTRACT,
        )
        step = LINEAR_RAIL.length_m / (LINEAR_RAIL.coil_rings + 1)
        for idx in range(LINEAR_RAIL.coil_rings):
            z = -LINEAR_RAIL.length_m / 2.0 + (idx + 1) * step
            with bd.Locations((0.0, 0.0, z)):
                bd.Cylinder(radius=LINEAR_RAIL.outer_radius_m + 0.28, height=0.42)
                bd.Cylinder(radius=LINEAR_RAIL.bore_radius_m, height=0.46, mode=bd.Mode.SUBTRACT)
    _validate_and_export(LINEAR_RAIL.name, rail.part)

    # 2. Sabot + hypersonic aeroshell sled envelope.
    body_h = SABOT_SLED.length_m - SABOT_SLED.nose_length_m
    with bd.BuildPart() as sled:
        with bd.Locations((0.0, 0.0, -SABOT_SLED.nose_length_m / 2.0)):
            bd.Cylinder(radius=SABOT_SLED.sabot_radius_m, height=body_h)
        with bd.Locations((0.0, 0.0, body_h / 2.0)):
            bd.Cone(
                bottom_radius=SABOT_SLED.aeroshell_radius_m,
                top_radius=0.12,
                height=SABOT_SLED.nose_length_m,
            )
    _validate_and_export(SABOT_SLED.name, sled.part)

    # 3. Tier envelopes.
    for env in TIER_ENVELOPES:
        with bd.BuildPart() as shell:
            bd.Box(env.width_m, env.depth_m, env.height_m)
            bd.Box(
                env.width_m - 2.0 * env.wall_m,
                env.depth_m + 0.2,
                env.height_m - 2.0 * env.wall_m,
                mode=bd.Mode.SUBTRACT,
            )
        _validate_and_export(env.name, shell.part)

    return {"build123d_version": bd_version, "files": exported, "solids": solids}


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate or export parametric Satellite Sling CAD.")
    parser.add_argument("--dry-run", action="store_true", help="Validate dimensions without build123d.")
    parser.add_argument("--out", type=Path, default=Path("build"), help="Output directory for STEP/STL.")
    args = parser.parse_args()

    errs = validate_specs()
    if errs:
        for e in errs:
            print(f"ERROR: {e}", file=sys.stderr)
        return 1

    if args.dry_run:
        payload = {
            "status": "ok",
            "mode": "dry-run",
            "linear_rail": asdict(LINEAR_RAIL),
            "sabot_sled": asdict(SABOT_SLED),
            "radial_clearance_m": round(LINEAR_RAIL.bore_radius_m - SABOT_SLED.sabot_radius_m, 3),
            "tier_envelopes": [asdict(e) for e in TIER_ENVELOPES],
        }
        print(json.dumps(payload, indent=2))
        return 0

    result = build_cad(args.out)
    print(json.dumps({"status": "ok", "mode": "build", **result}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
