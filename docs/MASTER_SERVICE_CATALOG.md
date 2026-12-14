# Tefter Master Service Catalog

Updated 12 December 2026. This is an interactive browser-local prototype using
HTML, CSS, vanilla JavaScript, SVG, JSON and LocalStorage. No backend, framework
or production database has been introduced.

## Architecture and initial data

The hierarchy is Category → Subcategory → Master Service → business variants.
A master service may belong to several categories/subcategories without creating
another identity. The supplied Bosnian reference seeds 13 categories, 124
subcategories, 344 master services and 23 reusable attributes. Four compatibility
services retain existing prototype offerings; pet haircuts are distinguished from
human haircuts. Catalogue wording and generated English labels require editorial
review before production; duplicate detection does not infer semantic equivalence.

`tefer-mockup/data/` contains categories.json, subcategories.json, services.json,
service-attributes.json, service-aliases.json, business-services.json,
service-requests.json and legacy-service-map.json. Business seeds contain the
existing eleven demo offerings; request seeds start empty. `tools/build.py`
validates source/tests and generates `catalog-seed.js` from those JSON files.
Embedding the seed permits file:// opening without fetch/CORS requirements.

`tools/seed_catalog.py` is an initial-generation utility, not a routine build step.
It reads the preserved Bosnian reference. Re-running it replaces catalogue seed
edits, so use only intentionally, then apply `tools/polish_catalog.py` and build.
Editing a JSON seed affects a fresh/reset demo, not existing browser records.
Export browser catalogue changes from Admin if they should become future seeds.

## Models and permanent IDs

- Category: `CAT-01`, multilingual name, active flag.
- Subcategory: `CAT-01-01`, multilingual name, parent category ID, active flag.
- Master service: `SVC-00001`, `{bs,en}` name, categoryIds, subcategoryIds,
  attributeIds, active/inactive/merged status and optional mergedInto.
- Attribute: `ATTR-001`, multilingual name, select/number type, active flag,
  option IDs with multilingual labels. Variants reference option IDs.
- Alias: `ALS-00001`, text, locale and masterServiceId. Aliases are search
  metadata; they do not create another standardized service.
- Business service: existing business offering ID, venue ID, masterServiceId,
  commercial displayName, description, pricingType, EUR price, duration,
  preparation, cleanup, assigned staffIds, resourceIds, gallery imageIds,
  variants, addOns, location, onlineBooking and active flags.
- Variant: business-local ID, name, standardized attribute/value selections,
  price, duration and active flag. Add-ons carry additional price and duration.
- Resource: business-local permanent ID, name, capacity and active flag.
- Request: ID, business, proposed name/reason, status, review note and linked
  master ID after approval or matching an existing service.

Legacy `CAT-001`–`CAT-011` service IDs are separate from new category IDs.
`legacy-service-map.json` maps them to permanent SVC identities. Existing business
IDs, names, prices, appointments, loyalty and professional accounts are retained
when upgrading saved data. Historical bookings get a best-available migration
snapshot; fields never recorded by the old prototype cannot be reconstructed.

Names and classifications are editable; IDs are not. Inactive master/category
records remain available for history, but are excluded from online bookability.
Businesses can change their commercial names without changing master identity.

## Admin and business workflow

Admin → Businesses → Manage opens the selected business with tabs for details,
services, team, photos, resources, appointments, clients, reviews, promotions,
loyalty and messages. The separate admin gallery menu is removed. Business owners
retain their own scoped service/gallery tools. These role checks are prototype
logic, not authentication or production authorization.

Business → Services → Add from catalogue supports category browsing and search.
Select a master, configure commercial details, staff/resources and gallery photos,
then manage variants/add-ons. Multiple categories are supported. Required resources
must be active and their capacity is checked for each scheduled service segment.

Missing services go through a request. Admin can mark Pending, Under Review,
Approved, Rejected or Merged with Existing Service. Approval must link an existing
master ID. For a genuinely new service, create it in Master usluge first, then
approve/link the request. Registered names and aliases are checked for collisions.
Owners cannot create global master services.

Admin → Master katalog provides category/subcategory/service/attribute/alias
editors, active flags, search, paging, request reviews, duplicate review, merges,
change history and JSON exchange. Full-catalogue import validates collection
structure, identities, references, name collisions, redirect consistency/cycles,
existing IDs and business variant references before showing a confirmation.
Import does not replace business offerings, appointments or requests. Existing
history and merge mappings are retained. Individual collection exports and
business service/request exports are also provided; collection-only files are
not full-catalogue imports.

## Duplicate prevention, merging and history

Search normalizes case and Bosnian diacritics, including đ/dj. Names, translations,
commercial names and registered aliases participate in discovery. Potential
duplicates compare normalized names and aliases; an admin decides whether the
services actually mean the same thing.

