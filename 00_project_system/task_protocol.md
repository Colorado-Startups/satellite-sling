# Task Protocol

Four-step lifecycle for every Satellite Sling change.

```mermaid
flowchart LR
  P1["1 · Plan<br/>Card on Board #72 or bounded Issue"] --> P2["2 · Build<br/>Branch off main + commit -s"]
  P2 --> P3["3 · Verify<br/>voice_lint · integrity · CI · SHA review"]
  P3 --> P4["4 · Ship<br/>Squash merge + update tasks.md / Board"]
```

| Phase | Required actions |
| --- | --- |
| **1 · Plan** | Feature or improvement mini-plans go on [Project Board #72](https://github.com/orgs/Colorado-Startups/projects/72) (`Ideas`, `Next`, `Doing`, `Done`) with outcome, scope/non-goals, dependencies, and acceptance checks. Bugs, fact corrections, and quick fixes go to GitHub Issues off-board. |
| **2 · Build** | Branch off `origin/main`. Keep heavy `build123d`, CFD, astrodynamics, and Blender builds in `.github/cloud-test.json` rather than local laptops. Sign off every commit (`git commit -s`). |
| **3 · Verify** | Run `voice_lint.py`, `check_repo_integrity.py`, and hook self-tests. Confirm Three-Clock separation, Tava/Sisnaajini exclusions, `#001970` navy floor, and provenance metadata. Pass required CI checks plus 1 fresh independent AI review at pinned head SHA. |
| **4 · Ship** | Squash merge with `--match-head-commit <sha>`. Move Project Board cards or close Issues, and add a dated row to [`tasks.md`](tasks.md). |
