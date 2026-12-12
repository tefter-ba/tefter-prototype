# Tefer change log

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
