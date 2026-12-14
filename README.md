# tefter-prototype
Interactive product prototype for Tefter.ba, designed to define and validate the platform's UI/UX, features, business rules and user journeys using HTML, CSS, vanilla JavaScript and SVG before production development.

## Working folder

`D:\Claude Code Sandbox\TEFTER.ba` is the canonical source of truth for this project.
The public-facing mockup brand is **Tefter**; earlier research uses **Tefter**.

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


## Collaborator phase — 12 December 2026

The design is agreed. Focus on drilling functions and business rules before choosing
production frontend, backend, database and service providers. Start with
[the collaborator guide](tefer-mockup/README.md) and record every source change in
[the collaborator changelog](tefer-mockup/CHANGELOG.md). These copies live with the
mockup, with explicit ignore-rule exceptions so collaborators can receive them.

The prototype now includes day/week/month calendars, client detail statistics,
role-specific in-app notifications, business/professional appointment approval,
automatic demo activity history and sixteen businesses across five cities.
Plan APIs/adapters for Google Calendar, Viber, WhatsApp and Gmail/email during the
production architecture phase; current actions do not call those services.

Latest review: [town promotion rules](docs/CITY-PROMOTIONS.md),
[editable BAM business plan](tefer-mockup/BUSINESS-PLAN.md), and
[collaborator walkthrough](tefer-mockup/README.md). All shops now have fictional
three-month report history; town/category/service discovery and rich public
profiles are connected to admin promotion and availability settings.
