# Tefter — functional prototype

**The visual design is agreed for this phase.** Collaborator work should focus on
testing and refining functions, business rules and connected user journeys, then
preparing the real platform. Avoid redesigning pages unless a functional issue
requires it and the change is discussed.

Open [index.html](index.html) in a modern browser, or serve this folder locally.
Keep all nine JS files and styles.css alongside it. No npm install, framework or
backend is needed. Fictional records persist only in the browser's LocalStorage.
Switch Customer / Professional / Business / Admin to review connected workflows.

## What to review now

- Customers: discover standard services and professionals, use filters, book one
  or several services, receive notifications, reschedule/cancel and review visits.
- Businesses: calendar in day/week/month view, client profiles, services, team,
  galleries, resources, promotions, loyalty and appointment requests.
- Professionals: their own calendar, notification inbox, request decisions,
  assigned appointment actions and portable career reviews.
- Admin: unified business management, central catalogue, professional transfers,
  request/booking oversight, analytics, notifications and activity history.
- New requests need business and every assigned professional acceptance. A manual
  business booking pre-accepts the business part. A decline releases availability
  and restores reserved promo/loyalty benefits once. Rescheduling and staff
  reassignment require fresh approval. Existing confirmed records stay confirmed.
- The client table exposes Klijent, Telefon, Posjete, Nedolasci, Pečati and Status.
  Counts and loyalty are business-specific. New businesses default to blocking
  online bookings after two no-shows; businesses can configure that threshold.
- There are 16 fictional businesses in Sarajevo, Tuzla, Mostar, Zenica and Banja
  Luka, including hair, nails, massage, skincare, makeup, barbering, pet grooming,
  car care, dental and tattoo examples. Seeds include services and promotions.

## Record every change

Use [CHANGELOG.md](CHANGELOG.md) for source changes. Every contributor should add
an entry with date, author, changed behavior, reason, tests and remaining limits.
Commit the entry together with the code. Git history supplies the exact file diff;
the changelog explains its product effect. Do not overwrite other entries.

The in-app **Dnevnik promjena** automatically records saved demo data changes
(add/edit/remove), actor/role, entity, time and changed field names. Booking entries
include before/after status/date/time. Its JSON export is a review record. It is
browser-local, resettable and not a tamper-proof audit system. A webpage cannot
silently append to this repository's changelog file. Source changes still need the
contributor entry and Git commit.

Before pushing, review GitHub Desktop's Changes list and include operations.js,
catalog-seed.js, data/demo-businesses.json and the other changed dependencies.
This repository's existing root .gitignore excludes several root documents and
tools. This README and CHANGELOG live inside tefer-mockup. Two narrow .gitignore
exceptions make these files shareable while preserving the other ignore rules.

## Validation

From the project root run `python tools/build.py`. It checks all nine JavaScript
files, runs the seven dependency-free test suites, and regenerates standalone
HTML and a source ZIP in exports/. Source files are authoritative; do not edit
generated exports. When the full development checkout is unavailable, review the
source ZIP supplied by the project owner for tests/build tools.

For manual QA: make a customer request, switch to the selected business, open
Obavijesti → Pregled termina and accept, then switch to each assigned professional
and accept. Verify the customer sees Confirmed. Repeat with a decline/reschedule.
Click individual sessions in all calendar views, complete a visit, check the
client's stamp/visit count and verify the role-specific notifications/activity log.
Reset demo is destructive to fictional local edits; export needed records first.

## Preparing the real platform

Production frontend, backend, database, hosting and service providers are still
to be selected. First agree data models, API contracts and acceptance cases for
identity/roles, business ownership, professional memberships, master catalogue,
customers, visit/service-line snapshots, approvals, resources, loyalty and billing.
Use permanent IDs and preserve historical snapshots and merge redirects.

The backend will need real authorization, tenant isolation, transactions,
concurrent availability locking, reliable approval state transitions, cancellation
rules, time zones, an append-only audit trail, notifications and background jobs.
Add integration adapters and test contracts for **Google Calendar, Viber, WhatsApp,
Gmail/email** and other chosen providers. Define inbound/outbound sync, permission
scopes, webhook verification, retries, deduplication and delivery status. Credentials
belong on the server. Confirm provider capabilities and costs when selecting them.

