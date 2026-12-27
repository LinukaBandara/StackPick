import Link from "next/link";
import type {Metadata} from "next";
import {getCourseIdentities} from "@/lib/university/sri-lanka/load-course-identities";
import {getProgrammeFieldsByCourseId} from "@/lib/university/sri-lanka/programme-fields";
import {normalizeCheckerLanguage} from "@/lib/university/sri-lanka/checker-language";
import PathwayPlanner from "@/components/university/PathwayPlanner";
const path="/university/sri-lanka/planner";
const baseMetadata:Metadata={title:"Sri Lanka Degree Pathway Planner & University Course Comparison",description:"Research Sri Lankan degree choices, compare source-linked programme information, save a shortlist and track entry requirements to verify.",alternates:{canonical:path}};
export async function generateMetadata({searchParams}:{searchParams:Promise<{lang?:string}>}):Promise<Metadata>{const lang=normalizeCheckerLanguage((await searchParams).lang);return lang==="en"?baseMetadata:{...baseMetadata,robots:{index:false,follow:true}};}
export default async function Page({searchParams}:{searchParams:Promise<{lang?:string}>}){
 const lang=normalizeCheckerLanguage((await searchParams).lang);
 const courses=getCourseIdentities().map(({id,courseTitle,institutionName,aptitudeTest})=>{
  const fields=getProgrammeFieldsByCourseId(id);
  return {id,courseTitle,institutionName,aptitudeTest,evidence:fields?{review:fields.review,qualification:fields.qualificationAwarded,duration:fields.duration,faculty:fields.faculty,url:fields.officialCoursePage}:undefined};
 });
 return <div className="edu-wrap edu-section"><Link href="/university/sri-lanka" className="edu-secondary mb-4">← Sri Lanka</Link><PathwayPlanner courses={courses} initialLanguage={lang}/></div>;
}
