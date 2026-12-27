import Link from "next/link";
import {TOOLS,toolPath,type Tool} from "@/lib/tools/catalog";
import ToolkitCalculator from "./ToolkitCalculator";
export function ToolkitDirectory({group}:{group:Tool["group"]}){
 const edu=group==="university", tools=TOOLS.filter(t=>t.group===group);
 return <div className={edu?"edu-wrap edu-section":"sp-container py-12 sm:py-20"}>
  <header className={edu?"edu-app-intro":"max-w-3xl"}><p className={edu?"edu-eyebrow":"sp-eyebrow"}>{edu?"Student toolkit":"Free software tools"}</p><h1 className={edu?"edu-display mt-3":"sp-display mt-3"}>{edu?"Plan your studies.":"Make better software decisions."}</h1><p className="mt-4 max-w-2xl leading-7 text-[#55555d]">{edu?"Work out grades, study time, credit progress and costs with straightforward calculators. No account or personal details needed.":"Calculate real costs and compare your options using transparent formulas. All calculations happen on this device."}</p></header>
  {!edu&&<Link href="/tools/software-finder" className="mt-8 flex flex-col gap-3 rounded-3xl bg-[#001D39] p-6 text-white sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-xl font-semibold">Find software for your workflow</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-[#e1e7ee]">Filter the StackPick catalogue by your needs and review known plan limitations.</p></div><span className="shrink-0 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#001D39]">Open finder</span></Link>}
  {!edu&&<Link href="/tools/alternatives" className="mt-4 block rounded-3xl border border-[#d2d2d7] p-5"><h2 className="text-xl font-semibold">Explore software alternatives</h2><p className="mt-2 text-sm leading-6">Find researched alternatives to the software you already use.</p></Link>}
  <section className="mt-8"><h2 className={edu?"edu-heading":"text-2xl font-semibold tracking-tight"}>Choose a calculator</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tools.map((tool,i)=><Link key={tool.slug} href={toolPath(tool)} className={edu?"edu-feature":"group rounded-3xl border border-[#d2d2d7] bg-white p-5 hover:border-[#001D39]"} style={edu?{background:["#e8e0ff","#dcefe8","#f4e5e9"][i%3]}:undefined}><h3 className="text-lg font-semibold tracking-tight">{tool.title}</h3><p className="mt-2 text-sm leading-6 text-[#424245]">{tool.description}</p><span className="mt-4 block text-sm font-semibold underline underline-offset-4">{edu?"Open calculator":"Calculate"}</span></Link>)}</div></section>
  <Link href={edu?"/university/resources":"/resources"} className={edu?"edu-secondary mt-8":"mt-8 inline-flex min-h-11 items-center rounded-full border border-[#939399] px-5 text-sm font-semibold"}>Download free planning templates</Link><p className="mt-8 text-sm text-[#55555d]">Examples are illustrative. Use your own verified figures.</p>
 </div>;
}
export function ToolkitDetail({tool}:{tool:Tool}){
 const edu=tool.group==="university";
 return <div className={edu?"edu-wrap edu-section":"sp-container py-12 sm:py-20"}>
  <nav aria-label="Breadcrumb" className="text-sm"><Link className="underline" href={edu?"/university/tools":"/tools"}>{edu?"Student toolkit":"Software tools"}</Link><span aria-hidden="true"> / </span>{tool.title}</nav>
  <header className="my-7 max-w-4xl"><h1 className={edu?"edu-display":"sp-display"}>{tool.title}</h1><p className="mt-4 max-w-2xl leading-7 text-[#55555d]">{tool.description}</p></header>
  <ToolkitCalculator key={tool.slug} tool={tool}/>
  <section className="mt-10 max-w-3xl"><h2 className="text-xl font-semibold">Example calculation</h2><p className="mt-3 leading-7">{tool.fields.map(f=>f.label+": "+f.initial).join("; ")}. Using the formula above, the example result is <strong>{new Intl.NumberFormat("en-US",{maximumFractionDigits:6}).format(tool.example)} {tool.unit}</strong>.</p><p className="mt-4 text-sm leading-6 text-[#55555d]">Your calculator inputs are processed on this page, not sent to a calculation service. This calculator does not save them.</p><Link href={tool.related} className="mt-5 inline-block font-semibold underline underline-offset-4">Read the related StackPick guide</Link></section>
  <section className="mt-10"><h2 className="text-xl font-semibold">Other calculators</h2><ul className="mt-3 grid gap-3 sm:grid-cols-2">{TOOLS.filter(t=>t.group===tool.group&&t.slug!==tool.slug).slice(0,4).map(t=><li key={t.slug}><Link className="underline underline-offset-4" href={toolPath(t)}>{t.title}</Link></li>)}</ul></section>
 </div>;
}
