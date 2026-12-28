# Contributing to Satellite Sling

Thank you for helping build an open, honest, community-designed **Satellite Sling**. Everyone follows the [Code of Conduct](CODE_OF_CONDUCT.md).

```mermaid
flowchart LR
  FORK["Fork & branch from main<br/>enable .githooks + commit -s"] --> LOCAL["Fast local checks<br/>voice_lint · integrity · hooks"]
  LOCAL --> PR["Pull Request<br/>CI + pinned-SHA review"]
  PR --> MERGE["Squash merge to main<br/>Pages & Wiki auto-update"]
```

## Ways to contribute

| Track | Planned folder | What helps most |
| --- | --- | --- |
| **Physics and orbital mechanics** | `01_vision/`, `02_challenges/` | Verify lab breakthroughs, sharpen equations, add dated primary sources |
| **Mechanical CAD** | `03_hardware/mechanical_cad/` | Parametric `build123d` (pinned `0.14.0` in cloud CI) / `FreeCAD` assemblies |
| **Simulation** | `03_hardware/simulation/` | Stdlib ballistic/maglev starters plus `Astropy`, `tudatpy`, `OpenFOAM`, and `SU2` (`poliastro` archived `2023-10-14`) |
| **3D vision and web viewer** | `05_3d_vision/`, `viewer/` | Headless Blender 4.x procedural assets (`provenance.json` required), vendored Three.js explorer UX and accessibility |
| **Fact checks and tooling** | `04_tools/`, `.github/` | Catch stale claims, improve CI checks, keep `fluxon-ridge` links current |

## Work tracking rules

- **Feature or improvement mini-plans:** track on [Project Board #72 ("Satellite Sling")](https://github.com/orgs/Colorado-Startups/projects/72) (`Ideas`, `Next`, `Doing`, `Done`).
- **Bugs, fact corrections, and quick fixes:** open a [GitHub Issue](https://github.com/Colorado-Startups/satellite-sling/issues) using one of the forms in `.github/ISSUE_TEMPLATE/`.
- **Architecture ideas, research watch, and showcases:** post in [Discussions](https://github.com/Colorado-Startups/satellite-sling/discussions).

## Open-source 3D and AI-disclosure policy

- Every submitted 3D model, CAD assembly, or simulation asset must be compatible with **CC0 1.0** (`LICENSING.md`).
- Record every asset in `05_3d_vision/provenance.json` with `asset`, `tool`, `license`, `ai_generated`, and `source_notes`.
- Paid 3D generation APIs are deferred (`$0` spend policy). Open tools (`build123d`, `FreeCAD`, `Blender`) and CC0-compatible open-weight models are welcome with explicit disclosure.

## Submitting a pull request

1. Fork and branch from `main` using a clear prefix (`vision/`, `challenge/`, `cad/`, `sim/`, `viewer/`, `tooling/`, `fix/`).
2. Enable local hooks once per clone: `git config core.hooksPath .githooks`.
3. Run local checks:
   ```bash
   python3 04_tools/voice_lint.py --self-test
   python3 04_tools/check_repo_integrity.py --self-test
   python3 04_tools/check_repo_integrity.py
   ```
4. Sign off every commit (`git commit -s`) to certify the Developer Certificate of Origin.
5. Open a pull request and complete the checklist honestly.

## Honesty rules

1. Zero em dashes and zero spaced en dashes.
2. Attribute every figure to a verified dated source, or label it unverified, a goal, or a horizon target.
3. Keep Clock 1, Clock 2, and Clock 3a/3b strictly apart.
4. Keep `#001970` as the darkest ink floor in `viewer/` and rendered docs.
5. Never depict or propose Pikes Peak (Tava) or Blanca Peak (Sisnaajini) as launcher sites.

## Licensing

Contributions enter under **CC0 1.0** for docs, specs, CAD, and 3D, and **CC0 1.0 OR 0BSD** for code. See [LICENSING.md](LICENSING.md) for third-party exceptions.
