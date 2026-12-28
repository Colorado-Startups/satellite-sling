# Contributing to Satellite Sling

Thank you for helping build an open, honest, community-designed **Satellite Sling**. Everyone follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Work tracking

- **Feature or improvement mini-plans:** track on the [Satellite Sling Project Board](https://github.com/orgs/Colorado-Startups/projects/72).
- **Bugs, fact corrections, and quick fixes:** open a [GitHub Issue](https://github.com/Colorado-Startups/satellite-sling/issues).
- **Research ideas, physics debate, and 3D showcases:** post in [Discussions](https://github.com/Colorado-Startups/satellite-sling/discussions).

## Submitting a pull request

1. Fork and branch from `main`.
2. Enable local hooks once per clone: `git config core.hooksPath .githooks`.
3. Run fast checks:
   ```bash
   python3 04_tools/voice_lint.py --self-test
   bash .claude/hooks/pm-check-voice.sh --self-test
   bash .claude/hooks/pm-guard-bypass.sh --self-test
   bash .githooks/pre-commit --self-test
   ```
4. Sign off every commit (`git commit -s`) to certify the Developer Certificate of Origin.
5. Open a pull request. Complete honest verification notes and keep zero em dashes and zero spaced en dashes.

## Honesty rules

- Tava rule (non-negotiable): Pikes Peak is Tava, sacred to the Ute people. Never depict or propose it as a launcher site or decorative backdrop.
- Label the orbital system honestly as a speculative venture and physics-engineering thesis, NOT a sited construction proposal.
- Cross-link existing doctrine, concept brief, claims register, and estimates in Colorado-Startups/fluxon-ridge rather than duplicating conflicting numbers.

## Licensing

Contributions enter under **CC0 1.0** for docs, specs, CAD, and 3D, and **CC0 1.0 OR 0BSD** for code. See [LICENSING.md](LICENSING.md).
