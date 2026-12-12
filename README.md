# tefter-prototype
Interactive product prototype for Tefter.ba, designed to define and validate the platform's UI/UX, features, business rules and user journeys using HTML, CSS, vanilla JavaScript and SVG before production development.

## Working folder

`D:\Claude Code Sandbox\TEFTER.ba` is the canonical source of truth for this project.
The public-facing mockup brand is **Tefer**; earlier research uses **Tefter**.

- Open [the editable mockup](tefer-mockup/index.html).
- Read [current project state](docs/PROJECT-STATE.md), [agent instructions](AGENTS.md)
  and [the feature comparison](tefer-mockup/feature-comparison.html).
- Supporting research is in `docs/research/`; the unchanged older prototype is
  retained under `docs/reference/`.
- Run `python tools/build.py` to validate and regenerate the standalone HTML
  and source ZIP in `exports/`.
- After each meaningful change, update `docs/PROJECT-STATE.md`, `CHANGELOG.md`
  and relevant review documents before rebuilding exports.

These files run locally without installing a framework. No production frontend,
backend or database technology has been selected.