These integrations are planning targets. Current notifications are in-app only;
reminder buttons create demo records. No email, WhatsApp/Viber message, Google
Calendar event, real booking or payment is sent. A hosted copy shares frontend
code; it does not share browser data between collaborators or real users.

See [READ-ME.txt](READ-ME.txt) and [feature-comparison.html](feature-comparison.html)
for review guidance; the full project includes docs/MASTER_SERVICE_CATALOG.md.


## Walk-ins and daily desk overview

Use Business → Calendar → **+ Bez najave** when a customer comes into the shop,
or **+ Telefon** for a phone booking. The review form also lets you correct the
source. Only today's walk-ins automatically record arrival; future-dated entries
remain unarrived. Professional approval still applies before completing a visit.

The daily summary shows **Došli X / Y**, completed visits, requests, no-shows and
app/phone/walk-in/other totals. Multi-service visits count once. Cancelled/declined
visits are excluded; no-shows remain in the planned denominator. Day view uses the
selected date; week/month views retain a today summary for the entire business.

Customers can leave **Bilo ko slobodan (automatski)** selected for each service.
Choose a date/time: the prototype assigns eligible free professionals and shows
names at review. Choosing a specific professional keeps that preference fixed.
Use **Svi profesionalci** for a daily column per team member. Calendar events show
both client and professional names, including weekly/monthly cards.


Business → Appointments shows a pending-count badge and a pinned Pending queue.
Requests needing your response come first, with accept/decline actions. Requests
waiting on professionals remain pending and are labelled separately. Ordinary
search/status filters below do not hide this queue; each pending visit appears once.


## Detailed reports

Business → Reports now provides custom dates within the past three calendar months,
7/30-day presets, source/currency filters, income, session/status counts, new app
clients, rating/review count, daily source-stacked income, weekday averages,
services, professional capacity/income, promo codes, discounts and an hourly heatmap.

Saved browser records are the default. Select **Primjer za 3 mjeseca** and apply
for populated illustrative charts; this does not add bookings to your calendar.
**Preuzmi CSV** downloads all report sections (money values in cents).
Income counts completed visits after discounts. Capacity is estimated from current
opening hours and membership dates. EUR and BAM/KM are separate without conversion.
Full definitions are in the project's docs/BUSINESS_REPORTS.md.
Keep business-reports.js beside the other scripts when sharing/publishing source.

## Latest marketplace review — 12 December 2026

All 16 shops now have sparse fictional history for reports over the last three
months. Existing browser edits are preserved; no reset is needed. Choose saved
demo records in Business → Reports; the separate illustrative mode still exists.

Customer search accepts typed service aliases or dropdown category/master choices.
Choose a town and Svi objekti to browse all its shops, or Frizeri i barberi for
hairdressers and barbers. Town changes and quick choices preserve the selected town.

Admin → Promocije po gradovima configures New, Recommended, Trending and nearby
lists independently by town, including order, date range, active status and paid
labels. Its Nedostupni termini tab selects referral partners or automatic nearest
availability. Only full matching service baskets with free staff/resources appear.
The customer can choose organic alternatives even from a curated partner list.

Admin → Businesses → Manage → Javni profil (also Business → Javni profil) edits
about/contact/Instagram/location/additional information and team portraits. The
customer profile includes grouped services, linked team, reviews, portfolio,
opening hours, directions, illustrative map and nearby venues. Name, hours,
services and gallery remain accessible from the same Admin Manage screen.

Read [BUSINESS-PLAN.md](BUSINESS-PLAN.md) for the editable BAM/KM pilot packages.
Example prices are 29 / 79 / 99 / 39 / 49 KM monthly; edit them and planning
quantities in Cijene i plan, then inspect Samofinansiranje. This is a planning
scenario, with no actual sales, billing or impression attribution.

Current validation: nine script syntax checks, seven suites, 311 checks, plus
focused browser walkthroughs. See ../docs/CITY-PROMOTIONS.md for rules and limits.
