import { compareHistoricalScore, parseScore } from "./historical-comparison.ts";

export type HistoryEntry = { year: string; value: string; confirmed: boolean };
export function summarizeHistory(score: string, entries: HistoryEntry[], availableYears: readonly string[]) {
  if (parseScore(score) === null || entries.length < 2 || entries.length > 5 ||
      new Set(entries.map(e=>e.year)).size !== entries.length ||
      entries.some(e=>!availableYears.includes(e.year) || !e.confirmed)) return null;
  const rows = entries.map(e=>({year:e.year, value:e.value.trim().toUpperCase(), ...compareHistoricalScore(score,e.value)}));
  if(rows.some(r=>r.status==="invalid")) return null;
  return rows.sort((a,b)=>b.year.localeCompare(a.year));
}
