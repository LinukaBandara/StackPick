/** Pure evaluator for independently reviewed draft shapes; not a public rule registry. */
import {validateCourseRuleReviewDraft, type CourseRuleReviewDraft, type ALSubjectAlternative} from "./course-rule-review.ts";
import type {Grade} from "./course-eligibility.ts";
type Status="pass"|"fail"|"unknown";
type SubjectGrade={subject:string;grade:Grade|"unknown"};
export type DetailedApplicant={admissionYear:string;al:SubjectGrade[];ol:Record<string,Grade|"unknown"|undefined>;generalMinimum:Status;aptitude:Status};
const rank:Record<Grade,number>={F:0,S:1,C:2,B:3,A:4};
function canMatch(branch:ALSubjectAlternative, subjects:SubjectGrade[], optimistic:boolean){
 const eligible=(s:SubjectGrade, g:ALSubjectAlternative["groups"][number])=>g.subjects.includes(s.subject)&&(s.grade==="unknown"?optimistic:rank[s.grade]>=rank[g.minimumGrade]);
 if(!branch.distinctSubjectsAcrossGroups)return branch.groups.every(g=>subjects.filter(s=>eligible(s,g)).length>=g.count);
 const slots=branch.groups.flatMap(g=>Array.from({length:Math.min(g.count,4)},()=>g));
 if(slots.length>subjects.length)return false;
 const assigned=new Map<number,number>();
 function place(slot:number,seen:Set<number>):boolean {
  for(let i=0;i<subjects.length;i++){
   if(seen.has(i)||!eligible(subjects[i],slots[slot]))continue;
   seen.add(i);
   const other=assigned.get(i);
   if(other===undefined||place(other,seen)){assigned.set(i,slot);return true;}
  }
  return false;
 }
 return slots.every((_,i)=>place(i,new Set()));
}
export function evaluateReviewedRule(applicant:DetailedApplicant,rule:CourseRuleReviewDraft|undefined){
 const base={doesNotGuaranteeAdmission:true as const};
 if(!rule||!validateCourseRuleReviewDraft(rule).publishable)return {...base,outcome:"not_yet_supported" as const,checks:[] as {label:string;status:Status}[]};
 if(rule.admissionYear!==applicant.admissionYear)return {...base,outcome:"not_yet_supported" as const,checks:[] as {label:string;status:Status}[]};
 const checks:{label:string;status:Status}[]=[{label:"General minimum conditions",status:applicant.generalMinimum}];
 const validGrades=new Set(["A","B","C","S","F","unknown"]);
 const validSubjects=applicant.al.length===3&&new Set(applicant.al.map(x=>x.subject)).size===3&&applicant.al.every(x=>x.subject.trim()&&validGrades.has(x.grade));
 const al= !validSubjects?"unknown":rule.alRequirements.alternatives.some(b=>canMatch(b,applicant.al,false))?"pass":rule.alRequirements.alternatives.some(b=>canMatch(b,applicant.al,true))?"unknown":"fail";
 checks.push({label:"A/L subject alternatives",status:al});
 for(const ol of rule.olRequirements.requirements){
  const grade=Object.hasOwn(applicant.ol,ol.subject)?applicant.ol[ol.subject]:undefined;
  checks.push({label:"O/L: "+ol.subject,status:grade===undefined||grade==="unknown"?"unknown":rank[grade]>=rank[ol.minimumGrade]?"pass":"fail"});
 }
 if(rule.aptitudeRequirement.requirement==="required")checks.push({label:"Aptitude or practical requirement",status:applicant.aptitude});
 // Text-only exceptions cannot be safely automated; do not produce a definitive verdict.
 if(rule.exceptions.status==="reviewed"){
  checks.push({label:"Exceptions require individual official review",status:"unknown"});
  return {...base,outcome:"more_information_needed" as const,checks};
 }
 return {...base,checks,outcome:checks.some(c=>c.status==="fail")?"does_not_meet" as const:checks.some(c=>c.status==="unknown")?"more_information_needed" as const:"meets_requirements" as const};
}
