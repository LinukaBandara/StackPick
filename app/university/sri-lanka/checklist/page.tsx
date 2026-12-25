import Link from "next/link";

export const metadata = {
  title: "Sri Lanka university application checklist",
  description:
    "A practical checklist for UGC undergraduate applications. Document rules stay on the official handbook; StackPick does not invent a document list.",
  alternates: { canonical: "/university/sri-lanka/checklist" },
};

const ITEMS = [
  {
    title: "Read the current handbook",
    body: "Use the UGC Student Handbook for the admission year you are applying in. Older handbooks are historical.",
    href: "https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf",
    external: true,
  },
  {
    title: "Check general minimums",
    body: "Confirm subjects, attempts, and Common General Paper rules before choosing preferences. StackPick's checker is guidance, not a UGC decision.",
    href: "/university/sri-lanka#minimum-check",
    external: false,
  },
  {
    title: "Shortlist courses by name",
    body: "Use the course identity directory to find programme titles and institutions. Course-specific subject rules stay 'not yet verified' until a reviewed Uni-Code rule exists.",
    href: "/university/sri-lanka/courses",
    external: false,
  },
  {
    title: "Note aptitude or practical tests",
    body: "Some identity rows are flagged. Confirm the test, date, and venue on the UGC notice or the university site. A flag is not a booking.",
    href: "/university/sri-lanka/courses",
    external: false,
  },
  {
    title: "Submit only through the official channel",
    body: "StackPick does not submit applications. Follow the handbook and the UGC application notice for dates, preference order, and required documents.",
    href: "https://www.ugc.ac.lk/",
    external: true,
  },
];

export default function ApplicationChecklistPage() {
  return (
    <main className="min-h-screen bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[860px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#6E6E73]">
          <Link href="/university/sri-lanka" className="hover:text-[#001D39]">Sri Lanka</Link>
          <span className="mx-2">/</span>
          <span>Checklist</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">APPLICATION ORIENTATION</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Application checklist</h1>
        <p className="mt-4 text-lg leading-8 text-[#6E6E73]">
          Five steps that point at official instructions. Required documents and deadlines are not copied here, because they change by notice.
        </p>
        <ol className="mt-10 space-y-4">
          {ITEMS.map((item, index) => (
            <li key={item.title} className="rounded-[22px] border border-[#D2D2D7] p-5">
              <p className="text-xs font-semibold text-[#6E6E73]">{String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-7 text-[#6E6E73]">{item.body}</p>
              {item.external ? (
                <a href={item.href} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-semibold text-[#001D39] hover:underline">Open official source ↗</a>
              ) : (
                <Link href={item.href} className="mt-3 inline-flex text-sm font-semibold text-[#001D39] hover:underline">Continue →</Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
