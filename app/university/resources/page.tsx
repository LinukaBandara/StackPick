import type {Metadata} from "next";
import ResourceLibrary from "@/components/ResourceLibrary";
export const metadata:Metadata={title:"Free University Planning Templates",description:"Download original degree research worksheets, study schedules and university application research checklists.",alternates:{canonical:"/university/resources"}};
export default function Page(){return <ResourceLibrary group="university"/>;}
