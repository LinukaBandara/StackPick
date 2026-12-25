"use client";

import Link from "next/link";
import SoftwareLogo from "@/components/SoftwareLogo";
import type { ReactNode } from "react";

const RELATED_GUIDES: Record<string, { href: string; title: string }[]> = {
  "crm-software": [
    { href: "/best/crm-for-freelancers", title: "CRM for freelancers" },
    { href: "/best/crm-for-small-businesses", title: "CRM for small businesses" },
    { href: "/best/free-crm-software", title: "Best free CRM software" },
    { href: "/best/crm-software-pricing", title: "CRM software pricing for small teams" },
  ],
  "invoicing-software": [
    { href: "/best/free-invoicing-software", title: "Best free invoicing software" },
    { href: "/best/invoicing-for-small-businesses", title: "Invoicing for small businesses" },
    { href: "/best/zoho-invoice-vs-wave", title: "Zoho Invoice vs Wave" },
  ],
  "accounting-software": [
    { href: "/best/accounting-for-freelancers", title: "Accounting for freelancers" },
    { href: "/best/free-accounting-software", title: "Free accounting software" },
    { href: "/best/quickbooks-vs-xero", title: "QuickBooks vs Xero" },
  ],
  "project-management-software": [
    { href: "/best/project-management-for-freelancers", title: "Project management for freelancers" },
    { href: "/best/free-project-management-software", title: "Free project management software" },
    { href: "/best/trello-vs-asana", title: "Trello vs Asana" },
  ],
  "email-marketing-software": [
    { href: "/best/mailchimp-alternatives", title: "Mailchimp alternatives" },
    { href: "/best/mailchimp-vs-brevo", title: "Mailchimp vs Brevo" },
    { href: "/best/mailchimp-vs-mailerlite", title: "Mailchimp vs MailerLite" },
  ],
};

export interface ComparisonTool {
  name: string;
  bestFor: string;
  freeOption: string;
  tradeoff: string;
  url: string;
}

export type ComparisonFaq = {
  question: string;
  answer: string;
};

export interface ComparisonArticleProps {
  title: string;
  slug: string;
  intro: string;
  pricingNote?: string;
  tools: ComparisonTool[];
  bottomLine: string;
  faqs?: ComparisonFaq[];
  children?: ReactNode;
}

