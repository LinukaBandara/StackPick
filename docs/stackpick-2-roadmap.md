# StackPick 2.0 — delivery roadmap
Date: 2026-12-28. Branch: feature/stackpick-2-tools, based on the fully tested SEO PR #121. Do not merge or deploy to production until approved.
## Batch 1 — Interactive tools
- Twelve software calculators and eight university calculators, each with transparent inputs, formula, illustrative example, validation, error feedback and related content.
- Browser-only calculation, no backend, API keys, account, paid infrastructure, or storage of calculator inputs.
- Existing software profile catalogue powers a filtered workflow finder and up-to-three-product comparison. Text matches are not scores or promises of suitability.
- Software alternatives explorer exposes existing curated research links and trade-offs, not new unverified vendor assessments.
## Batch 2 — Student and international planning
- Existing university identity and admission workflow retained; student toolkit uses the dedicated University navigation and pastel design.
- Country comparison workspace for the five existing source-linked country guides (UK, Australia, Canada, US, Germany). Select up to three, review original source registry and take ephemeral research notes.
- Z-score difference tool compares user-supplied historical value only. No probability, private dataset exposure or eligibility assertion. GPA uses supplied points, not invented institution grading conversion.
## Batch 3 — Resource library and discoverability
- Six editable original downloads (four CSV, two Markdown); three software templates and three student templates. No paywall, payments or new tracking.
- Both hubs and sitemap include the relevant new canonical routes, with accurate publication date. Existing software and university URLs preserved.
- Calculator and finder unit tests, route tests, download checks, private cutoff non-exposure, sitemap and existing regressions.
## Further roadmap — not claimed complete
- Release the previous SEO PR and the new feature branch after owner approval; verify actual deployed routes and submit genuine new URLs in Search Console.
- Extend country and language coverage only after complete original translations and verified authoritative sources; no thin mass-generated landing pages.
- Expand the admissions pathway planner from verified programme-specific rules and official source rights; historical comparisons are descriptive, not likelihood estimates.
- Add further useful original templates and research outputs after user feedback. No new advertising, payments or subscriptions added in this release.
- Review actual 28-day query/page/country/device performance, indexing, field web vitals, anonymous aggregate engagement where appropriately available, and update useful resources rather than guaranteeing rankings.

## Local verification for this batch
- 20/20 formula example tests and invalid-input boundary checks passed; exact-text finder filters and group separation passed.
- Production build and static links passed. ESLint: zero errors, two pre-existing image optimization warnings.
- 27 new routes returned HTTP 200, one H1, and sitemap entries; unknown/wrong-group routes returned 404. All six downloadable files and linked guides returned HTTP 200.
- Full sitemap crawl: 237 unique public canonical indexable URLs. Existing 30-route university HTTP and cutoff release-switch regression passed.
- Browser: 58 sampled route/viewport checks (27 at 390px, 27 at 1440px, four at 768px); zero document overflow, one H1 each, zero automated axe WCAG A/AA violations. Calculator editing/invalid/reset, finder shortlist addition/removal, alternatives selector and destination limit tested successfully. Third-party requests blocked for the local run; not full accessibility certification or real-user performance evidence.

## Final development batch — international, pathway and measurement
- Added three researched country guides (Ireland, Netherlands, New Zealand) and six official university examples; eight destinations and 31 examples overall. Official source links and review dates are distinguished from older entries. These are not national database mirrors, accreditation assertions, scholarship guarantees or admissions predictions.
- New Sri Lankan pathway planner: filter the existing 260 identity listings by institution, text, or verified programme metadata; compare up to three; distinguish missing and partial evidence; record four self-marked research tasks; save choices through the existing local shortlist. Only safe projections of course identities and programme fields are passed to the browser. No private cutoff values or new confirmed eligibility rules.
- English, Sinhala and Tamil planner interface; Sinhala/Tamil are translation **previews** with noindex query variants and require independent language review before being promoted as verified translations. Original-language programme names/source links retained. No new unsupported admission assertions.
- Added vendor evidence log and degree decision matrix, making eight editable resources total. No accounts, payments, advertising, personal data transmission or additional infrastructure.
- Search Console comparison helper: after a production release, export identical 28-day windows using the same property, search type, dimension and country/device filters. Run locally:
  `python scripts/compare-search-console.py old.csv new.csv --dimension query > query-comparison.csv`
  Use `--dimension page` for page exports. The report computes clicks, impressions, CTR changes and position improvement where the two exports both contain the row; CSV output guards formula-like dimension values. Missing rows are export coverage gaps, not necessarily zero traffic. Do not upload private user search records to third parties. The script cannot fetch live Search Console data or submit URLs.
- Release remains approval-gated. Independently reviewed programme-specific rule publication and translations, actual production indexing, field web vitals and sustained ranking changes remain external/ongoing; none are marked complete.
- Final local verification: 241 unique canonical indexable sitemap URLs; 34 University HTTP routes and 27 toolkit URLs passed; all eight downloads and linked guides responded; both cutoff release-switch settings and planner noindex/privacy checks passed. Planner filter, bounded compare, checklist, translation keys and Search Console CSV comparison unit tests passed.
- 36 sampled browser checks across 320, 390 and 1440 px (planner in all three languages, the three new country guides, hubs, compare and resources): one H1 per page, no document overflow, zero automated WCAG A/AA violations. Interactive comparison, language switch, retained checklist state, local shortlist, and destination limit passed. Local browser audit blocked third-party requests; independent language review and full WCAG conformance are not claimed. Production build and lint passed with two existing image warnings.
