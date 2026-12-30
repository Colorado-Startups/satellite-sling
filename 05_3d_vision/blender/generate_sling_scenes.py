#!/usr/bin/env python3
"""Headless Blender scene generator for Satellite Sling 3-tier concepts.

Builds procedural anodized-navy (#001970, sRGB converted to linear RGB) scenes
with Alpenglow (#FF5A36), Laser Violet (#7B5CFF), and Gold (#F2B233) accents for:
- suborbital_test_sling (Tier 1)
- mountain_mass_driver (Tier 2, generic abstract slope geometry ONLY)
- orbital_skyhook_catcher (Tier 3)

Sacred-land guardrail: terrain geometry is strictly abstract and generic.
Pikes Peak (Tava Kaa-vi) and Blanca Peak (Sisnaajini) are never depicted.

Run stdlib validation (CI default):
  python3 05_3d_vision/blender/generate_sling_scenes.py --dry-run

Run in headless Blender (cloud runner or local Blender 4.x):
  blender --background --python 05_3d_vision/blender/generate_sling_scenes.py -- --out build/
"""

from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path

PALETTE = {
    "navy_floor": "#001970",
    "ground": "#F6F7FB",
    "alpenglow_deep": "#C43C1C",
    "alpenglow_glow": "#FF5A36",
    "violet_deep": "#5636D6",
    "violet_glow": "#7B5CFF",
    "gold_deep": "#8A6212",
    "gold_glow": "#F2B233",
}

SCENE_SPECS: dict[str, dict[str, object]] = {
    "suborbital_test_sling": {
        "tier": 1,
        "scale_m": (6.0, 24.0, 6.5),
        "coil_rings": 8,
        "abstract_terrain": False,
        "notes": "Evacuated linear EM test rail on surface trestles with capacitor banks.",
    },
    "mountain_mass_driver": {
        "tier": 2,
        "scale_m": (18.0, 32.0, 14.0),
        "coil_rings": 10,
        "abstract_terrain": True,
        "notes": "Generic abstract sloped ridge cutaway ONLY (no real or sacred peak).",
    },
    "orbital_skyhook_catcher": {
        "tier": 3,
        "scale_m": (12.0, 28.0, 12.0),
        "coil_rings": 4,
        "abstract_terrain": False,
        "notes": "Rotating LEO MXER hub with twin tether arms and catcher node.",
    },
}


def srgb_to_linear(channel: float) -> float:
    if channel <= 0.04045:
        return channel / 12.92
    return ((channel + 0.055) / 1.055) ** 2.4


def hex_to_linear_rgba(hex_color: str) -> tuple[float, float, float, float]:
    h = hex_color.lstrip("#")
    return (
        srgb_to_linear(int(h[0:2], 16) / 255.0),
        srgb_to_linear(int(h[2:4], 16) / 255.0),
        srgb_to_linear(int(h[4:6], 16) / 255.0),
        1.0,
    )


def validate_scenes() -> list[str]:
    errs: list[str] = []
    required_keys = {"tier", "scale_m", "coil_rings", "abstract_terrain", "notes"}
    for name, spec in SCENE_SPECS.items():
        missing = required_keys - set(spec.keys())
        if missing:
            errs.append(f"{name}: missing keys {sorted(missing)}")
            continue
        sx, sy, sz = spec["scale_m"]  # type: ignore[misc]
        if sx <= 0 or sy <= 0 or sz <= 0:
            errs.append(f"{name}: scale dimensions must be positive")
        if int(spec["coil_rings"]) < 1:  # type: ignore[arg-type]
            errs.append(f"{name}: coil_rings must be >= 1")
    return errs


