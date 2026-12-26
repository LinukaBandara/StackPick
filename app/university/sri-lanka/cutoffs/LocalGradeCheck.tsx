"use client";
import {useState} from "react";
import {GRADES,gradeCheck,type Grade} from "@/lib/university/sri-lanka/grade-check";
import type {Answer} from "@/lib/university/sri-lanka/basic-minimums";

export default function LocalGradeCheck(){
 const [grades,setGrades]=useState<Grade[]>(["","",""]);
 const [approved,setApproved]=useState<Answer>("");
 const [attempts,setAttempts]=useState("");
 const [paper,setPaper]=useState<Answer>("");
 const [previous,setPrevious]=useState<Answer>("");
 const result=gradeCheck(grades,approved,attempts,paper,previous);
 const yesNo=(value:Answer,set:(v:Answer)=>void,id:string,label:string)=><label htmlFor={id} className="block text-sm font-semibold">{label}<select id={id} className="edu-input mt-2" value={value} onChange={e=>set(e.target.value as Answer)}><option value="">Choose an answer</option><option value="yes">Yes</option><option value="no">No</option><option value="unsure">Not sure</option></select></label>;
 return <section className="edu-card mt-6" aria-labelledby="local-grade-heading">
  <h2 id="local-grade-heading" className="edu-heading">Check your A/L minimums</h2>
  <p className="edu-muted mt-2 text-sm">Optional, on-device check. Grades do not change the cutoff match rate. Only general UGC minimums are assessed; subject-specific course rules are not verified.</p>
  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">{grades.map((grade,i)=><label key={i} htmlFor={"grade-"+i} className="block text-sm font-semibold">Subject {i+1} grade<select id={"grade-"+i} value={grade} className="edu-input mt-2" onChange={e=>setGrades(old=>old.map((g,j)=>j===i?e.target.value as Grade:g))}><option value="">Select grade</option>{GRADES.map(g=><option key={g}>{g}</option>)}</select></label>)}</div>
  <div className="mt-4 grid gap-4 sm:grid-cols-2">
   {yesNo(approved,setApproved,"grade-approved","All three are approved subjects from one sitting?")}
   <label htmlFor="grade-attempts" className="block text-sm font-semibold">A/L attempts<select id="grade-attempts" className="edu-input mt-2" value={attempts} onChange={e=>{setAttempts(e.target.value);setPrevious("");}}><option value="">Choose attempts</option><option value="1">One</option><option value="2">Two</option><option value="3">Three</option><option value="4">Four or more</option></select></label>
   {yesNo(paper,v=>{setPaper(v);setPrevious("");},"grade-paper","Common General Paper: at least 30%?")}
   {paper==="no"&&(attempts==="2"||attempts==="3")&&yesNo(previous,setPrevious,"grade-previous","At least 30% in an earlier permitted attempt?")}
  </div>
  <div className="mt-4" aria-live="polite">{result?<div className="rounded-xl border border-[#d6e0dc] p-4"><p className="font-semibold">{result.title}</p><p className="edu-muted mt-2 text-sm">{result.body}</p></div>:<p className="edu-muted text-sm">Complete the fields to see the general minimums result.</p>}</div>
  <button type="button" className="edu-secondary mt-4" onClick={()=>{setGrades(["","",""]);setApproved("");setAttempts("");setPaper("");setPrevious("");}}>Clear grades</button>
 </section>;
}
