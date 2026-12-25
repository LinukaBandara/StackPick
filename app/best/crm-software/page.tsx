import type { Metadata } from "next";
import Link from "next/link";
import ComparisonArticle from "@/components/ComparisonArticle";
import ComparisonFaqs from "@/components/ComparisonFaqs";
import SoftwareLogo from "@/components/SoftwareLogo";
import { buildComparisonMetadata } from "@/lib/seo/comparison-metadata";

export const metadata: Metadata = buildComparisonMetadata({
  path: "/best/crm-software",
  title: "Best CRM Software for Freelancers & Small Teams (2026)",
  description:
    "Honest 2026 CRM comparison for freelancers and small teams — HubSpot, Pipedrive, Zoho CRM, and Notion. Free tiers, limits, and real trade-offs.",
  keywords: [
    "best CRM for freelancers",
    "CRM for small teams",
    "HubSpot vs Pipedrive",
    "free CRM software",
    "Zoho CRM small business",
  ],
});

const CRM_PROFILES = [
  {
    name: "HubSpot CRM",
    url: "https://www.hubspot.com/products/crm",
    href: "/software/hubspot-crm",
    note: "Free starting point and connected customer tools",
  },
  {
    name: "Pipedrive",
    url: "https://www.pipedrive.com/",
    href: "/software/pipedrive",
    note: "Visual, sales-first pipeline management",
  },
  {
    name: "Zoho CRM",
    url: "https://www.zoho.com/crm/",
    href: "/software/zoho-crm",
    note: "Configurable CRM within a wider business suite",
  },
];

const FAQS = [
  {
    question: "Do freelancers actually need a CRM?",
    answer:
      "Not always. If you have a short list of repeat clients and never miss follow-ups, a spreadsheet can be enough. A CRM becomes useful when leads arrive from several channels, proposals need tracking, or more than one person handles customer conversations.",
  },
  {
    question: "What is the best free CRM for freelancers in 2026?",
    answer:
      "HubSpot’s free CRM is the most common starting point because contact management and basic email tracking are available without a time-limited trial. Always confirm current free-tier limits for contacts, users, and automation before relying on it.",
  },
  {
    question: "HubSpot vs Pipedrive — which should a solo seller pick?",
    answer:
      "Choose HubSpot if you want a capable free tier and room to grow into marketing tools. Choose Pipedrive if you actively sell and prefer a visual pipeline as the centre of the workflow, and you are comfortable paying per user.",
  },
  {
    question: "When is Zoho CRM a better fit?",
    answer:
      "Zoho CRM is strongest when you already use other Zoho products (Invoice, Books, Projects). The suite reduces tool sprawl, but the interface can take longer to learn than simpler CRM tools.",
  },
  {
    question: "Can Notion replace a CRM?",
    answer:
      "Notion can work as a lightweight CRM if you already live in it and only need a flexible database. It does not replace mature sales automation, reporting, or pipeline tools out of the box.",
  },
];

