import {notFound} from "next/navigation";
import {normalizeCheckerLanguage} from "@/lib/university/sri-lanka/checker-language";
import {cutoffPreviewEnabled} from "@/lib/university/sri-lanka/cutoff-preview";
import dataset from "@/data/university/sri-lanka/ugc-cutoffs-2025-2026.json";
import CutoffExperience from "./CutoffExperience";

// Explicit review preview only: default production remains unavailable.
export const dynamic="force-dynamic";
export const metadata={title:"Sri Lanka UGC historical cutoff explorer | 2025/2026 preview",description:"Compare historical minimum Z-scores from the attributed 2025/2026 transcription.",robots:{index:false,follow:false},alternates:{canonical:"/university/sri-lanka/cutoffs"}};
export default async function CutoffsPage({searchParams}:{searchParams?:Promise<{lang?:string}>}){
 if(!cutoffPreviewEnabled(process.env))notFound();
 const params=await searchParams;
 return <CutoffExperience districts={dataset.districts} initialLanguage={normalizeCheckerLanguage(params?.lang)}/>;
}
