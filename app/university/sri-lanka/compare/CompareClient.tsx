"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Option = {
  id: string;
  name: string;
  abbreviation: string;
  kindLabel: string;
  location: string;
  province: string;
  officialWebsite: string;
  coursePairCount: number;
  aptitudeCount: number;
};

type Props = { options: Option[] };

export default function CompareClient({ options }: Props) {
  const [a, setA] = useState(options[0]?.id ?? "");
  const [b, setB] = useState(options[1]?.id ?? "");
  const [c, setC] = useState("");

  const selected = useMemo(() => {
    const ids = [a, b, c].filter(Boolean);
    const unique = [...new Set(ids)];
    return unique
      .map((id) => options.find((o) => o.id === id))
      .filter((o): o is Option => Boolean(o));
  }, [a, b, c, options]);

  const rows: { label: string; get: (o: Option) => string }[] = [
    { label: "Abbreviation", get: (o) => o.abbreviation },
    { label: "Type", get: (o) => o.kindLabel },
    { label: "Location", get: (o) => o.location },
    { label: "Province", get: (o) => o.province },
    { label: "Course–institution pairs", get: (o) => String(o.coursePairCount) },
    { label: "Aptitude-flagged pairs", get: (o) => String(o.aptitudeCount) },
  ];

  return (
    <div className="mt-10">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { value: a, set: setA, label: "Institution A" },
          { value: b, set: setB, label: "Institution B" },
          { value: c, set: setC, label: "Institution C (optional)" },
        ].map((slot) => (
          <div key={slot.label}>
            <label htmlFor={"compare-"+slot.label.replace(/[^a-z]/gi,"").toLowerCase()} className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
              {slot.label}
            </label>
            <select
              id={"compare-"+slot.label.replace(/[^a-z]/gi,"").toLowerCase()}
              value={slot.value}
              onChange={(e) => slot.set(e.target.value)}
              className="edu-input mt-2"
            >
              <option value="">— Select —</option>
              {options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {selected.length < 2 ? (
        <p className="mt-8 rounded-[20px] border border-dashed border-[#D2D2D7] p-8 text-center text-sm text-[#6E6E73]">
          Select at least two institutions to compare.
        </p>
      ) : (
        <div className="edu-compare-scroll mt-8 overflow-x-auto rounded-[22px] border border-[#D2D2D7]" tabIndex={0} role="region" aria-label="Institution comparison table; scroll horizontally when needed">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E5E7] bg-[#F5F5F7]">
                <th className="px-4 py-3 font-semibold text-[#6E6E73]">Field</th>
                {selected.map((o) => (
                  <th key={o.id} className="px-4 py-3 font-semibold text-[#1D1D1F]">
                    <Link
                      href={`/university/sri-lanka/universities/${o.id}`}
                      className="hover:text-[#001D39] hover:underline"
                    >
                      {o.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-[#E5E5E7]">
                  <td className="px-4 py-3 font-medium text-[#6E6E73]">{row.label}</td>
                  {selected.map((o) => (
                    <td key={o.id} className="px-4 py-3 text-[#1D1D1F]">
                      {row.get(o)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="px-4 py-3 font-medium text-[#6E6E73]">Official website</td>
                {selected.map((o) => (
                  <td key={o.id} className="px-4 py-3">
                    <a
                      href={o.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#001D39] hover:underline"
                    >
                      Visit ↗
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 text-xs leading-6 text-[#6E6E73]">
        Pair counts come from the course identity directory (UGC table names). They are not a full
        prospectus and do not imply eligibility or selection outcomes.
      </p>
    </div>
  );
}
