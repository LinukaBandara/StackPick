# Evidence-first content review — 28 December 2026

## Actual baseline

The owner-supplied 27 December Search Console ZIP contains 1,000 query rows and
106 page rows for the Web search type, last three months (8 October–25 December
per the existing baseline audit). The chart totals were 96,312 impressions and
36 clicks. These represent observed StackPick visibility, not total market
search volume or future traffic. Query and page reports use different
aggregation; do not infer query-page pairs or add their impressions together.

| Existing URL | Impressions | Clicks | Average position | Action |
|---|---:|---:|---:|---|
| /best/inventory-management-software | 33,950 | 3 | 79.30 | Expanded original stock evaluation; research page-filtered queries next |
| /software/slack | 23,887 | 1 | 8.84 | Recovery implemented in PR #121; verify live release and indexing |
| /software/zendesk | 2,815 | 0 | 78.97 | Review unmet user questions; no automatic new page |
| /best/business-email-hosting | 2,437 | 0 | 65.30 | Review comparison evidence |
| /best/project-management-software | 1,622 | 1 | 70.35 | Review current comparisons |
| /best/appointment-scheduling-software | 1,525 | 0 | 35.89 | Review alongside existing pricing guide |
| /best/mailchimp-vs-mailerlite | 1,227 | 0 | 39.16 | Recheck source freshness and filtered queries |
| /best/online-form-builder-pricing | 113 | 0 | 16.74 | Review current plan limits and reader questions |

No University URL or explicit university/Z-score query appeared in this
particular export. Absence does not establish zero demand; obtain fresh
post-release University-only exports. Existing admission eligibility and cutoff
evidence, privacy, and official-source gates remain unchanged.

## Local repeatable workflow

Export the same property, date window, search type, and country/device filters.
Keep raw queries and exports outside the repository. Run:

```sh
python3 scripts/search-demand-audit.py /private/Pages.csv --dimension page > /private/page-review.csv
python3 scripts/search-demand-audit.py /private/Queries.csv --dimension query > /private/query-review.csv
python3 scripts/compare-search-console.py /private/old-pages.csv /private/new-pages.csv --dimension page
```

At the default minimum of 25 impressions, 85 page rows and 539 query rows
qualified on this supplied export. The threshold and position bands are editorial
triage choices, not statistical significance tests. The offline helper labels
existing site sections, leaves query-to-page assignment unverified, and guards
formula-like CSV text. The generated reports and full raw queries remain local.

Inspect near-page-one rows and high-impression content gaps; obtain page-filtered
queries before rewriting title or snippet. Evaluate whether the existing page
can answer the question meaningfully, whether an original tool, example or
comparison would help, and whether a new page would duplicate the same intent.
No auto-publishing, automated indexing, fabricated traffic forecasts or mass
generated pages. Admissions content must use independently verified sources and
must never represent historical cutoffs as calibrated admission probabilities.

References:
- Search Console performance use cases: https://support.google.com/webmasters/answer/17010961
- Search Console data grouping: https://support.google.com/webmasters/answer/17011259
- Search spam policies: https://developers.google.com/search/docs/essentials/spam-policies

## Verification / release

Synthetic unit coverage and real-export local execution required. Track before
and after on equivalent time windows once the pending feature PRs are approved
and released. No new canonical routes, tracking, paid infrastructure,
ad changes or production release in this batch. No ranking guarantees.

### Batch 2 — original practical evaluations

Expanded existing business email hosting (2,437 impressions), project
management (1,622), and appointment scheduling (1,525) guides with fictional
acceptance-test scenarios and relevant existing resources. Corrected the
scope of Proton encryption and regional availability of Zoho Mail's free plan
using the linked official documentation on 28 December 2026. Replaced three
external links with existing internal product profiles on the project management
guide and removed unsupported product superlatives. Added a Sri Lankan student
research checklist that links to the planner and templates without inventing
admission rules or probabilities. No search-demand claim for the University
guide, no new routes, and no fabricated hands-on vendor tests. Added HTTP
regression markers for content and internal links.

### Batch 3 — recovered Zendesk and practical software scenarios

The historical Zendesk landing URL (2,815 impressions) had no matching
profile on the feature branch. Restored its original address with an
independent sourced profile, official pricing and ticket lifecycle references,
catalogue inclusion, internal comparison links and regression coverage.
Added a help-desk handoff scenario and a worked sending-allowance example
to the Mailchimp vs MailerLite guide (1,227 historical impressions), rechecking
the two free-plan sending allowances directly. Added an illustrative form
capacity example to the form-builder pricing guide (113 impressions).
Its earlier pricing snapshot was not reverified and retains its date.
The catalogue free-option filter now accepts explicit affirmative evidence,
rather than inadvertently matching negative descriptions of free tiers.
None of the scenarios represent performed vendor evaluations.
