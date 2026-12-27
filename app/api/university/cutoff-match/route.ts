import {NextResponse} from "next/server";
import {createPreviewBudget} from "@/lib/university/sri-lanka/preview-budget";
import {cutoffPreviewEnabled,type CutoffRecord} from "@/lib/university/sri-lanka/cutoff-preview";
import {validateMatchInput,matchCutoffs} from "@/lib/university/sri-lanka/cutoff-match";
import {getCourseIdentities} from "@/lib/university/sri-lanka/load-course-identities";
import dataset from "@/data/university/sri-lanka/ugc-cutoffs-2025-2026.json";
import pageMap from "@/data/university/sri-lanka/cutoff-preview-page-map.json";

const headers={"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow"};
const checkBudget=createPreviewBudget();
export async function POST(request:Request){
 if(!cutoffPreviewEnabled(process.env))return NextResponse.json({error:"Not found"},{status:404,headers});
 const origin=request.headers.get("origin");
 if((origin&&origin!==new URL(request.url).origin)||request.headers.get("sec-fetch-site")==="cross-site")return NextResponse.json({error:"Invalid request"},{status:403,headers});
 if((request.headers.get("content-type")||"").split(";")[0].trim().toLowerCase()!=="application/json")return NextResponse.json({error:"Expected JSON"},{status:415,headers});
 const declaredLength=Number(request.headers.get("content-length"));
 if(declaredLength>1024)return NextResponse.json({error:"Request too large"},{status:413,headers});
 let body:unknown;
 try{
  const reader=request.body?.getReader();
  if(!reader)throw new Error("Empty request");
  let size=0,text="";const decoder=new TextDecoder();
  while(true){const part=await reader.read();if(part.done)break;size+=part.value.length;if(size>1024){await reader.cancel();return NextResponse.json({error:"Request too large"},{status:413,headers});}text+=decoder.decode(part.value,{stream:true});}
  body=JSON.parse(text+decoder.decode());
 }catch{return NextResponse.json({error:"Invalid request"},{status:400,headers});}
 const input=validateMatchInput(body,dataset.districts);
 if(!input)return NextResponse.json({error:"Check the district and Z-score."},{status:400,headers});
 const budget=checkBudget();
 if(!budget.allowed)return NextResponse.json({error:"Preview is busy. Try again shortly."},{status:429,headers:{...headers,"Retry-After":String(budget.retryAfter)}});
 const ids=new Map(getCourseIdentities().map(c=>[c.courseTitle+"\u0000"+c.institutionName,c.id]));
 const records:CutoffRecord[]=dataset.courses.map((c,i)=>({...c,id:ids.get(c.course+"\u0000"+c.university)??"",sourcePage:pageMap.rowPages[i]}));
 return NextResponse.json(matchCutoffs(records,input),{headers});
}
