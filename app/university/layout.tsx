import "./university.css";
import Link from "next/link";
import SriLankaNav from "@/components/university/SriLankaNav";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import {cutoffPreviewEnabled} from "@/lib/university/sri-lanka/cutoff-preview";

export default function UniversityLayout({children}:{children:React.ReactNode}){
 return <div className="sp-edu">
  <SriLankaNav showCutoffPreview={cutoffPreviewEnabled(process.env)}/>
  {children}
  <footer className="edu-footer edu-no-print"><div className="edu-wrap"><div className="edu-footer-grid"><div><Link href="/university" className="edu-wordmark"><span className="edu-brand-mark" aria-hidden="true">S</span><span>StackPick{" "}<span className="edu-wordmark-sub">University</span></span></Link><p className="edu-muted mt-4 max-w-sm text-sm leading-6">A clearer starting point for choosing your degree. Independent, source-linked and built for students.</p></div><div><h2 className="font-semibold">Plan your studies</h2><nav aria-label="Student footer" className="mt-3 grid gap-3 text-sm"><Link href="/university/sri-lanka">Sri Lanka admissions</Link><Link href="/university/sri-lanka/courses">Explore courses</Link><Link href="/university/international">Study abroad</Link><Link href="/university/tools">Student toolkit</Link></nav></div><div><h2 className="font-semibold">Information</h2><nav aria-label="Information footer" className="mt-3 grid gap-3 text-sm"><Link href="/university/methodology">Our methodology</Link><Link href="/privacy">Privacy</Link><Link href="/contact">Contact</Link><Link href="/software">StackPick software</Link></nav></div></div><div className="edu-footer-bottom"><span>© {new Date().getFullYear()} StackPick</span><CookieSettingsButton/></div></div></footer>
 </div>;
}
