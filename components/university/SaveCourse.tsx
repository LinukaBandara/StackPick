"use client";
import { useShortlist } from "./useShortlist";
import { MAX_SAVED } from "@/lib/university/shortlist";
export default function SaveCourse({ id, labels }: { id: string; labels?:{save:string;remove:string} }) {
  const { ids, toggle } = useShortlist();
  const saved = ids.includes(id);
  return <button type="button" aria-pressed={saved} disabled={!saved && ids.length >= MAX_SAVED} className="edu-secondary" onClick={() => toggle(id)}>{saved ? labels?.remove??"Remove from shortlist" : labels?.save??"Save to shortlist"}</button>;
}
