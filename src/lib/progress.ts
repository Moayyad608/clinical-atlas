export type Rec = { score: number; due: number; to: string; title: string }
const KEY = 'atlas-cases'
export const load = (): Record<string, Rec> => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} } }
export function save(id: string, score: number, total: number, to: string, title: string) {
  const due = Date.now() + (score === total ? 7 : 2) * 864e5
  try { localStorage.setItem(KEY, JSON.stringify({ ...load(), [id]: { score, due, to, title } })) } catch { /* storage unavailable */ }
}
