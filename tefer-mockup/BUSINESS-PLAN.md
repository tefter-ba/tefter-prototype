# Tefter — promotion-funded pilot plan

Working draft, 12 December 2026. Currency: **BAM / KM**. Every price, sales volume
and cost below is an editable planning assumption, not a market quote, forecast
or actual sale. The prototype makes no charges and issues no invoices.

## Offer and customers

Tefter helps customers discover local services and professionals and book a visit.
Businesses get a public profile, service catalogue, team, appointments, clients,
loyalty, promotions and reports. The pilot tests whether businesses will pay for
clearly labelled local visibility while organic discovery remains useful.

Start with selected partners in Tuzla and Sarajevo; expand the same per-town
configuration to Mostar, Zenica and Banja Luka after validating results. Keep a
basic organic listing available. A paid position never buys a rating, a review,
an unavailable appointment or exclusive access to search results.

## Editable example packages

| Monthly package | Example KM | Example sold positions | Monthly KM |
|---|---:|---:|---:|
| New business — town homepage | 29 | 5 | 145 |
| Recommended — town homepage | 79 | 10 | 790 |
| Trending — town homepage | 99 | 5 | 495 |
| Nearby venues — business profiles | 39 | 5 | 195 |
| Matching alternative when a slot is unavailable | 49 | 8 | 392 |
| **Total** | | **33** | **2,017** |

Edit prices, quantities and cost assumptions in **Admin → Promocije po gradovima
→ Cijene i plan**. The Samofinansiranje tab recalculates the scenario. Financial
quantities are hypothetical sales across towns/placements; they are not a live
inventory, invoice ledger or count of currently configured businesses. A business
may buy more than one position. Maximum six enabled entries per town/list keeps
the demo manageable. Sell only actual inventory; agree rotation, dates and
category eligibility before taking a paid pilot live.

Use “New” for recent entrants and “Trending” only with a defined eligibility
rule. Editorial placement is possible, but paid entries retain a visible
**Sponzorisano** label. Future organic trending should use a documented activity
metric and time window; the current list is manually curated.

## Break-even assumptions

Example fixed monthly cost: **2,000 KM**. Allocate and validate this budget before
launch, for example hosting/monitoring/backups 200, support/onboarding 600,
maintenance 700, acquisition/content 400, administration 100 KM. These are budget
allowances, not supplier prices or full salaries. Include founder time, tax,
payment costs and provider charges when obtaining real quotes.

Variable allowance: **10% of promotion revenue**, or **201.70 KM** at the example
mix. Contribution is **1,815.30 KM**; modelled result is **−184.70 KM/month**.
This initial mix does **not** self-finance the assumed operating costs.

Required revenue = fixed cost / (1 − variable rate) = **2,222.22 KM/month**.
At the same average contribution per position, approximately **37 positions**
are needed. The rounded position count is a blended estimate; the actual mix,
inventory, retention and costs determine the result. Zero-priced sales or zero
contribution cannot produce a meaningful break-even position count.

Review three scenarios: conservative (half the example volume), base (the table),
and higher demand (50% more volume, subject to actual town inventory). At the
same costs these imply approximately 1,008.50 / 2,017 / 3,025.50 KM revenue and
−1,092.35 / −184.70 / +722.95 KM result. Change the cost assumptions if volume
requires more support. Use collected revenue, not promised sales, for cash planning.

## Placement rules and measurement

Homepage collections are town-specific, dated and ordered by admin. Relevant
service/search filters still apply. Business-profile nearby placements remain
within that town. For unavailable slots, admin may select and order partners
across towns; otherwise matching available shops are sorted by straight-line
distance from an explicitly supplied customer location or the source salon.
All selected services, variants and add-ons must match, with free professionals
and resources at the requested time. Show an honest empty state if none qualify.
Customers can explicitly request organic nearest alternatives from a partner list.

Before launch, measure eligible impressions, profile opens, booking requests,
business/professional acceptance, completed visits, cancellations/no-shows and
repeat visits per placement and town. Calculate click-through, completed-visit
conversion, cost per acquired completed customer, renewal and contribution.
Do not promise reach or conversion before measurement. The mockup does not yet
collect promotion impression/click attribution or perform billing.

## Pilot sequence and decision gates

1. Functional review: agree catalogue identity, multi-service availability,
   approvals and reports with collaborators. Keep the agreed visual direction.
2. Partner interviews: validate willingness to pay for the sample packages and
   obtain real operating/provider costs. Set explicit eligibility and refund terms.
3. Production foundation: implement identity/ownership permissions, server-side
   booking transactions, database, media, audit history and notification jobs.
4. Small paid pilot: contract only defined dated inventory; implement invoices,
   sponsorship disclosure, attribution and a renewal report before selling it.
5. Expand when completed-booking value, renewals and contribution cover the
   measured monthly cost. Revise prices or scope if the base case remains negative.

Calendar, Viber, WhatsApp, Gmail and other integrations need provider selection,
API contracts, consent, delivery/retry handling and cost modelling in the proper
build. They remain simulations here. No backend, database or frontend framework
has been selected. Avoid funding ongoing costs with unmeasured future bookings.
