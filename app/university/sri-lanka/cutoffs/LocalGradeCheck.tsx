"use client";
import {GRADES,gradeCheck,type Grade} from "@/lib/university/sri-lanka/grade-check";
import {matchText,type MatchCopyKey} from "@/lib/university/sri-lanka/match-language";
import {LOCALIZED_RESULTS,type CheckerLanguage} from "@/lib/university/sri-lanka/checker-language";
import type {Answer} from "@/lib/university/sri-lanka/basic-minimums";

export type GradeProfile={grades:Grade[];subjects:string[];approved:Answer;attempts:string;paper:Answer;previous:Answer};
export function emptyGradeProfile():GradeProfile{return {grades:["","",""],subjects:["","",""],approved:"",attempts:"",paper:"",previous:""};}
export default function LocalGradeCheck({profile,onChange,language}:{profile:GradeProfile;onChange:(value:GradeProfile)=>void;language:CheckerLanguage}){
 const t=(key:MatchCopyKey,values?:Record<string,string|number>)=>matchText(language,key,values);
 const {grades,subjects,approved,attempts,paper,previous}=profile;
 const checked=gradeCheck(grades,approved,attempts,paper,previous);
 const result=checked&&(language==="en"?checked:LOCALIZED_RESULTS[language][checked.id]);
 const yesNo=(value:Answer,key:"approved"|"paper"|"previous",id:string,label:string)=><label htmlFor={id} className="block text-sm font-semibold">{label}<select id={id} className="edu-input mt-2" value={value} onChange={e=>onChange({...profile,[key]:e.target.value as Answer,...(key==="paper"?{previous:"" as Answer}:{})})}><option value="">{t("Choose an answer")}</option><option value="yes">{t("Yes")}</option><option value="no">{t("No")}</option><option value="unsure">{t("Not sure")}</option></select></label>;
 return <div className="edu-grade-profile">
  <p className="edu-muted text-sm">{t("Optional. This stays on your device for this session. Subjects and grades do not change the cutoff comparison or establish course eligibility.")}</p>
  <div className="mt-5 grid gap-3">{grades.map((grade,i)=><fieldset className="edu-grade-tile" key={i}>
   <legend className="text-sm font-semibold">{t("Subject {n}",{n:i+1})}</legend>
   <label className="sr-only" htmlFor={"subject-"+i}>{t("Subject {n} name (optional)",{n:i+1})}</label>
   <input id={"subject-"+i} className="edu-input" placeholder={t("Subject name (optional)")} maxLength={48} autoComplete="off" value={subjects[i]} onChange={e=>onChange({...profile,subjects:subjects.map((s,j)=>j===i?e.target.value:s)})}/>
   <div className="mt-3 edu-grade-choices" role="group" aria-label={t("Subject {n} grade",{n:i+1})}>{GRADES.map(g=><button key={g} type="button" aria-pressed={grade===g} onClick={()=>onChange({...profile,grades:grades.map((old,j)=>j===i?(grade===g?"":g):old)})}>{g}</button>)}</div>
  </fieldset>)}</div>
  <details className="edu-source-details mt-4"><summary>{t("Check general A/L minimums (optional)")}</summary>
   <div className="mt-4 grid gap-4 sm:grid-cols-2">
    {yesNo(approved,"approved","grade-approved",t("All three are approved subjects from one sitting?"))}
    <label htmlFor="grade-attempts" className="block text-sm font-semibold">{t("A/L attempts")}<select id="grade-attempts" className="edu-input mt-2" value={attempts} onChange={e=>onChange({...profile,attempts:e.target.value,previous:""})}><option value="">{t("Choose attempts")}</option><option value="1">{t("One")}</option><option value="2">{t("Two")}</option><option value="3">{t("Three")}</option><option value="4">{t("Four or more")}</option></select></label>
    {yesNo(paper,"paper","grade-paper",t("Common General Paper: at least 30%?"))}
    {paper==="no"&&(attempts==="2"||attempts==="3")&&yesNo(previous,"previous","grade-previous",t("At least 30% in an earlier permitted attempt?"))}
   </div>
   <div className="mt-4" aria-live="polite">{result?<div className="edu-minimum-feedback"><p className="font-semibold">{result.title}</p><p className="edu-muted mt-2 text-sm">{result.body}</p></div>:<p className="edu-muted text-sm">{t("Complete the fields to see the general minimums result.")}</p>}</div>
  </details>
  <button type="button" className="edu-secondary mt-4" onClick={()=>onChange(emptyGradeProfile())}>{t("Clear grades")}</button>
 </div>;
}
