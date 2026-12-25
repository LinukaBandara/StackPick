import type { EligibilityResult, EligibilityOutcome } from "@/lib/university/sri-lanka/course-eligibility";

const toneStyles: Record<
  EligibilityOutcome,
  { badge: string; border: string; label: string }
> = {
  meets_requirements: {
    badge: "bg-emerald-50 text-emerald-900",
    border: "border-emerald-200",
    label: "Meets recorded requirements",
  },
  does_not_meet: {
    badge: "bg-amber-50 text-amber-950",
    border: "border-amber-200",
    label: "Does not meet recorded requirements",
  },
  more_information_needed: {
    badge: "bg-amber-50 text-amber-950",
    border: "border-amber-200",
    label: "More information needed",
  },
  not_yet_supported: {
    badge: "bg-[#F5F5F7] text-[#6E6E73]",
    border: "border-[#D2D2D7]",
    label: "Not yet supported",
  },
};

export default function EligibilityResultCard({ result }: { result: EligibilityResult }) {
  const tone = toneStyles[result.outcome];

  return (
    <section
      className={`rounded-[22px] border ${tone.border} bg-white p-5 sm:p-6`}
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${tone.badge}`}>
          {tone.label}
        </span>
        <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[11px] font-semibold text-[#6E6E73]">
          Guidance only · not an official UGC decision
        </span>
      </div>

      <p className="mt-4 text-base leading-7 text-[#1D1D1F]">{result.summary}</p>

      {result.reasons.length > 0 ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[#6E6E73]">
          {result.reasons.map((reason, index) => (
            <li key={reason.code + index}>{reason.message}</li>
          ))}
        </ul>
      ) : null}

      {result.ruleRef ? (
        <p className="mt-4 text-xs leading-5 text-[#86868B]">
          Rule reference: {result.ruleRef.officialCourseTitle} · {result.ruleRef.institutionName} ·
          Uni-Code {result.ruleRef.uniCode} · cycle {result.ruleRef.admissionYear}
          {result.ruleRef.sourceUrl ? (
            <>
              {" · "}
              <a
                href={result.ruleRef.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#001D39] underline"
              >
                Source (page {result.ruleRef.sourcePage})
              </a>
            </>
          ) : null}
        </p>
      ) : null}

      {result.doesNotGuaranteeAdmission ? (
        <p className="mt-4 border-t border-[#E5E5E7] pt-4 text-xs leading-5 text-[#6E6E73]">
          Meeting recorded minimum conditions does not guarantee admission, selection, or registration.
          Always confirm against the current UGC handbook and notices.
        </p>
      ) : null}
    </section>
  );
}
