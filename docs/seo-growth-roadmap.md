# StackPick organic search growth roadmap
Baseline audit: 27 December 2026 (Asia/Colombo). Target: top-five organic positions for selected long-tail queries, not a guarantee or a deadline.

## Verified baseline
- Live sitemap contained 188 canonical URLs: 58 University, 130 non-University. The latter includes informational/legal pages, not just software content.
- Representative homepage, software comparisons, University hub, course finder, directory and international pages returned 200, one H1, canonical and index/follow.
- Public manual historical score tools intentionally use noindex. Private bulk cutoff data is excluded and must remain protected; the new indexable educational guide serves cutoff-search intent without exposing data.
- Software homepage and editorial policy pages appeared in public web search. This observation is not Google Search Console ranking/indexing evidence.
- Search Console exports: 8 Oct–25 Dec 2026, 96,312 impressions, 36 clicks, 0.0374% CTR, average position 53.25. Coverage as of 21 Dec: 103 indexed / 215 excluded. Core Web Vitals field data not yet available.

## Priority query map (hypotheses to validate in Search Console)
| Section | Query | Target |
|---|---|---|
| University | Sri Lanka university Z-score cutoff marks 2025/2026 | /university/sri-lanka/cutoff-guide |
| University | A/L results university course finder Sri Lanka | /university/sri-lanka/find |
| University | Sri Lanka UGC admission requirements | /university/sri-lanka |
| University | degrees after A/L in Sri Lanka by stream | /university/sri-lanka/degrees-after-al |
| University | Sri Lanka university courses | /university/sri-lanka/courses |
| University | university subject requirements Sri Lanka | /university/sri-lanka/requirements |
| Software | free invoicing software for freelancers without credit card | /best/free-invoicing-without-credit-card |
| Software | best multi-currency invoicing software | /best/multi-currency-invoicing |
| Software | free CRM without credit card | /best/free-crm-without-credit-card |
| Software | HubSpot vs Zoho CRM for small businesses | /best/hubspot-vs-zoho-crm |
| Software | n8n vs Make vs Zapier | /best/n8n-vs-make-vs-zapier |

No search-volume or keyword-difficulty numbers invented; prioritize based on actual country/device query data.

## First 2 weeks
1. Verify canonical domain property in Google Search Console, submit /sitemap.xml, inspect key pages and request indexing for genuinely changed public pages. Do not submit noindex tools.
2. Export query/page performance, including country and device breakdown. Record 28-day impressions, clicks, CTR, average position, excluded-index reasons. Use same comparison period each week.
3. Measure mobile and desktop Core Web Vitals for representative routes using field data where available; report lab data separately. Aim for LCP <=2.5 s, INP <=200 ms, CLS <=0.1 at 75th percentile.
4. Audit the five priority software guides for vendor pricing, free-plan limits, plan naming and evidence date. Include direct sources and real first-hand screenshots/tests when performed. Do not change years or timestamps without updating content.
5. Review University guide with current official materials; link all relevant official sources and preserve privacy and admission-evidence safeguards.

## Weeks 3–8
- Improve pages that already have impressions and average positions 6–20 before creating new ones.
- Build targeted, useful internal links and original comparison tables; avoid duplicating similar pages or creating hundreds of thin boarding pages.
- Add professionally reviewed local-language student guides if original translated content is complete; only use hreflang for genuinely equivalent indexable language URLs.
- Create original software how-to content for real workflows; publish only verified tests and examples.
- Earn relevant citations from educators, university societies, developer communities and reputable publications with transparent outreach. No paid link schemes, fabricated reviews or spam.

## Measurement
Weekly: impressions, clicks, CTR, average position by target query and country, indexed priority pages, Core Web Vitals and source freshness. Define success as sustained top-five average position for selected query/country/device clusters rather than a single personalized search. Google ranking is not guaranteed.

## Implementation roadmap — Search Console recovery (27 Dec 2026)