export default function CrmSoftwarePage() {
  return (
    <>
      <ComparisonArticle
        title="Best CRM Software for Freelancers & Small Teams"
        slug="crm-software"
        intro="If you have a small list of repeat clients and no missed follow-ups, a well-maintained spreadsheet may be enough. A CRM becomes useful when enquiries arrive from several channels, proposals need follow-up, or more than one person handles customer conversations. This guide compares solo-friendly and small-team options by contact and deal limits, reminders, automation, exportability and the cost of adding users."
        pricingNote="Compare free CRM plans by the limits that affect real work: users, contacts, deal pipelines, email tracking, custom fields, automation, reporting and data export. A free tier may be excellent for one person but unsuitable for a team handoff. Confirm whether the features you need are permanently free or available only during a trial, and calculate the cost at your expected seat count."
        tools={[
          {
            name: "HubSpot CRM",
            bestFor: "Freelancers who want a genuinely capable free tier to start with",
            freeOption: "Free plan covers contact management and basic email tracking with no time limit.",
            tradeoff:
              "The free tier is real, but meaningful automation is gated behind paid HubSpot products. Great for contact tracking; less attractive when automated follow-up becomes the priority.",
            url: "https://www.hubspot.com/products/crm",
          },
          {
            name: "Pipedrive",
            bestFor: "Freelancers and small teams who actively sell and want a visual pipeline",
            freeOption: "No permanent free tier - paid plans are user-based.",
            tradeoff:
              "Built around a visual sales pipeline rather than being an all-in-one marketing suite. That focus is an advantage for deal management, but you need other tools for broader marketing workflows.",
            url: "https://www.pipedrive.com/",
          },
          {
            name: "Zoho CRM",
            bestFor: "Small teams already using other Zoho products",
            freeOption:
              "A limited free edition is available in supported circumstances; verify the current user and feature limits.",
            tradeoff:
              "The connected-suite advantage is strong if you already use Zoho Invoice, Books or Projects. The interface can take longer to learn than simpler CRM options.",
            url: "https://www.zoho.com/crm/",
          },
          {
            name: "Notion as a CRM",
            bestFor: "Freelancers who already live in Notion and want a flexible database",
            freeOption: "Free for personal use, subject to Notion's current plan terms.",
            tradeoff:
              "You get flexibility rather than built-in sales automation. That can be ideal for a simple custom workflow and a time sink if you need a mature CRM without maintaining it yourself.",
            url: "https://www.notion.so/",
          },
        ]}
        bottomLine="Starting from zero and mainly need to stop losing track of leads? HubSpot is the easiest free starting point. Actively selling services and want a visual pipeline? Pipedrive. Already paying for Zoho elsewhere? Zoho CRM can reduce tool sprawl. Already a Notion power user with a simple workflow? You may not need a dedicated CRM yet."
      >
        <section className="bg-white">
          <div className="sp-container py-16 sm:py-20">
            <p className="sp-eyebrow">Workflow check</p>
            <h2 className="sp-title mt-4 max-w-4xl">Choose the CRM around the job, not the feature count.</h2>
            <div className="mt-10 overflow-x-auto rounded-[28px] border border-black/10 bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10">
                    <th className="p-5 font-semibold">Priority</th>
                    <th className="p-5 font-semibold">Start with</th>
                    <th className="p-5 font-semibold">Why</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-black/10">
                    <td className="p-5 text-[#6e6e73]">Simple contact tracking</td>
                    <td className="p-5 font-medium">HubSpot</td>
                    <td className="p-5 text-[#6e6e73]">Low-friction starting point.</td>
                  </tr>
                  <tr className="border-b border-black/10">
                    <td className="p-5 text-[#6e6e73]">Visual sales pipeline</td>
                    <td className="p-5 font-medium">Pipedrive</td>
                    <td className="p-5 text-[#6e6e73]">Built around deal stages.</td>
                  </tr>
                  <tr className="border-b border-black/10">
                    <td className="p-5 text-[#6e6e73]">Broader business suite</td>
                    <td className="p-5 font-medium">Zoho CRM</td>
                    <td className="p-5 text-[#6e6e73]">Strong fit with other Zoho products.</td>
                  </tr>
                  <tr>
                    <td className="p-5 text-[#6e6e73]">Flexible custom database</td>
                    <td className="p-5 font-medium">Notion</td>
                    <td className="p-5 text-[#6e6e73]">Maximum flexibility, less automation.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h3 className="mt-12 text-2xl font-semibold tracking-tight">Before moving your contacts</h3>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[#6e6e73]">
              Check export options, user permissions, email and calendar connections, duplicate handling,
              and what happens when the free tier is no longer enough. A one-person service business
              usually benefits more from a CRM that takes less than an hour to configure than from a
              platform whose advanced features will never be used.
            </p>
            <div className="mt-10 rounded-[24px] border border-black/10 bg-[#f5f5f7] p-6 sm:p-8">
              <p className="sp-eyebrow">Product profiles</p>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#1d1d1f]">
                See the tools before you choose.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6e6e73]">
                Open a dedicated profile for vendor-published interface imagery, plan details, strengths,
                trade-offs and official pricing.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {CRM_PROFILES.map((profile) => (
                  <Link
                    key={profile.href}
                    href={profile.href}
                    className="group rounded-2xl border border-black/10 bg-white p-4 transition hover:border-[#001D39]/35 hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <SoftwareLogo name={profile.name} url={profile.url} size="small" />
                      <span className="text-sm font-semibold text-[#1d1d1f]">{profile.name}</span>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-[#6e6e73]">{profile.note}</p>
                    <span className="mt-4 inline-flex text-xs font-semibold text-[#001D39] group-hover:underline">
                      View profile →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ComparisonArticle>
      <ComparisonFaqs faqs={FAQS} pagePath="/best/crm-software" />
    </>
  );
}
