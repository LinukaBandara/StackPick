// Compares user-entered values only; never imports the unreviewed cutoff dataset.
export function parseScore(raw:string):number|null {
  const value=raw.trim();
  if(!/^[+-]?\d{1,2}(?:\.\d{1,4})?$/.test(value)) return null;
  const negative=value.startsWith("-");
  const [whole,fraction=""]=value.replace(/^[+-]/,"").split(".");
  const scaled=Number(whole)*10000+Number(fraction.padEnd(4,"0"));
  return negative?-scaled:scaled;
}
export function compareHistoricalScore(score:string,cutoff:string) {
  const a=parseScore(score), b=parseScore(cutoff);
  if(a===null)return {status:"invalid" as const};
  if(cutoff.trim().toUpperCase()==="NQC")return {status:"nqc" as const};
  if(b===null)return {status:"invalid" as const};
  return {status:a===b?"equal" as const:a>b?"above" as const:"below" as const, difference:(a-b)/10000};
}
