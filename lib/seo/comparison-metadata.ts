import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://stackpick.tech";

export type ComparisonFaq = {
  question: string;
  answer: string;
};

export type ComparisonSeoInput = {
  /** Path without domain, e.g. /best/crm-software */
  path: string;
  /** Full title including year when commercial */
  title: string;
  description: string;
  /** Optional OG title override */
  ogTitle?: string;
  keywords?: string[];
};

/** Consistent metadata for /best/* comparison pages */
export function buildComparisonMetadata(input: ComparisonSeoInput): Metadata {
  const url = input.path.startsWith("/") ? input.path : `/${input.path}`;
  const absolute = `${SITE_URL}${url}`;
  const ogTitle = input.ogTitle || input.title;

  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: url },
    keywords: input.keywords,
    openGraph: {
      type: "article",
      siteName: "StackPick",
      title: ogTitle,
      description: input.description,
      url: absolute,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "StackPick — Software, without the noise",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: input.description,
    },
    robots: { index: true, follow: true },
  };
}

export function buildFaqJsonLd(faqs: ComparisonFaq[], pageUrl: string) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
    url: pageUrl,
  };
}

/** Title patterns that tend to perform for commercial software queries */
export const seoTitle = {
  best: (category: string, audience: string, year = 2026) =>
    `Best ${category} for ${audience} (${year})`,
  vs: (a: string, b: string, audience: string) =>
    `${a} vs ${b}: Which Is Better for ${audience}?`,
  free: (category: string, year = 2026) => `Best Free ${category} (${year})`,
  pricing: (category: string, audience: string, year = 2026) =>
    `${category} Pricing for ${audience} (${year})`,
  alternatives: (tool: string, audience: string, year = 2026) =>
    `Best ${tool} Alternatives for ${audience} (${year})`,
};
