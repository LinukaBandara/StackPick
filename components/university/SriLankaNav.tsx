"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/university/sri-lanka", label: "Overview", match: (p: string) => p === "/university/sri-lanka" },
  { href: "/university/sri-lanka#minimum-check", label: "Checker", match: () => false },
  { href: "/university/sri-lanka/z-score", label: "Z-score comparison", match: (p: string) => p.startsWith("/university/sri-lanka/z-score") },
  { href: "/university/sri-lanka/sources", label: "Official sources", match: (p: string) => p.startsWith("/university/sri-lanka/sources") },
  { href: "/university/sri-lanka/history", label: "Multi-year comparison", match: (p: string) => p.startsWith("/university/sri-lanka/history") },
  { href: "/university/sri-lanka/languages", label: "සිංහල / தமிழ்", match: (p: string) => p.startsWith("/university/sri-lanka/languages") },
  { href: "/university/sri-lanka/courses", label: "Courses", match: (p: string) => p.startsWith("/university/sri-lanka/courses") },
  { href: "/university/sri-lanka/universities", label: "Universities", match: (p: string) => p.startsWith("/university/sri-lanka/universities") },
  { href: "/university/sri-lanka/shortlist", label: "My shortlist", match: (p: string) => p.startsWith("/university/sri-lanka/shortlist") },
  { href: "/university/sri-lanka/compare", label: "Compare institutions", match: (p: string) => p.startsWith("/university/sri-lanka/compare") },
  { href: "/university/sri-lanka/requirements", label: "A/L subjects", match: (p: string) => p.startsWith("/university/sri-lanka/requirements") },
  { href: "/university/sri-lanka/guide", label: "Guide", match: (p: string) => p.startsWith("/university/sri-lanka/guide") },
  { href: "/university/sri-lanka/scholarships", label: "Scholarships", match: (p: string) => p.startsWith("/university/sri-lanka/scholarships") },
] as const;

export default function SriLankaNav({showCutoffPreview=false}:{showCutoffPreview?:boolean}) {
  const pathname = usePathname() || "";

  return (
    <nav
      aria-label="Sri Lanka university tools"
      className="sticky top-0 z-40 border-b border-[#E5E5E7] bg-white/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1040px] items-center gap-1 overflow-x-auto px-4 py-2.5 sm:px-8">
        <Link
          href="/university"
          className="mr-2 shrink-0 text-xs font-semibold text-[#6E6E73] hover:text-[#001D39]"
        >
          ← University
        </Link>
        {showCutoffPreview&&<Link href="/university/sri-lanka/cutoffs" aria-current={pathname.startsWith("/university/sri-lanka/cutoffs")?"page":undefined} className={`shrink-0 rounded-full px-3 py-3 text-xs font-semibold ${pathname.startsWith("/university/sri-lanka/cutoffs")?"bg-[#0d4c55] text-white":"text-[#1D1D1F]"}`}>Cutoff preview</Link>}
        {ITEMS.map((item) => {
          const active = item.match(pathname);
          return (
            <Link
              key={item.href}
              aria-current={active ? "page" : undefined}
              href={item.href}
              className={`shrink-0 rounded-full px-3 py-3 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001D39] ${
                active
                  ? "bg-[#0d4c55] text-white"
                  : "text-[#1D1D1F] hover:bg-[#F5F5F7]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