Merging marks the source merged, records its redirect and retains its ID. The
canonical target inherits source classifications/attributes and name aliases.
Current business references resolve to the target. Historical booking line IDs,
names, prices and attributes remain untouched. No referenced master is deleted.
Imports cannot erase existing redirects. Category/attribute edits do not rewrite
booking snapshots; review variant configuration when changing allowed attributes.

## Multi-service visits and pricing

One visit supports up to eight different services from one business, reordered by
the customer. Each has a variant, attributes, optional add-ons, quantity where
applicable and assigned professional. Services run sequentially, including prep
and cleanup. Staff conflicts and resource capacities are checked for each segment
against all lines of existing visits. Half-hour start slots use business opening
hours, Monday–Saturday, and browser-local dates. Staff-specific shifts, leave,
parallel processing and group appointment scheduling remain future work.

Each booking holds items with businessServiceId, masterServiceId, selected variant,
attributes and label snapshots, employee ID/name, historical commercial name,
category/subcategory IDs/names, duration, buffers, offset, resource IDs, currency,
base/final price and allocated discount. Date/time/status live on the visit; each
line's time is the visit start plus its offset. Rescheduling preserves snapshots.
Professional transfers inspect every service line, including non-primary staff.

Fixed/from/hour/minute/unit prices and add-ons are calculated in the basket.
“From” is a minimum demo quote. One benefit mode is selected: service offers,
one promo code, or loyalty. A fixed code is applied once to the basket; allocation
uses integer cents so totals reconcile. Loyalty discounts one chosen line and
reserves stamps once. Completion awards at most one stamp per visit; cancellation
restores a reserved reward once. One completed visit supports one review, with
the customer choosing a participating professional. EUR remains illustrative.

## Discovery and analytics

The customer marketplace defaults to Bosnian catalogue names, with an English
catalogue-name toggle. Filters include city, category, subcategory, canonical
master, price, rating, date availability and standardized variant attributes.
Variant price/duration participates in combined attribute/availability filtering.
The entire older interface is not yet fully translated.

Admin → Analitika usluga resolves each historical item's master ID through legacy
and merge maps. Commercial names never form aggregation keys. Metrics count
service items (a two-service visit contributes two), completed/cancelled/no-show
items, completed revenue, average final price/duration, offering business count,
popular categories/subcategories, monthly volume/growth and city/business totals.
Filters cover date range, category, subcategory, master, city, business, employee
and booking status. Multicategory services contribute to each classification;
category totals are therefore not necessarily additive. Missing prior-month
data is shown as unavailable growth. Business reports use the same canonical
aggregation. Charts elsewhere may still contain clearly labelled sample data.

## Persistence, validation and future database migration

State uses the existing `tefer-demo-v1` LocalStorage key. Reset demo, after its
confirmation, returns fictional records and catalogue to their original seeds.
LocalStorage is device/origin-specific and has size limits; it is not a shared
database. Download JSON exports for review/backup. Gallery uploads remain local.

Run `python tools/build.py` to check all five scripts, execute the legacy and
master/basket checks, and generate standalone HTML plus source ZIP. Focused browser
QA verified nested business/photo/service management, saving commercial names,
two-service checkout and confirmation, catalogue alias search, and canonical
reporting without console errors. Automated checks include the two-business
aggregation acceptance case, merge/snapshot preservation, resources, discounts,
invalid imports and rescheduling. File chooser import still needs broader manual
cross-browser validation; import helpers and export roundtrips are covered.

A future database should separate catalogue translations/aliases, many-to-many
classifications, business offerings/variants/resources, permanent professionals,
visit headers and immutable service-line snapshots. Preserve legacy ID mappings
and merge redirects, add audit/version records, referential integrity, real
authorization, transactions and reservation locking. Seed JSON must not become a
substitute for server validation, concurrent availability or payment accounting.


## Operations update — 12 December 2026

See tefer-mockup/README.md for collaborator instructions and the new approval
workflow. Six scripts now load, ending with operations.js, which owns final route
initialization. New visits hold approvals for the business and each permanent
professional ID. Pending visits reserve availability. Manual business bookings
pre-accept the business part. Acceptance becomes Confirmed only when every required
participant accepts; admin may explicitly approve all. Declines restore reserved
benefits exactly once. Rescheduling/reassignment resets approval while preserving
service-line price/name snapshots. Existing confirmed history is not converted.

The additive demo-businesses.json seed brings the prototype to sixteen businesses
in five cities. Client opening statistics preserve old visit counts; subsequent
completed/no-show records are derived per business and customer ID. Notifications
and changeLog arrays persist in LocalStorage; readBy keys distinguish recipient
roles/accounts. The journal records field names and booking status/date/time
summaries, not gallery bytes or a full recoverable database snapshot. Reset clears
fictional activity; JSON export is available before resetting. Neither role labels
nor this local journal establish production identity or audit integrity.