def build_blender_scenes(out_dir: Path) -> list[str]:
    import bpy  # imported lazily so --dry-run stays stdlib-only

    out_dir.mkdir(parents=True, exist_ok=True)
    exported: list[str] = []

    def make_mat(name: str, hex_c: str, metallic: float = 0.0, rough: float = 0.3, emission: float = 0.0):
        mat = bpy.data.materials.new(name=name)
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes.get("Principled BSDF")
        rgba = hex_to_linear_rgba(hex_c)
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = rough
        if emission > 0.0 and "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = rgba
            bsdf.inputs["Emission Strength"].default_value = emission
        return mat

    for scene_name, spec in SCENE_SPECS.items():
        bpy.ops.wm.read_factory_settings(use_empty=True)
        navy = make_mat("NavyFloor", PALETTE["navy_floor"], metallic=0.72, rough=0.34)
        alpen = make_mat("AlpenglowGlow", PALETTE["alpenglow_glow"], emission=3.6)
        violet = make_mat("VioletGlow", PALETTE["violet_glow"], emission=3.4)
        gold = make_mat("GoldGlow", PALETTE["gold_glow"], metallic=0.5, rough=0.25, emission=2.2)

        rings = int(spec["coil_rings"])  # type: ignore[arg-type]

        if scene_name == "suborbital_test_sling":
            bpy.ops.mesh.primitive_cylinder_add(radius=0.8, depth=20.0, location=(0.0, 0.0, 2.0), rotation=(math.pi / 2.0, 0.0, 0.0))
            tube = bpy.context.active_object
            tube.data.materials.append(navy)
            for i in range(rings):
                y = -8.4 + i * (16.8 / max(rings - 1, 1))
                bpy.ops.mesh.primitive_torus_add(major_radius=1.05, minor_radius=0.14, location=(0.0, y, 2.0), rotation=(math.pi / 2.0, 0.0, 0.0))
                bpy.context.active_object.data.materials.append(violet)
            bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-2.4, 0.0, 1.0))
            bank = bpy.context.active_object
            bank.scale = (1.6, 12.0, 2.0)
            bank.data.materials.append(gold)

        elif scene_name == "mountain_mass_driver":
            # Strictly generic abstract wedge representing a cutaway ridge slope.
            bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 2.5), rotation=(0.35, 0.0, 0.0))
            ridge = bpy.context.active_object
            ridge.scale = (14.0, 24.0, 4.5)
            ridge.data.materials.append(navy)
            bpy.ops.mesh.primitive_cylinder_add(radius=0.75, depth=22.0, location=(0.0, 0.0, 4.8), rotation=(math.pi / 2.0 - 0.35, 0.0, 0.0))
            bore = bpy.context.active_object
            bore.data.materials.append(violet)
            bpy.ops.mesh.primitive_torus_add(major_radius=1.0, minor_radius=0.18, location=(0.0, 10.2, 8.4), rotation=(math.pi / 2.0 - 0.35, 0.0, 0.0))
            bpy.context.active_object.data.materials.append(alpen)

        else:
            bpy.ops.mesh.primitive_cylinder_add(radius=1.5, depth=2.8, location=(0.0, 0.0, 0.0))
            hub = bpy.context.active_object
            hub.data.materials.append(navy)
            for side in (-1.0, 1.0):
                bpy.ops.mesh.primitive_cylinder_add(radius=0.16, depth=12.0, location=(0.0, side * 6.8, 0.0), rotation=(math.pi / 2.0, 0.0, 0.0))
                bpy.context.active_object.data.materials.append(gold)
            bpy.ops.mesh.primitive_torus_add(major_radius=1.2, minor_radius=0.12, location=(0.0, 12.8, 0.0), rotation=(math.pi / 2.0, 0.0, 0.0))
            bpy.context.active_object.data.materials.append(alpen)

        glb_path = out_dir / f"{scene_name}.glb"
        bpy.ops.export_scene.gltf(filepath=str(glb_path), export_format="GLB")
        exported.append(str(glb_path))

    return exported


def main() -> int:
    raw_argv = sys.argv
    if "--" in raw_argv:
        raw_argv = raw_argv[raw_argv.index("--") + 1 :]
    else:
        raw_argv = raw_argv[1:]

    parser = argparse.ArgumentParser(description="Validate or export headless Blender Satellite Sling scenes.")
    parser.add_argument("--dry-run", action="store_true", help="Validate palette and scene metadata without Blender.")
    parser.add_argument("--out", type=Path, default=Path("build"), help="Output directory for GLB exports.")
    args = parser.parse_args(raw_argv)

    errs = validate_scenes()
    if errs:
        for e in errs:
            print(f"ERROR: {e}", file=sys.stderr)
        return 1

    if args.dry_run:
        print(
            json.dumps(
                {
                    "status": "ok",
                    "mode": "dry-run",
                    "palette": PALETTE,
                    "linear_navy": hex_to_linear_rgba(PALETTE["navy_floor"]),
                    "scenes": SCENE_SPECS,
                },
                indent=2,
            )
        )
        return 0

    exported = build_blender_scenes(args.out)
    print(json.dumps({"status": "ok", "mode": "build", "files": exported}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
