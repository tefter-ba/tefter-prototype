from pathlib import Path

root=Path(__file__).resolve().parents[1]
def replace(name, old, new):
    p=root/name
    s=p.read_text(encoding='utf-8')
    if old not in s: raise RuntimeError('Missing text in '+name)
    p.write_text(s.replace(old,new),encoding='utf-8')

replace('tefer-mockup/README.md','all seven JS files','all nine JS files')
replace('tefer-mockup/README.md','all seven JavaScript\nfiles, runs the five dependency-free test suites','all nine JavaScript\nfiles, runs the seven dependency-free test suites')
replace('tefer-mockup/READ-ME.txt','business-reports.js and operations.js','business-reports.js, marketplace-search.js, marketplace-promotions.js and operations.js')
replace('docs/BUSINESS_REPORTS.md','The default **Sačuvani demo zapisi** calculates from browser records. Sparse saved\nhistory produces sparse charts and zeros. **Primjer za 3 mjeseca** generates a','The default **Sačuvani demo zapisi** calculates from browser records, including\nlabelled fictional history seeded once per shop over selected dates in the last\nthree months. Fresh data has 620 historical appointments and 184 linked reviews\nacross all 16 shops. The migration preserves existing records, adds no pending\nrequests or notifications, and does not repeat on reload. Historical sample\nclients and business-specific visit/stamp/no-show counts are included.\n**Primjer za 3 mjeseca** remains an isolated option and generates a')

entry='''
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
'''
p=root/'CHANGELOG.md';p.write_text(p.read_text(encoding='utf-8')+entry,encoding='utf-8')
p=root/'tefer-mockup/CHANGELOG.md';s=p.read_text(encoding='utf-8');pos=s.find('\n## 2026-');s=s[:pos]+entry+s[pos:] if pos>=0 else s+entry;p.write_text(s,encoding='utf-8')
review='''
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
'''
p=root/'tefer-mockup/README.md';p.write_text(p.read_text(encoding='utf-8')+review,encoding='utf-8')
p=root/'README.md';p.write_text(p.read_text(encoding='utf-8')+'\nLatest review: [town promotion rules](docs/CITY-PROMOTIONS.md),\n[editable BAM business plan](tefer-mockup/BUSINESS-PLAN.md), and\n[collaborator walkthrough](tefer-mockup/README.md). All shops now have fictional\nthree-month report history; town/category/service discovery and rich public\nprofiles are connected to admin promotion and availability settings.\n',encoding='utf-8')
p=root/'docs/PROJECT-STATE.md';s=p.read_text(encoding='utf-8');heading='## Latest update: detailed business reporting';latest='''## Latest update: discovery, promotion funding and public profiles

Customer search supports typed aliases, category and master-service dropdowns,
all shops by town and all hairdressers/barbers by town. Saved-record reports now
include sparse fictional past-three-month history for each of 16 shops: 620 visits
and 184 linked reviews on fresh data. Per-shop migration markers prevent repeat
seeding and preserve existing edits; no pending requests or notifications are seeded.

Admin town collections manage New, Recommended, Trending and profile-nearby
placements with dates, order, active state and sponsorship disclosure. Availability
alternatives support curated partners across towns or automatic nearest matching
shops, full multi-service selections, actual eligible staff/resources and fresh
target quotes. Explicit customer coordinates are optional; source salon coordinates
are the fallback. Distances/maps use labelled fictional coordinates by default.

Public business profiles now expose identity, rating/count, open status, directions,
grouped services, team profiles/portraits, reviews, portfolio, Instagram, about,
opening hours, additional details, illustrative map and nearby shops. Owners and
admin can edit public profile data; admin uses the unified Manage tabs.

Editable monthly BAM/KM packages and a financing calculator support the independent
business plan in tefer-mockup/BUSINESS-PLAN.md. No actual billing, ad delivery,
impression tracking or external integration was added. See CITY-PROMOTIONS.md.
Validation: nine script syntax checks and 311 behavior/render checks in seven
suites; focused browser QA passed the saved pricing, placement, profile and
automatic/curated/organic alternative quote flows without console errors.

## Earlier update: detailed business reporting''';s=s.replace(heading,latest);p.write_text(s,encoding='utf-8')
p=root/'tefer-mockup/READ-ME.txt';p.write_text(p.read_text(encoding='utf-8')+'\nLATEST REVIEW\nCustomer search: choose town, type service or choose a category/master dropdown.\nAll shops have sparse fictional three-month report history in saved records.\nAdmin > Promocije po gradovima: town lists, alternative partners, BAM prices and plan.\nAdmin > Businesses > Manage > Javni profil: edit the expanded shop profile.\nRead BUSINESS-PLAN.md for editable example packages and financing assumptions.\n',encoding='utf-8')
p=root/'tefer-mockup/feature-comparison.html';s=p.read_text(encoding='utf-8');s=s.replace('</table>','''<tr><td>Town discovery and sponsored collections</td><td>Interactive demo</td><td>Typed/category/master-service search, all shops by town, dated and ordered New/Recommended/Trending/nearby lists with paid disclosure.</td></tr>
<tr><td>Unavailable-slot alternatives</td><td>Interactive demo</td><td>Curated partners or nearest matching free shops; full basket, assigned staff and resources checked. Optional customer coordinates and organic fallback.</td></tr>
<tr><td>Rich shop profiles and financing plan</td><td>Interactive demo</td><td>Grouped services, linked team, portfolio, reviews, Instagram, hours, directions, additional info and illustrative map. Editable BAM packages and break-even scenario; no real billing.</td></tr></table>''',1)
s=s.replace('Appointment and ledger totals derive from demo data; charts are labelled sample. Promotion sales are simulated. A full 30-day filtering/report builder remains future work.','Date-range/source/currency reporting covers the last three months. Saved records include sparse fictional history for every shop; an isolated illustrative mode remains. Promotion sales are simulated.')
s=s.replace('JavaScript syntax checks and 89 source-level checks','Nine JavaScript syntax checks and 311 source-level checks across seven suites').replace('all 41 role screens','role screens and the new profile/promotion paths')
p.write_text(s,encoding='utf-8')
