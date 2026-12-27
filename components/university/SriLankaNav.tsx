"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef} from "react";
import StudentIcon,{type StudentIconName} from "./StudentIcon";
const base="/university/sri-lanka";
export default function SriLankaNav({showCutoffPreview=false}:{showCutoffPreview?:boolean}){
 const path=usePathname()||"";
 const menu=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{if(menu.current)menu.current.open=false;},[path]);
 useEffect(()=>{
  const closeOutside=(event:PointerEvent)=>{if(menu.current?.open&&!menu.current.contains(event.target as Node))menu.current.open=false;};
  const closeEscape=(event:KeyboardEvent)=>{if(event.key==="Escape"&&menu.current?.open){menu.current.open=false;menu.current.querySelector("summary")?.focus();}};
  document.addEventListener("pointerdown",closeOutside);
  document.addEventListener("keydown",closeEscape);
  return()=>{document.removeEventListener("pointerdown",closeOutside);document.removeEventListener("keydown",closeEscape);};
 },[]);
 const activePath=path.startsWith(base+"/courses")?base+"/courses":path.startsWith(base+"/shortlist")?base+"/shortlist":path.startsWith(base+"/find")||path.startsWith(base+"/cutoffs")||path.startsWith(base+"/z-score")||path.startsWith(base+"/history")?base+"/find":path.startsWith("/university/international")?"/university/international":path==="/university"||path.startsWith(base)?base:path;
 const links:{href:string;label:string;short:string;icon:StudentIconName}[]=[
  {href:base,label:"Sri Lanka",short:"Home",icon:"home"},
  {href:base+"/courses",label:"Find a course",short:"Courses",icon:"courses"},
  {href:base+"/find",label:"Results finder",short:"Match",icon:"match"},
  {href:base+"/shortlist",label:"My shortlist",short:"Saved",icon:"bookmark"},
  {href:"/university/international",label:"Study abroad",short:"Abroad",icon:"globe"},
 ];
 return <header className="edu-nav edu-no-print">
  <div className="edu-wrap edu-nav-inner">
   <Link href="/university" className="edu-wordmark"><span className="edu-brand-mark" aria-hidden="true">S</span><span>StackPick{" "}<span className="edu-wordmark-sub">University</span></span></Link>
   <nav aria-label="Student navigation" className="edu-nav-links">
    {links.map(link=><Link key={link.href} href={link.href} aria-current={activePath===link.href?"page":undefined}><StudentIcon name={link.icon}/><span className="edu-nav-desktop-label">{link.label}</span><span className="edu-nav-mobile-label">{link.short}</span></Link>)}
   </nav>
   <details ref={menu} className="edu-nav-menu"><summary><StudentIcon name="menu"/><span>Explore</span></summary><nav aria-label="More student resources">
    <Link href={base+"/z-score"}>Historical Z-score</Link>{showCutoffPreview&&<Link href={base+"/cutoffs"}>Cutoff review preview</Link>}<Link href={base+"/universities"}>Universities</Link><Link href={base+"/planner"}>Degree pathway planner</Link><Link href="/university/tools">Student calculators</Link><Link href={base+"/requirements"}>A/L subjects</Link><Link href={base+"/compare"}>Compare institutions</Link><Link href={base+"/guide"}>Application guide</Link><Link href={base+"/scholarships"}>Scholarships</Link><Link href={base+"/sources"}>Official sources</Link><Link href={base+"/languages"}>සිංහල / தமிழ்</Link><Link href="/university/methodology">Our methodology</Link><Link href="/software">StackPick software</Link>
   </nav></details>
  </div>
 </header>;
}
