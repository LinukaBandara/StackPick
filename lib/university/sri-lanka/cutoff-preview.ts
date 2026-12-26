import {parseScore} from "./historical-comparison.ts";
export type CutoffRecord={id:string;course:string;university:string;allIslandMerit:boolean;aptitudeTest:boolean;districtCutoffs:Record<string,number|null>;nqcDistricts:string[];sourcePage:number};
export type CutoffFilter={query:string;district:string;institution:string;state:"all"|"numeric"|"nqc"|"at-or-above";sort:"name"|"low"|"high";score:string};
export function cutoffState(record:CutoffRecord,district:string){
 if(!Object.hasOwn(record.districtCutoffs,district))return {kind:"missing" as const};
 const value=record.districtCutoffs[district];
 return value===null ? {kind:record.nqcDistricts.includes(district)?"nqc" as const:"missing" as const}: Number.isFinite(value)?{kind:"numeric" as const,value}: {kind:"missing" as const};
}
export function compareCutoff(score:string,value:number){
 const scaled=parseScore(score);
 if(scaled===null||!Number.isFinite(value))return null;
 const delta=scaled-Math.round(value*10000);
 return {relation:delta===0?"equal" as const:delta>0?"above" as const:"below" as const,difference:delta/10000};
}
export function filterCutoffs(records:CutoffRecord[],f:CutoffFilter){
 const q=f.query.trim().toLowerCase();
 const r=records.filter(c=>{
  if(f.institution!=="all"&&f.institution!==c.university)return false;
  if(q&&!((c.course+" "+c.university).toLowerCase().includes(q)))return false;
  const s=cutoffState(c,f.district);
  if(f.state==="numeric")return s.kind==="numeric";
  if(f.state==="nqc")return s.kind==="nqc";
  if(f.state==="at-or-above")return s.kind==="numeric"&&(compareCutoff(f.score,s.value)?.difference??-Infinity)>=0;
  return true;
 });
 return r.sort((a,b)=>{
  if(f.sort!=="name"){
   const x=cutoffState(a,f.district),y=cutoffState(b,f.district);
   if(x.kind==="numeric"&&y.kind==="numeric")return (f.sort==="low"?x.value-y.value:y.value-x.value)||a.course.localeCompare(b.course)||a.university.localeCompare(b.university);
   if(x.kind==="numeric")return -1;
   if(y.kind==="numeric")return 1;
  }
  return a.course.localeCompare(b.course)||a.university.localeCompare(b.university);
 });
}
// Explicit preview switch, separate from owner approval for public release.
export function cutoffPreviewEnabled(env:Record<string,string|undefined>){
 return env.NODE_ENV==="development"||env.STACKPICK_CUTOFF_PREVIEW==="1";
}
