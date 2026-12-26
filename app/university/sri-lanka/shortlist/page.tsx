import Link from "next/link";
import { getCourseIdentities } from "@/lib/university/sri-lanka/load-course-identities";
import { getProgrammeFieldsByCourseId } from "@/lib/university/sri-lanka/programme-fields";
import StudentWorkspace from "./StudentWorkspace";
export const metadata = { title: "My university shortlist and degree comparison", description: "Compare course listings and prepare an application checklist locally.", robots: { index: false, follow: true }, alternates: { canonical: "/university/sri-lanka/shortlist" } };
export default function ShortlistPage() {
  const items = getCourseIdentities().map(course => {
    const p = getProgrammeFieldsByCourseId(course.id);
    return { id: course.id, title: course.courseTitle, institution: course.institutionName, cycle: course.admissionAcademicYear, aptitude: course.aptitudeTest, qualification: p?.qualificationAwarded, duration: p?.duration, location: p?.campusOrLocation, faculty: p?.faculty, source: p?.officialCoursePage, reviewedAt: p?.reviewedAt };
  });
  return <div className="edu-wrap edu-section">
    <Link href="/university/sri-lanka" className="edu-muted text-sm underline">Sri Lanka</Link>
    <h1 className="edu-heading mt-5">Your university workspace</h1>
    <p className="edu-muted mt-3 max-w-2xl">Save programmes, compare their published information and prepare your next steps. A directory listing is not a verified admission result.</p>
    <StudentWorkspace items={items}/>
  </div>;
}
