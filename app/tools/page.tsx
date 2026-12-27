import type {Metadata} from "next";
import {ToolkitDirectory} from "@/components/ToolkitPages";
export const metadata:Metadata={title:"Free Software Calculators and Tools",description:"Calculate software seat costs, hosting, API tokens, bandwidth and team time with free transparent calculators.",alternates:{canonical:"/tools"}};
export default function Page(){return <ToolkitDirectory group="software"/>;}
