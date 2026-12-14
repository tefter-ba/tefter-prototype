# Town discovery, promotions and public profiles

Updated 12 December 2026. Source: marketplace-search.js and
marketplace-promotions.js. Original Tefter UI; supplied competitor HTML was used
only as a bounded section reference. Its scripts, wording and assets were not copied.

## Review paths

- Customer → Explore: choose town; type an alias/service or use the category and
  canonical-service dropdown. Svi objekti clears service restrictions while
  retaining the town. Frizeri i barberi combines women's hair and barber services.
- Admin → Promocije po gradovima: select town; configure New, Recommended,
  Trending and nearby profile lists. Set dates, enabled state, order, paid label
  and an example BAM price. Overlapping duplicates and cross-town home placements
  are rejected. Maximum six enabled entries per list, including scheduled entries.
- Nedostupni termini: enable curated partners and choose/order shops, including
  other towns. Mark each paid partner explicitly. Disabled or empty curated rules
  use automatic nearest matching availability. A populated curated rule with no
  available matches shows an empty result and an explicit organic fallback button.
- Cijene i plan / Samofinansiranje: edit five monthly BAM package assumptions,
  sales quantities, fixed cost and variable percentage. The plan is a scenario,
  not realised income or billable inventory. See ../tefer-mockup/BUSINESS-PLAN.md.
- Admin → Businesses → Manage → Javni profil, or Business → Javni profil: edit
  public description, country, contact details, Instagram, coordinates, access,
  payment/cancellation information and team portraits selected from gallery photos.
  Identity/address/hours, services, photos and team remain in their existing
  management tabs, all accessible from Admin Manage.

## Alternative availability

The public profile checks service/date/time; the booking date/time step supports
checking the whole selected basket. Matching uses canonical master IDs, structured
variant attributes and add-on names; unmatched selections are never dropped.
Each proposed shop must be active, accept online appointments, permit this client
and have available eligible staff/resources for every sequential line, including
buffers. Checks restore the source draft. Selecting an alternative recalculates
the target quote, resolves actual professional IDs and clears source codes/rewards.
Final submission still validates availability and uses the existing approval flow.

Distance is straight-line kilometres, not travel time. Demo coordinates are
labelled; no device location is requested. Optional manual customer coordinates
are browser-local. Without those, source salon coordinates provide the origin.
Automatic alternatives may cross towns. Profile “nearby” remains within the town.
For multiple offerings with the same master ID the demo picks the first matching
offering; exhaustive optimisation across commercial offerings is future work.

## Public profile and persistence

The profile contains identity, rating/count, open status, directions, categorised
services, linked team profiles, reviews/replies, Work-gallery portfolio, Instagram,
about, opening hours, additional information, an illustrative map and nearby venues.
Opening hours reuse the current Monday–Saturday interval with Sunday closed;
per-day schedules, holidays and leave still need a production model. Google Maps
and Instagram are outbound links, not embedded provider integrations. Portraits
stay on the permanent professional record after a transfer.

marketplaceConfig stores per-town collections/rules and global pricing assumptions;
venue.publicProfile stores the new profile fields. Existing state is migrated
idempotently. Saved configuration participates in browser-local activity history.
No real payment, ad delivery, impression tracking, account access or external
message is performed. Role switches are demo scope checks, not authentication.

## Verification

check-marketplace-promotions.cjs covers town/filter isolation, expiry, scope and
duplicate validation, sponsored labels, URL safety, financial calculations,
canonical matching, curated/organic alternatives, blocked clients, occupancy,
multi-service completeness, variant/add-on preservation and profile/admin rendering.
Browser QA verified a saved price change/recalculation, town placement disclosure,
profile editing, a busy source slot, automatic and sponsored alternatives,
organic fallback and a target quote with the resolved professional/time/price.
