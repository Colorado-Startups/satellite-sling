# Satellite Sling: Agent Instructions

Canonical guide for AI coding agents and automated contributors working in `Colorado-Startups/satellite-sling`. [`CLAUDE.md`](CLAUDE.md) points here.

## Precedence

| Rule | Winner |
| --- | --- |
| House rules | Writing, gates, delegation, keys, and compute spend |
| Repo truth | `00_project_system/MASTER_PLAN.md` and `LICENSING.md` |
| Claims provenance | `Colorado-Startups/fluxon-ridge` `02_substance/claims_register.md` |
| Voice | Zero em dashes and zero spaced en dashes everywhere |

## Core rules (non-negotiable)

1. **No em dashes or spaced en dashes, ever.** Replace with commas, semicolons, periods, or parentheses.
2. **Never invent a figure, institution, status, or quote.** Cite a verified source or label the number a goal, unverified, or horizon target.
3. **Keep the Three Clocks strictly apart.** Clock 1 (operating today, 2026), Clock 2 (piloting or standing up, 2026 to 2028), and Clock 3a/3b (2030s to 2040s and 15 to 20+ year horizons) never blur.
4. **Sacred-land and park exclusions.** Pikes Peak (**Tavá Kaa-vi**, sacred to the Ute people per History Colorado) and Blanca Peak (**Sisnaajini**, sacred to the Navajo per `fluxon-ridge` `S-20`) are never depicted or proposed as launcher sites. Note National Park (`S-18`) and federal wilderness constraints (`S-03`, `S-09`).
5. **Navy ink floor.** `#001970` is the darkest ink anywhere in `viewer/` and rendered docs. Never use `#000`, `#000000`, `#000f`, `rgb(0,0,0)`, `black`, or `#131A33` (even in comments). On light grounds (`#FFFFFF`, `#F6F7FB`), use `#C43C1C`, `#5636D6`, and `#8A6212` for accent text.
6. **Required footer lines.** Every public landing surface (`README.md`, `viewer/index.html`, `wiki/Home.md`) ends with `"a Colorado Startups project"` followed by `"A joint effort with Colorado Compute"`.
7. **Cloud-first compute and `$0` spend.** Keep heavy `build123d`, `OpenFOAM`, `SU2`, `tudatpy`, and Blender jobs off local laptops; run them in `.github/cloud-test.json`. Spend `$0` across all lanes.

## Work tracking split

| Item | Where it lives | Content rule |
| --- | --- | --- |
| **Features and improvements** | [Project Board #72](https://github.com/orgs/Colorado-Startups/projects/72) (`Ideas`, `Next`, `Doing`, `Done`) | Session-sized mini-plans: outcome, scope and non-goals, dependencies, acceptance checks |
| **Bugs, errors, quick fixes** | GitHub Issues (off-board) | Bounded reproduction or evidence, expected vs actual, acceptance |
| **Open vision and showcases** | GitHub Discussions | Announcements, Ideas, Q&A, Show and tell |

## Git and pull requests

- Work on a dedicated branch off `origin/main` and sign off every commit (`git commit -s`, DCO).
- Enable local hooks once per clone: `git config core.hooksPath .githooks`.
- Never push directly to `main`, force-push, use `--no-verify`, or commit secrets.
- Never hang on `gh pr checks --watch`; poll `gh pr view --json statusCheckRollup`.
- Every pull request passes `ci / ci-ok`, `voice-check`, `secret scan`, and `DCO`, plus 1 fresh independent AI review at pinned head SHA before squash merge (`--match-head-commit <sha>`).

## Commands

| Task | Command |
| --- | --- |
| Voice lint self-test | `python3 04_tools/voice_lint.py --self-test` |
| Integrity, ink-floor & footer check | `python3 04_tools/check_repo_integrity.py --self-test && python3 04_tools/check_repo_integrity.py` |
| Voice hook self-test | `bash .claude/hooks/ss-check-voice.sh --self-test` |
| Bypass guard self-test | `bash .claude/hooks/ss-guard-bypass.sh --self-test` |
| Pre-commit self-test | `bash .githooks/pre-commit --self-test` |
| Cloud jobs | `gh workflow run cloud-test.yml --ref <branch> -f script=<name>` |
