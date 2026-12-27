import { compareHistoricalScore, parseScore } from "./historical-comparison.ts";

export type HistoryEntry = { year: string; value: string; confirmed: boolean };
export function summarizeHistory(score: string, entries: HistoryEntry[], availableYears: readonly string[]) {
  if (parseScore(score) === null || entries.length < 2 || entries.length > availableYears.length ||
      new Set(entries.map(e=>e.year)).size !== entries.length ||
      entries.some(e=>!availableYears.includes(e.year) || !e.confirmed)) return null;
  const rows = entries.map(e=>({year:e.year, value:e.value.trim().toUpperCase(), ...compareHistoricalScore(score,e.value)}));
  if(rows.some(r=>r.status==="invalid")) return null;
  return rows.sort((a,b)=>b.year.localeCompare(a.year));
}


// Descriptive statistics only. The entered observations are not a random sample
// and cannot justify an admission probability or a future cutoff.
export function describeHistory(score:string, entries:HistoryEntry[], availableYears:readonly string[]) {
  const rows=summarizeHistory(score,entries,availableYears);
  if(!rows)return null;
  const numeric=rows.flatMap(row=>{const n=parseScore(row.value);return n===null?[]:[n];}).sort((a,b)=>a-b);
  if(!numeric.length)return {numeric:0,nqc:rows.length,min:null,max:null,median:null};
  const mid=Math.floor(numeric.length/2);
  return {numeric:numeric.length,nqc:rows.length-numeric.length,
    min:numeric[0]/10000,max:numeric[numeric.length-1]/10000,
    median:(numeric.length%2?numeric[mid]:(numeric[mid-1]+numeric[mid])/2)/10000};
}

// Import intentionally carries no verification flags; each entry must be checked.
export function parseHistoryPaste(input:string, availableYears:readonly string[]):HistoryEntry[]|null {
  if(input.length>1024)return null;
  const lines=input.trim().split(/\r?\n/).filter(line=>line.trim());
  if(lines.length<2||lines.length>availableYears.length)return null;
  const entries:HistoryEntry[]=[];
  for(const line of lines){
    const parts=line.split(",");
    if(parts.length!==2)return null;
    const [year,value]=parts.map(part=>part.trim());
    if(!availableYears.includes(year)||entries.some(e=>e.year===year)||
      (value.toUpperCase()!=="NQC"&&parseScore(value)===null))return null;
    entries.push({year,value:value.toUpperCase(),confirmed:false});
  }
  return entries.sort((a,b)=>b.year.localeCompare(a.year));
}
