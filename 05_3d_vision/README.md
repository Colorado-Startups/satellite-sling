# 3D Vision Pipeline and Provenance

This folder tracks procedural 3D scenes, Blender export scripts, and provenance metadata for Satellite Sling's three tiers.

## Approved open-source community tools

| Tool | Purpose | License Compatibility |
| --- | --- | --- |
| **Blender 4.x** (`blender/generate_sling_scenes.py`) | Procedural GLB scenes for all 3 tiers | CC0 1.0 outputs |
| **`build123d` / FreeCAD** (`03_hardware/mechanical_cad/`) | Git-diffable parametric mechanical CAD (STEP/STL) | CC0 1.0 outputs |
| **Vendored Three.js `0.170.0`** (`viewer/`) | Zero-CDN interactive browser explorer (MIT) | MIT (`LICENSES/MIT-threejs.txt`) |

## Sacred-land rule for 3D geometry

All terrain geometry generated inside `05_3d_vision/blender/generate_sling_scenes.py` and `viewer/app.js` uses **strictly generic, abstract sloped blocks**. Pikes Peak (**Tavá Kaa-vi**, sacred to the Ute people per History Colorado) and Blanca Peak (**Sisnaajini**, sacred to the Navajo per `fluxon-ridge` `S-20`) are **never** modeled, textured, or depicted as launcher sites.

## Note on Meshy Pro

Colorado Startups maintains a Meshy Pro subscription for brand artwork (`Colorado-Startups/brand` `art/LICENSES.md`). Per Meshy ToS 2.6 ("Brand art only"), required FIBO 2.0 input rules, and pending training opt-out confirmation, this repository uses **100% open procedural tooling (`Blender`, `build123d`, `Three.js`)** (`$0` extra spend). Any future Meshy exploration waits for explicit ToS scope confirmation and completed opt-out verification.

## Provenance rule

Every 3D, CAD, or simulation asset logged in `05_3d_vision/provenance.json` must carry `asset`, `tool`, `license`, `ai_generated`, and `source_notes`. `04_tools/check_repo_integrity.py` validates this schema in CI.
