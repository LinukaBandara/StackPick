import type {Metadata} from "next";
import {ToolkitDirectory} from "@/components/ToolkitPages";
export const metadata:Metadata={title:"Free Student Calculators: GPA, Grades and Study Planning",description:"Calculate weighted grades, credit GPA, study costs, commute time and historical Z-score differences with free student tools.",alternates:{canonical:"/university/tools"}};
export default function Page(){return <ToolkitDirectory group="university"/>;}