| Phase | Scope and completion gate | Status |
|---|---|---|
| 1 | Audit ten supplied exports; test 74 affected URLs and remaining account/sitemap URLs | Done |
| 2A | Rebuild Slack, monday.com and Vercel at original URLs with official source references, stable canonical, catalogue and sitemap links | Implemented on feature branch |
| 2B | Recover 17 more missing profiles, each with individually verified vendor claims and useful original content | Implemented on feature branch |
| 3 | HTTP regression CI, full crawl of canonical sitemap, remove obsolete links, validate noindex exclusions | Implemented: full sitemap/robots/canonical regression in CI |
| 4 | Improve password managers, appointment scheduling pricing, GitHub tools, e-signature, expense pricing, AI meeting pricing, free CRM; measure query-page pairs before title changes | 7 of 7 implemented; page-filtered query data still needed |
| 5 | University admissions/cutoff guide, finder and stream/course discovery; verified UGC sources and admission caveats only; preserve private data gates | Implemented: cutoff guide, six-stream discovery, finder, catalogue, requirements and international hub |
| 6 | Original how-to content and contextual links; consolidate genuine duplicates | Targeted scope implemented; editorial expansion ongoing |
| 7 | Mobile/desktop accessibility, responsive layout, lab and field performance | Local browser audit and fixes; field data unavailable |
| 8 | Release after explicit approval; recheck 200/canonical/sitemap; Search Console validation of changed URLs | Pending |
| 9 | Weekly 28-day query/country/device comparisons; top-five target, not guaranteed | Ongoing after release |

### Recovery evidence
- Live audit: 20 software profiles return 404, of which Slack, monday.com and Vercel had 24,059 combined impressions. Slack alone had 23,887 impressions and average position 8.84. These are historic visibility figures, not forecast recovered traffic.
- 17 additional 404s: activecampaign, airtable, brevo, calendly, canva, docker, helpscout, intercom, mailchimp, make, microsoft-365, miro, resend, sentry, supabase, webflow, zapier.
- 50 of 67 discovered URLs are already 200, self-canonical and in sitemap. Four duplicate URLs are now self-canonical; both old redirect errors resolve. Account is obsolete 404; sitemap is valid XML, not a search landing page. Do not force-index parameter tools.
- Recovered profiles use documentary research and official sources, not claimed hands-on testing. No fabricated vendor screenshots: existing images remain; new text-first profiles omit screenshot until legitimate source imagery is verified.
- Release gate: no main merge or production deployment without owner approval. Verify CI and production after approval; no claim that Google has reindexed any page.

### Batch 2B recovery implementation
- All 20 formerly missing profile slugs now have original text-first software profiles on `feature/seo-growth`. Each of the 17 new entries references official vendor plan documentation, includes distinct guidance and has canonical catalogue/sitemap coverage and at least one contextual comparison backlink.
- Verified vendor information is documentary, not hands-on evaluation. Limits and plan terms may change. No invented product screenshots or testimonials. Do not claim Google recovery before publication and recrawl.
- The HTTP regression suite now covers all 20 recovered routes, their catalogue and sitemap entries, relevant comparison backlinks, the four canonical repairs, the cutoff guide and a genuine 404 control.

### Phase 4A — high-potential software search content
- Prioritized existing URL performance (8 Oct–25 Dec): password managers 417 impressions, position 12.76; appointment scheduling pricing 328, position 14.66; GitHub tools 200, position 20. Query exports independently include relevant family-password-manager queries, appointment scheduling pricing and GitHub plans/tools, but cannot prove query-to-page relationships without filtered exports.
- Password managers: distinguish personal, household and business vaults, add official family plan references, remove unsupported qualitative ranking and unverified business prices, add direct answer.
- Appointment pricing: recheck Calendly, Cal.com and Acuity official pricing; correct Acuity Premium from $49/$61 to $55/$69 (annual equivalent/monthly) and add transparent 1/5/10-host cost examples; contextual Calendly profile link.
- GitHub tools: distinguish GitHub-specific CLI, Actions and Dependabot from hosting alternatives; official plan, billing and dependency documentation, direct answer, feature and usage caveats.
- Preserve URLs and canonical tags; accurate last-modified dates; regression checks for 3 optimized routes and visible content. No fabricated benchmarks or guaranteed ranking. Remaining: e-signature, expense pricing, AI meeting pricing and free CRM. Compare page-filtered query/country/device exports after approved production release.

