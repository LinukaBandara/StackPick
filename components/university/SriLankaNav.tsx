"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef} from "react";
const base="/university/sri-lanka";
export default function SriLankaNav({showCutoffPreview=false}:{showCutoffPreview?:boolean}){
 const path=usePathname()||"";
 const menu=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{if(menu.current)menu.current.open=false;},[path]);
 const links=[
  {href:base,label:"Sri Lanka"},
  {href:base+"/courses",label:"Find a course"},
  {href:showCutoffPreview?base+"/cutoffs":base+"/z-score",label:"Z-score match"},
  {href:base+"/shortlist",label:"My shortlist"},
  {href:"/university/international",label:"Study abroad"},
 ];
 return <header className="edu-nav edu-no-print">
  <div className="edu-wrap edu-nav-inner">
   <Link href="/university" className="edu-wordmark"><span className="edu-brand-mark" aria-hidden="true">S</span><span>StackPick{" "}<span className="edu-wordmark-sub">University</span></span></Link>
   <nav aria-label="Student navigation" className="edu-nav-links">
    {links.map(link=><Link key={link.href} href={link.href} aria-current={path===link.href||(link.href!==base&&path.startsWith(link.href+"/"))?"page":undefined}>{link.label}</Link>)}
   </nav>
   <details ref={menu} className="edu-nav-menu"><summary>Explore <span aria-hidden="true">⌄</span></summary><nav aria-label="More student resources">
    <Link href={base+"/universities"}>Universities</Link><Link href={base+"/requirements"}>A/L subjects</Link><Link href={base+"/compare"}>Compare institutions</Link><Link href={base+"/guide"}>Application guide</Link><Link href={base+"/scholarships"}>Scholarships</Link><Link href={base+"/sources"}>Official sources</Link><Link href={base+"/languages"}>සිංහල / தமிழ்</Link><Link href="/university/methodology">Our methodology</Link><Link href="/software">StackPick software</Link>
   </nav></details>
  </div>
 </header>;
}
