# StackPick comparison SEO priority (2026-12-25)

Main commercial focus: freelancers and small teams. University SEO stays secondary until product gates close.

## Indexing rules

| Surface | Index |
|---------|-------|
| `/best/*` comparisons | Yes |
| `/software/*` profiles | Yes |
| `/university/sri-lanka` landing, courses, universities, requirements | Yes (guidance) |
| `/university/sri-lanka/cutoffs` | **No** (robots disallow + notFound) |

## Cluster priorities (work in this order)

### P0 — Money pages
1. CRM: `/best/crm-software`, freelancers, small businesses, free, pricing, HubSpot vs Pipedrive
2. Invoicing: `/best/invoicing-software`, freelancers, free, Zoho Invoice vs Wave
3. Accounting: `/best/accounting-software`, freelancers, free, QuickBooks vs Xero

### P1 — High intent support
- Project management (free + freelancers + Trello/Asana/ClickUp)
- Email marketing (Mailchimp alternatives + vs pages)
- Website builders + hosting

### P2 — AI / automation
- AI tools for freelancers / small businesses
- n8n vs Make vs Zapier
- AI meeting assistants

## On-page checklist per pillar

- [ ] Title with audience + year
- [ ] Meta description ≤ ~155 chars, benefit + honesty angle
- [ ] Canonical
- [ ] Open Graph + Twitter
- [ ] Article + ItemList JSON-LD (ComparisonArticle)
- [ ] 4–6 FAQ pairs + FAQPage schema
- [ ] Internal links up to pillar and across cluster
- [ ] Related guides block populated for the slug
- [ ] `lastModified` in sitemap when content meaningfully updates

## Technical helpers added

- `lib/seo/comparison-metadata.ts` — metadata + FAQ JSON-LD builders
- `ComparisonArticle` optional `faqs` prop
- `robots.ts` disallows cutoff routes

## Measurement

Track in Search Console by cluster:
- Impressions / CTR on P0 titles
- Pages with position 8–20 (title rewrite candidates)
- Internal links from related guides
