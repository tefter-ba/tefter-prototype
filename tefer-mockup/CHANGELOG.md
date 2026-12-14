# Tefter change log

Every source change must add an entry here, committed with the implementation.
Use this template (newest entries first):

```text
## YYYY-MM-DD — Short title
Author: Name / GitHub handle
Changed: User-visible behavior and affected files.
Reason: The problem or requirement addressed.
Validation: Automated checks and actual manual walkthroughs.
Limits: Remaining gaps or migration notes.
```

## 2026-12-14 — Rename brand "Tefer" to "Tefter"
Author: Claude, at Sanjin's request
Changed: All user-visible brand text now reads "Tefter" (Tefter, Teftera, Tefteru, TEFTER): logo and
footer ("tefter"), demo bar, modal eyebrow, aria labels, Bosnian/English i18n strings, feature
comparison page, index.html title, styles.css comments, README/READ-ME/BUSINESS-PLAN and docs/*.md.
The demo platform promo code TEFER5 is now TEFTER5. Download file names now start with "tefter-"
(tefter-report-, tefter-platforma-, tefter-clients-, tefter-demo-, tefter-master-catalog.json,
tefter-activity-log.json). 22 files, 79 lines.
Reason: Brand decision by the project owner (legal documents and product use "Tefter").
Validation: node --check passes for all 12 JS files in tefer-mockup. No remaining "Tefer"/"TEFER"
outside the exceptions below. The test suites in tests/ could not run on this checkout because
tests/check-tefer.cjs is missing (gitignored, kept on the Windows machine); run them there.
Limits: Technical identifiers are unchanged on purpose so paths, saved demo data and the Windows
build keep working: folder tefer-mockup/, LocalStorage keys tefer-demo-v1 and tefer-nav-groups,
tests/check-tefer.cjs, the test Instagram handle tefer.demo, and the build output names
Tefer-interactive-mockup.html / Tefer-mockup-source.zip (.gitignore, READ-ME.txt). Browsers with
existing demo data keep the old TEFER5 code until "Reset demo". work/ logs and earlier changelog
entries are historical and were not edited.

## 2026-12-12 — Visual business and platform reports with CSV export
Author: Claude, at the project owner's request
Changed: Business → Izvještaji is redesigned as a visual report: a headline sentence (revenue and change
vs the previous period, best day), Period / Izvor / Podaci selects that apply instantly (custom date
range kept in a fold-out), nine KPI cards with ▲▼ change vs the previous period (no-shows,
cancellations and discounts count as worse when they rise), a stacked revenue-by-day chart by
booking source with a KM axis and bold weekends, a weekday × hour heatmap with the busiest slot
called out, booking sources and a status split bar, revenue by category, top 10 services, team
table with mini bars, unique/returning clients with a star-rating distribution, promo codes and
discounts, and a fold-out daily table. New Admin → Finansije → Izvještaji platforme report
(#admin/reports) with Period / Grad / Kategorija objekta filters: GMV, platform commission (each
business's rate), simulated promotion sales, completed appointments, average visit, active
businesses, share of bookings via the app, new app clients, no-shows and rating, each with change
vs the previous period; value-by-day chart stacked by city, platform heatmap, booking sources and
platform revenue split, cities, service categories, a business table (link to Manage, change vs
previous, commission), top 10 services and losses/discounts. CSV downloads: business "po danima"
and "cijeli izvještaj"; admin "po danima", "objekti" and "cijeli izvještaj". Files use semicolons,
decimal commas and a UTF-8 BOM so they open directly in Excel with BiH regional settings; cells
starting with =, +, - or @ are neutralised. Numbers still come from computeBusinessReport();
the platform report sums the same per-business results. New file tefer-mockup/reports-studio.js
and tests/check-reports-studio.cjs; edited styles.css, index.html, ui-shell.js (admin Finansije
group), i18n-dictionary.js (EN pairs), tools/build.py, tests/check-tefer.cjs (loader list).
Reason: Owner asked for nicer, export-ready reports for shops and for the admin side, in the
style of his Ognjište restaurant mockup report.
Validation: build.py: 358 checks in nine suites (336 existing + 22 new: sections render without
NaN/undefined, daily CSV totals equal the report total, platform total equals the sum of all
business reports, commission uses each business rate, city filter, 3-month view without a
previous period, CSV formula protection). Browser QA (Chromium 1440px and 390px, BS and EN):
both reports, period/source/city selects and all five CSV downloads; no console errors.
Limits: Reports cover the demo history window (3 months). Promotion sales are simulated placement
prices, not real invoices. Capacity remains a model based on opening hours. Charts are
CSS-only (no zoom or export as image).

## 2026-12-12 — Grouped navigation, badges, Bosnian interface and KM
Author: Claude, at the project owner's request
Changed: Business and Admin sidebars are grouped into collapsible sections (Termini, Klijenti,
Ponuda, Marketing, Finansije, Postavke / Marketplace, Katalog, Promocije, Operacije,
Finansije, Sistem). The group holding the open page expands automatically; open/closed
state is remembered per browser. Notifications left the sidebar: the bell opens a panel
with the latest six items, mark-as-read and a link to the full page. Action-only badges:
pending appointments and new unreplied reviews (last 14 days) for businesses; businesses
awaiting approval, open moderation reports and pending service requests for admin;
assignments awaiting the professional's confirmation on the Professional calendar.
Collapsed groups show the summed badge. Simple stroke SVG icons replace Unicode glyphs
in navigation and on the bell. Bosnian is the default interface language for every
role, with a BS/EN switch in each workspace header (customer keeps its own toggle).
A ~600-pair dictionary (i18n-dictionary.js) translates whole labels, number patterns
and "·"-separated segments after each render; names, catalogue data and form field
contents are left untouched. Dates use Bosnian day/month names (Sub 12. dec). Money is
KM only: 1.158,10 KM formatting without browser locale data, EUR labels removed, the
report currency selector removed and older EUR browser records migrated to BAM.
New files: tefer-mockup/i18n-dictionary.js, tefer-mockup/ui-shell.js,
tests/check-ui-shell.cjs. Edited: app.js, features.js, master-platform.js,
business-reports.js, operations.js, marketplace-promotions.js, styles.css, index.html,
data/business-services.json, tools/build.py and three existing tests.
Reason: Owner review — sidebars had 18–20 flat items with hidden entries, mixed
English/Bosnian labels, EUR currency and no actionable badges. Owner decided:
Bosnian main language with optional English, BAM/KM only.
Validation: build.py passes: 335 checks in eight suites (311 existing + 24 new UI shell
checks) and all script syntax checks. Two report assertions about EUR/BAM separation
were replaced by a single-currency check; check-business-reports.cjs had a pre-existing
`empty` name clash with app.js, renamed to emptyData. Browser QA (Chromium, desktop
1440px and mobile 390px): all four roles in BS and EN, bell panel, group toggling,
badges and reports; no console errors. A full-page text sweep in BS mode found only
names and editable form text left in English.
Limits: Prices kept their numbers and are now read as KM (no conversion from EUR). Native
date inputs follow the browser/OS locale. Report percentages still use a decimal point.
English catalogue names come from the master catalogue, where some auto-generated EN
names are poor (e.g. "appfacialtion"). New screens must add their strings to
i18n-dictionary.js. Mobile still uses the flattened horizontal tab row (planned: bottom
navigation).

## 2026-12-12 — Town promotions, public profiles and populated reports
Author: Codex, at the project owner's request
Changed: Added sparse fictional three-month history for every shop (620 visits,
184 linked reviews on fresh state), with stable IDs and idempotent migration.
Customer search now supports typing, broad category choices, exact canonical
service choices and all-shops-by-town browsing. Added per-town New, Recommended,
Trending and nearby collections; dated/orderable/labelled paid placements; curated
or nearest available alternatives that preserve the full service basket; richer
editable business profiles; and editable BAM/KM promotion packages and a financing
scenario. Added BUSINESS-PLAN.md and docs/CITY-PROMOTIONS.md.
Reason: Populate report previews, simplify town discovery and review a sustainable
promotion model alongside complete shop profiles.
Validation: Nine JavaScript syntax checks and 311 behavior/render checks across
seven suites; regenerated standalone HTML and verified ZIP. Browser QA covered
typed/dropdown/town search, saved-record reports, saved price recalculation, town
placement disclosure, admin profile editing, a busy-slot alternative, curated
sponsored referrals, organic fallback and the target booking quote. No console errors.
Limits: Browser-local demo, no billing/ad attribution or backend. Illustrative
maps/coordinates, straight-line distances, shared Mon–Sat hours and first matching
commercial offering; provider integrations remain future work. No commit or push.

## 2026-12-12 — Detailed business reports

Author: Codex, implementing the project owner's reporting requirements.

- Replaced the simple report with inclusive date filters covering the preceding
  three calendar months, 7/30-day presets, source/currency filters and CSV export.
- Added income, sessions, new app clients, no-shows, ratings/review count, daily
  stacked income, source breakdowns, weekday averages, canonical service totals,
  professional income/capacity, promo usage/effective discounts, funding breakdowns,
  status counts and weekday/hour heatmap.
- Completed final prices drive income; appointment-level totals and service-line
  totals reconcile in cents. Capacity unions overlaps and labels schedule assumptions.
- Added isolated, explicitly labelled three-month example reports without adding
  fictional history to saved appointments, customers or notifications.
- Preserved promo snapshots on new bookings and corrected the review form's selected
  professional field reference so newly posted feedback can feed reporting.
- Added docs/BUSINESS_REPORTS.md and updated review/build documentation.
- Validation: 246 behavior/render checks across five suites and seven script syntax
  checks. Browser QA verified example/range/source controls and an actual CSV download
  without console errors. No commit, push, production integration or deployment.

## 2026-12-12 — Pending appointments badge and priority queue

Author: Codex, implementing the project owner's request.

- Added a small pending-count badge beside Business → Appointments, scoped to the
  selected business. It stays until requests are fully confirmed, declined or cancelled.
- Pinned a highlighted Pending section above normal search/status filters. Requests
  needing the business response appear first, with direct accept/decline actions;
  requests waiting only on professionals are clearly labelled.
- Removed pending requests from the ordinary table to avoid duplicate entries.
  Badge and section disappear when no pending requests remain.
- Validation: 211 behavior/render checks, six JavaScript syntax checks, and browser
  QA confirming the badge, queue and visibility with Confirmed filter selected.
  No browser console errors. Rebuilt standalone HTML and source ZIP; no push/deploy.

## 2026-12-12 — Walk-ins, any-professional booking and daily overview

Author: Codex, implementing the project owner's requested changes.

- Added separate + Telefon and + Bez najave calendar entry buttons. The source
  selector retains phone, walk-in and other manual entry as distinct records.
- Today's walk-in records arrival immediately; a future-dated entry does not imply
  arrival today. Business acceptance remains implicit for manual entries and the
  assigned professional still confirms the session.
- Customer service selections default to Bilo ko slobodan (automatski). Availability
  considers every eligible professional per service segment, including buffers and
  resources. Explicit professional choices never silently change. Real assigned IDs
  and names are saved for notifications, approvals and history.
- Daily calendar uses named professional columns; day/week/month session buttons
  display client and professional names. Svi profesionalci restores the full day view.
- Added one daily Sessions / Došli X / Y overview with app, phone, walk-in and other
  source totals. Each visit counts once even with multiple service lines. Cancelled
  and declined visits are excluded; no-shows remain in planned visits. Completed
  legacy visits count as arrived even if an arrival timestamp was never recorded.
- Validation: 204 behavior/render checks, six script syntax checks, and browser QA
  for any-professional assignment, named calendar blocks, walk-in creation/source
  totals. A controlled-clock test covers immediate arrival on today's walk-in and
  confirms completion does not count that arrival twice. No console errors observed.
- Limits: existing browser-local prototype and approval rules remain in effect;
  unknown historical sources are shown as other rather than guessed. No push/deploy.

## 2026-12-12 — Clients, calendars, notifications and appointment approvals

Author: Codex, implementing the project owner's requested changes.

- Added business-specific customer profiles and columns for phone, visits,
  no-shows, loyalty stamps and active/blocked status, plus search and JSON export.
- Added accurate-duration daily staff timelines, weekly/monthly calendars,
  navigation, employee filters and individually clickable appointment options.
- Added role-scoped notifications with unread state and links to appointment
  decisions. New online requests require business and all assigned professionals
  to accept. Declines restore reserved benefits and free the time; rescheduling
  requires new approval. Existing confirmed records remain confirmed.
- Added arrival, completion, no-show, cancellation and simulated reminder actions.
  Completed visits update client statistics and award at most one loyalty stamp.
- Added automatic in-app activity history with actor, timestamp, entity and changed
  fields, plus JSON export. This file records collaborator source changes.
- Added ten fictional businesses, bringing the total to sixteen across five cities,
  with varied services, promotions, professionals, galleries and sample clients.
- Added a collaborator README: design is settled; focus is functional refinement
  and planning the production platform and future integration APIs.

Validation: JavaScript syntax and existing catalogue/booking checks plus a new
operations suite. Browser walkthroughs covered client columns, three calendar
views, session options and customer → business → professional approval.

Limits: LocalStorage demo, in-app notifications only, no real backend/integrations.
No authentication, shared persistence, expiry worker or production audit integrity.

## 2026-12-12 — Master catalogue and multi-service visits

Author: Codex, implementing the project owner's requested changes.

Added unified admin business management, 344 permanent master services, reusable
attributes, commercial business offerings, variants/add-ons, alias search, request
review, merges, JSON exchange and canonical analytics. Multi-service visits retain
historical line snapshots and check per-line employees and resources. The previous
revision passed 129 behavior/render checks and focused browser walkthroughs.


Validation for the operations update: all six JavaScript files pass syntax checks;
176 behavior/render checks pass (94 existing/role screens, 40 catalogue/basket, 42 operations).
Browser QA also covered rescheduling, professional decline with a reason, the
customer decline notification, and actor/status records in the admin journal.
Standalone HTML and source ZIP were regenerated and archive integrity verified.
