# Detailed business reports

Updated 12 December 2026. Open Business → Reports. The existing Tefter design is
retained; the restaurant screenshots informed the reporting groups and charts.
No restaurant orders, delivery charges or invented payment/tax totals are used.

## Controls and data modes

Select an inclusive from/to range between today minus three calendar months and
today. Presets provide the last 7 days, last 30 days or the entire three-month
window. Invalid dates, reversed ranges and future dates are rejected.

Filter by app, phone, walk-in, other/unknown source, or all sources. The dashboard
is always scoped to the selected business. EUR and BAM/KM are separate currency
filters, not conversions. Records with another currency are excluded and counted
in the notice; the current prototype primarily stores EUR.

The default **Sačuvani demo zapisi** calculates from browser records, including
labelled fictional history seeded once per shop over selected dates in the last
three months. Fresh data has 620 historical appointments and 184 linked reviews
across all 16 shops. The migration preserves existing records, adds no pending
requests or notifications, and does not repeat on reload. Historical sample
clients and business-specific visit/stamp/no-show counts are included.
**Primjer za 3 mjeseca** remains an isolated option and generates a
deterministic illustrative history from the selected business's current services
and team. This mode is visibly labelled and does not add appointments, clients,
reviews, promo codes or notifications to LocalStorage. Report filters are transient.

## Metric definitions

1. **Income / Prihod:** sum of final appointment prices for Completed visits after
   discounts. This is service income in the demo, not verified cash collection,
   profit, tax accounting or settlement after fees.
2. **Sessions / Termini:** one count per visit with status Completed, Confirmed,
   Pending or No-show. Multi-service visits count once. Cancelled and Declined
   counts are displayed separately.
3. **New clients via app:** unique customers whose first recorded Completed visit
   at this business is an Online appointment in the range. Earlier completed
   history and opening statistics indicating older visits exclude returning
   clients. This is limited by recorded history; it is not a marketing attribution
   service. A source filter never makes a returning client new again.
4. **No-shows:** number and percentage of the above scheduled visits.
5. **Average rating / review count:** visible valid 1–5 ratings posted in the range
   for the business; hidden reviews do not count. Source filters require a linked
   booking for that source. This is based on review date, not service date.
6. **Daily income:** completed visit income on every calendar day in the range,
   including zero days, stacked by booking source. A table is available beneath
   the chart for exact values.
7. **Appointment sources:** session counts, percentage share, completed counts,
   completed income and average completed visit value for each source. Missing or
   old manual source values remain Other rather than being guessed.
8. **Weekday average:** sessions on a weekday divided by every occurrence of that
   weekday within the range, including days with no appointments. Sundays are
   included in the averages, usually with zero activity.
9. **Services:** group service lines by canonical master IDs, resolving legacy IDs
   and merges. Show line counts, distinct visits, completed lines, income and
   allocated discounts. Historical commercial names do not split identities.
10. **Team:** distinct visits, service lines, completed income, occupied hours,
    available model hours and utilization. The same visit can appear for multiple
    professionals when it contains different assigned service lines.
11. **Capacity:** occupied minutes from Completed, Confirmed and Pending lines,
    including preparation/cleanup, clipped to business opening hours. Overlapping
    intervals for the same employee/date are unioned. No-shows do not consume
    occupied time. Available minutes use current opening hours Monday–Saturday
    and recorded membership dates. Holidays, breaks, leave and historical shifts
    are not stored, so this is explicitly a capacity model. A source filter shows
    that source's share of occupied capacity. Missing membership history or values
    above 100% require review rather than silently capping the number.
12. **Promo codes:** completed uses, pending/confirmed reservations and no-shows
    are separate. Completed discount amount, configured rule and effective
    discount percentage are shown. Counts are derived from selected bookings,
    not the promo's lifetime used counter. New bookings retain promo rule/name
    snapshots; older records fall back to current configuration or their ID.
13. **Discounts:** completed visit discounts grouped into promo code, loyalty,
    service offer and no discount, with business/platform funding totals.
14. **Heatmap:** one visit start in its weekday/hour bucket. Pending, confirmed,
    completed and no-show visits count; cancelled/declined do not. This represents
    appointment starts, not booking creation time or occupied service duration.

Money calculations use integer cents. Historical service-line weights allocate
the visit's final amount and discount exactly, preserving the last cent. Daily,
channel, service and team income totals reconcile. Historical snapshots remain
unchanged. Average completed visit value divides completed income by completed
visits only; empty averages/ratings display unavailable.

Income and session comparisons use the immediately preceding equal-length range
only when it also falls within the three-month window. A zero or missing previous
value produces an unavailable comparison rather than division by zero.

## Export and review

**Preuzmi CSV** exports the selected business, range, data mode and currency, KPI
values, daily data, sources, weekday averages, services, team capacity, promo uses,
discounts and the 24-hour heatmap. Monetary CSV values are explicitly in cents.
Text cells are quoted and protected against spreadsheet formula execution.

`business-reports.js` loads between master-platform.js and operations.js. The
prototype still starts its route once, in operations.js. Run `python tools/build.py`
to check all seven scripts and five test suites and refresh review exports.

Validation covers business/range/source/currency isolation, empty dates, review
visibility, client history, no-show/status handling, canonical line aggregation,
overlap unions, membership dates, promo snapshots/reservations, exact cents,
zero growth bases, isolated illustrative data and export content. Browser QA
verified the populated example, three-month and seven-day controls, walk-in source
filter, CSV download and absence of console errors.

For production, use server-side authoritative transactions, historical staff
schedules, payment/refund ledgers, stable customer IDs, immutable promo snapshots
and real authorization. This local report is a functional product prototype.
