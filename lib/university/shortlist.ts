export const SHORTLIST_KEY = "stackpick-university-shortlist-v1";
export const MAX_SAVED = 30;
export const MAX_COMPARED = 3;
const validId = (v: unknown): v is string => typeof v === "string" && /^[a-z0-9-]{1,180}$/.test(v);
export function normalizeIds(input: unknown, limit = MAX_SAVED): string[] {
  if (!Array.isArray(input)) return [];
  return [...new Set(input.filter(validId))].slice(0, limit);
}
export function parseSaved(raw: string): string[] {
  try { return normalizeIds(JSON.parse(raw)); } catch { return []; }
}
export function toggleSaved(ids: string[], id: string): string[] {
  const clean = normalizeIds(ids);
  if (!validId(id)) return clean;
  if (clean.includes(id)) return clean.filter(x => x !== id);
  return clean.length < MAX_SAVED ? [...clean, id] : clean;
}
export function changeCompare(ids: string[], index: number, id: string): string[] {
  if (index < 0 || index >= MAX_COMPARED || !Number.isInteger(index)) return ids;
  if (id && !validId(id)) return ids;
  const result = [...ids.slice(0, MAX_COMPARED)];
  while (result.length < MAX_COMPARED) result.push("");
  if (id && result.some((x, i) => x === id && i !== index)) return result;
  result[index] = id;
  return result;
}
