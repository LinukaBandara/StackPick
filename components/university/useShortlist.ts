"use client";
import { useSyncExternalStore } from "react";
import { SHORTLIST_KEY, parseSaved, toggleSaved, normalizeIds } from "@/lib/university/shortlist";

const eventName = "stackpick:university-shortlist";
let fallback: string | null = null;
function snapshot(): string {
  if (fallback !== null) return fallback;
  try { return window.localStorage.getItem(SHORTLIST_KEY) ?? "[]"; } catch { return "[]"; }
}
function subscribe(callback: () => void) {
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", callback);
  return () => { window.removeEventListener(eventName, callback); window.removeEventListener("storage", callback); };
}
function write(ids: string[]) {
  const value = JSON.stringify(normalizeIds(ids));
  try {
    if (ids.length) window.localStorage.setItem(SHORTLIST_KEY, value);
    else window.localStorage.removeItem(SHORTLIST_KEY);
    fallback = null;
  } catch { fallback = value; }
  window.dispatchEvent(new Event(eventName));
}
export function useShortlist() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  return { ids: parseSaved(raw), toggle: (id: string) => write(toggleSaved(parseSaved(snapshot()), id)), clear: () => write([]) };
}
