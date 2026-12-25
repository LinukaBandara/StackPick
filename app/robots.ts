import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://stackpick.tech";

const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Bytespider",
  "CCBot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Cutoff explorer stays gated until independent review + rights clearance
        disallow: ["/university/sri-lanka/cutoffs", "/university/sri-lanka/cutoffs/"],
      },
      ...AI_CRAWLERS.map((agent) => ({
        userAgent: agent,
        allow: "/",
        disallow: ["/university/sri-lanka/cutoffs", "/university/sri-lanka/cutoffs/"],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
