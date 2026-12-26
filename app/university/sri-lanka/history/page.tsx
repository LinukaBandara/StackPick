import Link from "next/link";
import HistoryWorkspace from "./HistoryWorkspace";
export const metadata={title:"Compare historical Sri Lanka UGC Z-scores across years",description:"Manually compare a Z-score with multiple official historical observations on your device. No forecasts or eligibility claims.",robots:{index:false,follow:true},alternates:{canonical:"/university/sri-lanka/history"}};
export default function HistoryPage(){
 return <div className="edu-wrap edu-section"><Link className="edu-secondary" href="/university/sri-lanka/sources">← Official source archive</Link><h1 className="edu-display mt-6">Compare across admission years.</h1><p className="edu-muted mt-5 max-w-3xl text-lg">Build a private comparison using two to five values you read directly from the official documents. Your score, cutoff entries and confirmations never leave this form.</p><HistoryWorkspace/><div className="mt-6"><Link href="/university/sri-lanka/z-score" className="edu-secondary">Compare one historical value instead</Link></div></div>;
}
