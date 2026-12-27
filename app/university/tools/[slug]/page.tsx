import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {TOOLS,getTool,toolPath} from "@/lib/tools/catalog";
import {ToolkitDetail} from "@/components/ToolkitPages";
export function generateStaticParams(){return TOOLS.filter(t=>t.group==="university").map(t=>({slug:t.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const tool=getTool((await params).slug,"university");if(!tool)notFound();return {title:tool.title,description:tool.description,alternates:{canonical:toolPath(tool)}};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const tool=getTool((await params).slug,"university");if(!tool)notFound();return <ToolkitDetail tool={tool}/>;}
