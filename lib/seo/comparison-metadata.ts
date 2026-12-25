import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://stackpick.tech";

export type ComparisonMetadataInput = {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
};

/**
 * Shared metadata helper for /best/* comparison pillars.
 * Keeps title/description/canonical/Open Graph consistent and keyword-rich
 * without inventing claims beyond the page content.
 */
export function buildComparisonMetadata({
  path,
  title,
  description,
  keywords = [],
}: ComparisonMetadataInput): Metadata {
  const url = path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: { canonical: path.startsWith("/") ? path : `/${path}` },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: "StackPick",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: { index: true, follow: true },
  };
}
