/**
 * Global country registry for StackPick University.
 * Coverage is honest: only Sri Lanka has implemented directory routes.
 * Other countries are roadmap entries — not published admissions tools.
 */

export type CountryCoverageStatus =
  | "not_started"
  | "researching"
  | "data_collected"
  | "source_verified"
  | "implemented"
  | "tested"
  | "published"
  | "blocked";

export type UniversityCountry = {
  code: string;
  name: string;
  slug: string;
  region: string;
  status: CountryCoverageStatus;
  href: string | null;
  summary: string;
  gaps: string[];
};

export const UNIVERSITY_COUNTRIES: UniversityCountry[] = [
  {
    code: "LK",
    name: "Sri Lanka",
    slug: "sri-lanka",
    region: "South Asia",
    status: "implemented",
    href: "/university/sri-lanka",
    summary:
      "Flagship country: UGC state HEI directory, course–institution identity pairs, minimum eligibility checker, provisional faculty guidance. Course-specific rules and historical cut-offs remain gated.",
    gaps: [
      "Verified Uni-Code course rules (registry empty by design)",
      "Human review of 6,500 cutoff cells outstanding",
      "Publication/reuse rights for cutoff explorer",
      "Scholarships listed only after official source verification",
    ],
  },
  {
    code: "GB",
    name: "United Kingdom",
    slug: "united-kingdom",
    region: "Europe",
    status: "not_started",
    href: null,
    summary: "Planned: UCAS and direct application routes with official sources only.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "AU",
    name: "Australia",
    slug: "australia",
    region: "Oceania",
    status: "not_started",
    href: null,
    summary: "Planned: state admissions centres and direct university applications.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "CA",
    name: "Canada",
    slug: "canada",
    region: "North America",
    status: "not_started",
    href: null,
    summary: "Planned: provincial systems and institution-specific admissions.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "US",
    name: "United States",
    slug: "united-states",
    region: "North America",
    status: "not_started",
    href: null,
    summary: "Planned: Common App and institutional routes where verified.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "IN",
    name: "India",
    slug: "india",
    region: "South Asia",
    status: "not_started",
    href: null,
    summary: "Planned: national and state admissions systems with official sources.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "SG",
    name: "Singapore",
    slug: "singapore",
    region: "Southeast Asia",
    status: "not_started",
    href: null,
    summary: "Planned: university-specific admissions from official pages.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "NZ",
    name: "New Zealand",
    slug: "new-zealand",
    region: "Oceania",
    status: "not_started",
    href: null,
    summary: "Planned after higher-priority markets.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "MY",
    name: "Malaysia",
    slug: "malaysia",
    region: "Southeast Asia",
    status: "not_started",
    href: null,
    summary: "Planned after higher-priority markets.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "DE",
    name: "Germany",
    slug: "germany",
    region: "Europe",
    status: "not_started",
    href: null,
    summary: "Planned: authorised application pathways where verified.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "FR",
    name: "France",
    slug: "france",
    region: "Europe",
    status: "not_started",
    href: null,
    summary: "Planned after higher-priority markets.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "IE",
    name: "Ireland",
    slug: "ireland",
    region: "Europe",
    status: "not_started",
    href: null,
    summary: "Planned after higher-priority markets.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "NL",
    name: "Netherlands",
    slug: "netherlands",
    region: "Europe",
    status: "not_started",
    href: null,
    summary: "Planned after higher-priority markets.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "JP",
    name: "Japan",
    slug: "japan",
    region: "East Asia",
    status: "not_started",
    href: null,
    summary: "Planned after higher-priority markets.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "KR",
    name: "South Korea",
    slug: "south-korea",
    region: "East Asia",
    status: "not_started",
    href: null,
    summary: "Planned after higher-priority markets.",
    gaps: ["No published directory or requirements yet"],
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    slug: "united-arab-emirates",
    region: "Middle East",
    status: "not_started",
    href: null,
    summary: "Planned after higher-priority markets.",
    gaps: ["No published directory or requirements yet"],
  },
];

export function getCountryBySlug(slug: string): UniversityCountry | undefined {
  return UNIVERSITY_COUNTRIES.find((c) => c.slug === slug);
}

export function getPublishedCountries(): UniversityCountry[] {
  return UNIVERSITY_COUNTRIES.filter((c) => c.href !== null);
}

export function getCountryCoverageSummary() {
  const published = UNIVERSITY_COUNTRIES.filter(
    (c) => c.status === "published" || c.status === "implemented"
  );
  return {
    totalTracked: UNIVERSITY_COUNTRIES.length,
    withPublicHub: UNIVERSITY_COUNTRIES.filter((c) => c.href).length,
    implementedOrPublished: published.length,
    notStarted: UNIVERSITY_COUNTRIES.filter((c) => c.status === "not_started").length,
  };
}