## Final implementation batch — 27 December 2026

- All seven priority software articles now answer their primary search intent, preserve existing routes and self-canonicals, and link official sources. E-signature distinguishes free sending from recipient signing; expense pricing uses comparable software subscriptions; meeting assistants compare paid-seat examples, limits and privacy; free CRM distinguishes documented no-card signup from free plans whose card policy is unverified. Research is documentary, not a claim of personal testing.
- A new indexable six-stream A/L degree-discovery guide uses the UGC 2025/2026 handbook and admission notice. It links to the finder, subject conditions, directory and historical cutoff guide. The Sri Lanka hub, course directory, requirements, finder, admissions guide, cutoff guide and international hub have contextual links or intent improvements. No private cutoff values are released, and historical thresholds remain distinct from statistical admission probabilities.
- Build sitemap includes only canonical public routes. Expanded production HTTP suite crawls **every** sitemap URL in batches of eight; checks 200, self-canonical, absence of noindex, uniqueness, correct origin, no query URLs, robots sitemap, and intentional private/workspace exclusions. The regression also checks all seven optimized articles and degree-guide links. Final local results: 210 sitemap URLs and 30 University HTTP routes passed; static internal links, TypeScript, production compilation and lint passed (two existing image warnings).
- Browser audit covers 14 representative routes at 390 and 1440 px using local Chromium and axe WCAG 2.0/2.1 A/AA. Corrected shared comparison-text contrast, link differentiation and keyboard focus of horizontal comparison tables; reserved main-content viewport height to prevent the footer flashing above streamed content. Final sample: 28/28 page/viewports, one H1 each, no document horizontal overflow, zero automated WCAG A/AA violations, measured CLS 0 and maximum sampled LCP 608 ms. Default and enabled cutoff-preview HTTP guards both passed. This is a sampled automated audit, not full WCAG conformance. Third-party requests were blocked and lab timings do not represent real user Core Web Vitals.

## Release and growth operations (after explicit approval)

1. Check feature branch CI and preview; merge only with owner approval. Confirm the canonical production origin, sitemap, robots and key URLs against production. Keep private cutoff gates unchanged.
2. In Search Console property for the canonical domain, submit /sitemap.xml if not already submitted. Inspect the recovered profile URLs, seven optimized guides and new degree-discovery URL; request indexing for changed canonical pages, paced within the tool's quota. Do not submit personal or noindex URLs. Track actual crawl/index state; indexing is not guaranteed.
3. Export 28-day query/page performance with country and device dimensions, then review weekly: clicks, impressions, CTR, average position, indexed priority URLs, coverage categories, mobile/desktop field CWV. Compare against the recorded 8 Oct–25 Dec baseline with equivalent windows before asserting improvement. Prioritize pages in positions 6–20 with meaningful impressions.
4. Update high-performing guides only when facts change; verify source freshness against official providers and UGC cycles. Extend local-language and international content only when the complete content is useful, original and sourced. Do not invent acceptance rates, mass-produce near-duplicate pages, or index private information.
5. Build genuine visibility with relevant educators, communities and authoritative publications through useful original materials; no link buying, manufactured reviews, or ranking guarantees. These are continuing operational tasks and require real published content and search-engine recrawling, not code changes alone.

**Release status:** implementation on the SEO feature branch only. Production deployment, Search Console submission, real-user performance data, backlink acquisition, and ranking movement are not claimed as complete.
