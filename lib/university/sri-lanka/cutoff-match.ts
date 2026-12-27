import {cutoffState,compareCutoff,type CutoffRecord} from "./cutoff-preview.ts";
import {parseScore} from "./historical-comparison.ts";

export type MatchInput={district:string;score:string;interest:string};
export type MatchCard={id:string;course:string;university:string;aptitudeTest:boolean;allIslandMerit:boolean};
export type MatchResult={total:number;numeric:number;matched:number;nqc:number;missing:number;percentage:number|null;examples:MatchCard[];belowExamples:MatchCard[];unavailableExamples:MatchCard[]};
export function validateMatchInput(input:unknown,districts:readonly string[]):MatchInput|null{
 if(!input||typeof input!=="object"||Array.isArray(input))return null;
 const v=input as Record<string,unknown>;
 if(Object.keys(v).some(k=>!["district","score","interest"].includes(k))||typeof v.district!=="string"||!districts.includes(v.district)||typeof v.score!=="string"||v.score.length>12||parseScore(v.score)===null||typeof v.interest!=="string"||v.interest.length>80)return null;
 return {district:v.district,score:v.score,interest:v.interest.trim()};
}
export function matchCutoffs(records:readonly CutoffRecord[],input:MatchInput):MatchResult{
 const search=input.interest.toLowerCase();
 const rows=records.filter(r=>!search||(r.course+" "+r.university).toLowerCase().includes(search));
 let numeric=0,matched=0,nqc=0,missing=0;
 const examples:MatchCard[]=[],belowExamples:MatchCard[]=[],unavailableExamples:MatchCard[]=[];
 const project=(record:CutoffRecord):MatchCard=>({id:record.id,course:record.course,university:record.university,aptitudeTest:record.aptitudeTest,allIslandMerit:record.allIslandMerit});
 for(const record of rows){
  const state=cutoffState(record,input.district);
  if(state.kind==="nqc"){nqc++;unavailableExamples.push(project(record));continue;}
  if(state.kind!=="numeric"||typeof state.value!=="number"){missing++;unavailableExamples.push(project(record));continue;}
  numeric++;
  const comparison=compareCutoff(input.score,state.value);
  if(comparison&&comparison.difference>=0){
   matched++;
   examples.push(project(record));
  }else belowExamples.push(project(record));
 }
 const sample=(cards:MatchCard[])=>cards.sort((a,b)=>a.course.localeCompare(b.course)||a.university.localeCompare(b.university)).slice(0,12);
 return {total:rows.length,numeric,matched,nqc,missing,percentage:numeric?Math.round(matched/numeric*1000)/10:null,examples:sample(examples),belowExamples:sample(belowExamples),unavailableExamples:sample(unavailableExamples)};
}
