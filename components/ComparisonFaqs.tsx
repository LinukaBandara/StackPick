/**
 * FAQ block + FAQPage JSON-LD for comparison pages.
 * Prefer this until ComparisonArticle natively accepts a faqs prop in all deploys.
 */

export type ComparisonFaqItem = {
  question: string;
  answer: string;
};

export default function ComparisonFaqs({
  faqs,
  pagePath,
}: {
  faqs: ComparisonFaqItem[];
  /** e.g. /best/crm-software */
  pagePath: string;
}) {
  if (!faqs.length) return null;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://stackpick.tech";
  const faqJsonLd = {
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
    url: `${siteUrl}${pagePath}`,
  };

  return (
    <section id="faq" className="bg-white border-t border-black/[0.06]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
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
  );
}
