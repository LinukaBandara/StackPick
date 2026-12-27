import type {Metadata} from "next";
import ResourceLibrary from "@/components/ResourceLibrary";
export const metadata:Metadata={title:"Free Software Evaluation and Planning Templates",description:"Download original software evaluation worksheets, subscription inventories and migration checklists.",alternates:{canonical:"/resources"}};
export default function Page(){return <ResourceLibrary group="software"/>;}