export default function ComparisonArticle({
  title,
  slug,
  intro,
  pricingNote,
  tools,
  bottomLine,
  faqs = [],
  children,
}: ComparisonArticleProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://stackpick.tech";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        description: intro,
        url: `${siteUrl}/best/${slug}`,
        author: { "@type": "Organization", name: "StackPick Editorial", url: siteUrl },
        publisher: { "@type": "Organization", name: "StackPick", url: siteUrl },
        isAccessibleForFree: true,
      },
      {
        "@type": "ItemList",
        name: title,
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: tool.name,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web, macOS, Windows, iOS, Android",
            description: tool.bestFor,
          },
        })),
      },
    ],
  };

  const faqJsonLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }
      : null;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <article className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}

      {/* Header & Meta */}
      <header className="bg-white border-b border-black/[0.06]">
        <div className="sp-container py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-xs text-[#6e6e73]">
            <Link href="/" className="hover:text-[#004bb5]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/best" className="hover:text-[#004bb5]">Comparisons</Link>
            <span className="mx-2">/</span>
            <span className="text-[#1d1d1f] font-medium">{title}</span>
          </nav>

          <p className="sp-eyebrow mt-8 uppercase tracking-wider text-xs">Software comparison</p>
          <h1 className="sp-title mt-3 max-w-4xl text-[#1d1d1f]">{title}</h1>
          <p className="mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-[#6e6e73]">{intro}</p>
          <p className="mt-5 text-xs text-[#86868b]">Independent research · Verify current pricing with each provider</p>
        </div>
      </header>

      {/* Sticky Table of Contents Pill Bar */}
      <div className="sticky top-14 z-30 border-b border-black/[0.06] bg-white/90 backdrop-blur-md">
        <div className="sp-container flex items-center gap-2 overflow-x-auto py-2.5 scrollbar-none text-xs">
          <span className="text-[#86868b] font-medium shrink-0 pr-1">Jump to:</span>
          <button
            onClick={() => scrollToSection("glance")}
            className="shrink-0 rounded-full bg-[#f5f5f7] px-3 py-1 font-medium text-[#1d1d1f] hover:bg-[#e5e5ea] transition"
          >
            Overview
          </button>
          {tools.map((tool, idx) => (
            <button
              key={tool.name}
              onClick={() => scrollToSection(`tool-${idx}`)}
              className="shrink-0 rounded-full bg-[#f5f5f7] px-3 py-1 font-medium text-[#1d1d1f] hover:bg-[#e5e5ea] transition"
            >
              {tool.name}
            </button>
          ))}
          <button
            onClick={() => scrollToSection("verdict")}
            className="shrink-0 rounded-full bg-[#f5f5f7] px-3 py-1 font-medium text-[#1d1d1f] hover:bg-[#e5e5ea] transition"
          >
            The Bottom Line
          </button>
        </div>
      </div>

      {/* At a glance Matrix */}
      <section id="glance" className="bg-[#f5f5f7] py-14 sm:py-20 scroll-mt-28">
        <div className="sp-container">
          {pricingNote && (
            <div className="mb-14 rounded-[24px] bg-white border border-[#d2d2d7] p-6 sm:p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#004bb5]">Pricing reality</p>
              <p className="mt-2.5 max-w-4xl text-base leading-relaxed text-[#1d1d1f]">{pricingNote}</p>
            </div>
          )}

          <div>
            <p className="sp-eyebrow">At a glance</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#1d1d1f]">Which one fits?</h2>

            <div className="mt-6 overflow-hidden rounded-[24px] border border-[#d2d2d7] bg-white shadow-sm">
              <div className="hidden grid-cols-[1.2fr_1fr_1.2fr_130px] border-b border-black/[0.08] bg-[#f5f5f7]/60 px-6 py-3.5 text-xs font-semibold text-[#6e6e73] sm:grid">
                <span>Tool</span>
                <span>Best for</span>
                <span>Free option</span>
                <span className="text-right">Official link</span>
              </div>
              {tools.map((tool, index) => (
                <div
                  key={tool.name}
                  className="grid gap-3 border-b border-black/[0.06] px-6 py-5 last:border-0 sm:grid-cols-[1.2fr_1fr_1.2fr_130px] sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-[#86868b]">{String(index + 1).padStart(2, "0")}</span>
                    <SoftwareLogo name={tool.name} url={tool.url} size="small" />
                    <span className="text-base font-semibold text-[#1d1d1f]">{tool.name}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#6e6e73]">
                    <span className="font-semibold text-[#1d1d1f] sm:hidden">Best for: </span>
                    {tool.bestFor}
                  </p>
                  <p className="text-xs sm:text-sm text-[#6e6e73]">
                    <span className="font-semibold text-[#1d1d1f] sm:hidden">Free: </span>
                    {tool.freeOption}
                  </p>
                  <div className="sm:text-right">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-full bg-[#004bb5] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#00388c]"
                    >
                      Official site ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Reviews */}
      <section className="bg-white py-16 sm:py-24">
        <div className="sp-container">
          <p className="sp-eyebrow">Detailed review</p>
          <h2 className="sp-title mt-3 max-w-4xl">What to know before you choose.</h2>

          <div className="mt-12 space-y-8">
            {tools.map((tool, index) => (
              <section
                id={`tool-${index}`}
                key={tool.name}
                className="scroll-mt-32 rounded-[28px] border border-[#d2d2d7] bg-white p-6 sm:p-10 transition-all duration-200 hover:shadow-md"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <SoftwareLogo name={tool.name} url={tool.url} />
                      <div>
                        <span className="text-xs font-bold text-[#004bb5]">OPTION {String(index + 1).padStart(2, "0")}</span>
                        <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#1d1d1f]">{tool.name}</h3>
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-[#6e6e73]">Best for {tool.bestFor}</p>
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#004bb5] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#00388c] shrink-0"
                  >
                    Open official site ↗
                  </a>
                </div>

                <div className="mt-8 grid gap-6 border-t border-black/[0.08] pt-8 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#f5f5f7] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1d1d1f]">Free plan and limits</p>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#48484a]">{tool.freeOption}</p>
                  </div>

                  <div className="rounded-2xl bg-[#f5f5f7] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1d1d1f]">The Trade-off</p>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#6e6e73]">{tool.tradeoff}</p>
                  </div>
                </div>
              </section>
            ))}
          </div>

          {children && <div className="mt-14 space-y-8">{children}</div>}
        </div>
      </section>

      {/* Final Verdict Section */}
      <section id="verdict" className="bg-black text-white scroll-mt-28 py-20 sm:py-28">
        <div className="sp-container">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#86868b]">StackPick verdict</p>
          <h2 className="mt-3 max-w-4xl text-3xl sm:text-5xl font-bold tracking-tight text-white">The bottom line.</h2>
          <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-[#a1a1a6]">{bottomLine}</p>
        </div>
      </section>

      {faqs.length > 0 ? (
        <section id="faq" className="bg-white border-t border-black/[0.06]">
          <div className="sp-container py-14 sm:py-16">
            <p className="sp-eyebrow">Common questions</p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#1d1d1f]">FAQ</h2>
            <div className="mt-8 divide-y divide-black/[0.06] border-y border-black/[0.06]">
              {faqs.map((faq) => (
                <div key={faq.question} className="py-5">
                  <h3 className="text-base font-semibold text-[#1d1d1f]">{faq.question}</h3>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-[#6e6e73]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related guides: contextual internal links to adjacent search intents */}
      {RELATED_GUIDES[slug] && (
        <section className="bg-[#f5f5f7] border-t border-black/[0.06]">
          <div className="sp-container py-14 sm:py-16">
            <p className="sp-eyebrow">Keep exploring</p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#1d1d1f]">Related software guides</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6e6e73]">Explore closely related comparisons and practical guides to narrow your shortlist.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {RELATED_GUIDES[slug].filter((guide) => guide.href !== `/best/${slug}`).map((guide) => (
                <Link key={guide.href} href={guide.href} className="group rounded-2xl border border-[#d2d2d7] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
                  <span className="text-sm font-semibold text-[#1d1d1f]">{guide.title}</span>
                  <span className="mt-3 block text-xs font-semibold text-[#004bb5] group-hover:underline">Read guide →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Affiliate disclosure footer */}
      <div className="sp-container py-8">
        <p className="text-xs leading-6 text-[#86868b]">
          The provider links on this page currently go directly to the vendors. If StackPick adds affiliate links in the future, we will clearly disclose them. Read our{" "}
          <Link href="/affiliate-disclosure" className="text-[#004bb5] hover:underline">
            affiliate disclosure
          </Link>{" "}
          for details.
        </p>
      </div>
    </article>
  );
}
