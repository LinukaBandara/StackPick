import Link from "next/link";
import type {Metadata} from "next";
import {INTERNATIONAL_GUIDES} from "@/lib/university/international-guides";
import DestinationCompare from "@/components/university/DestinationCompare";
export const metadata:Metadata={title:"Compare Study Abroad Destinations | University Planning",description:"Compare official undergraduate research, funding and application guidance across eight study destinations. Build your own research shortlist.",alternates:{canonical:"/university/international/compare"}};
export default function Page(){return <div className="edu-wrap edu-section"><Link href="/university/international" className="text-sm underline">Study abroad guides</Link><h1 className="edu-display mt-4">Compare study destinations.</h1><p className="edu-muted mt-4 max-w-3xl leading-7">Choose up to three destinations, compare official resources and keep research notes while you explore. No rankings or estimated admission chances.</p><DestinationCompare guides={INTERNATIONAL_GUIDES}/><Link className="edu-secondary mt-6" href="/university/tools/study-cost">Estimate your study costs</Link></div>;}
