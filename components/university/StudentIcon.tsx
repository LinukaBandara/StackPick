export type StudentIconName="home"|"courses"|"match"|"bookmark"|"globe"|"search"|"arrow"|"campus"|"check"|"guide"|"language"|"menu";
const paths:Record<StudentIconName,React.ReactNode>={
 home:<><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 21v-7h6v7"/></>,
 courses:<><path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v6c4 3 8 3 12 0v-6M22 9v7"/></>,
 match:<><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 7-7M19 5v4M19 5h-4"/></>,
 bookmark:<path d="M6 4h12a1 1 0 0 1 1 1v15l-7-5-7 5V5a1 1 0 0 1 1-1Z"/>,
 globe:<><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
 search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
 arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,
 campus:<><path d="m3 8 9-5 9 5v2H3ZM5 20h14M7 10v8m5-8v8m5-8v8"/></>,
 check:<><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
 guide:<><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h4"/></>,
 language:<><path d="M3 5h11M8 3v2m4 0c-1 6-4 8-8 11M5 8c1 3 4 6 8 8M14 21l4-10 4 10m-7-3h6"/></>,
 menu:<><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>
};
export default function StudentIcon({name}:{name:StudentIconName}){return <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>}
