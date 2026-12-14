import { modules } from '../data/organs'
import { href } from './router'

export interface Hit { kind: 'Module' | 'Pathology' | 'Condition' | 'Case'; label: string; where: string; link: string; text: string }
let index: Hit[] | null = null
const build = (): Hit[] => modules.flatMap(m => [
  { kind: 'Module' as const, label: m.name, where: m.presentation, link: href(m.id), text: `${m.name} ${m.presentation}` },
  ...m.pathologies.map(p => ({ kind: 'Pathology' as const, label: p.name, where: m.name, link: href(m.id, 'pathologies', p.id), text: `${p.name} ${p.definition}` })),
  ...m.differentials.rows.map(r => ({ kind: 'Condition' as const, label: r.condition, where: `${m.name}, comparison`, link: href(m.id, 'compare'), text: `${r.condition} ${r.history} ${r.exam}` })),
  ...m.cases.map(c => ({ kind: 'Case' as const, label: c.title, where: m.name, link: href(m.id, 'practice', c.id), text: `${c.title} ${c.targetDifferential} ${c.debrief.diagnosis}` }))
])
export function search(q: string, limit = 8): Hit[] {
  const toks = q.toLowerCase().split(/\s+/).filter(Boolean)
  if (!toks.length) return []
  index ??= build()
  const score = (h: Hit) => { const l = h.label.toLowerCase(), t = h.text.toLowerCase(); return toks.every(k => t.includes(k)) ? toks.reduce((s, k) => s + (l.includes(k) ? 3 : 1), 0) : 0 }
  return index.map(h => ({ h, s: score(h) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, limit).map(x => x.h)
}
export const randomCase = () => { const m = modules[Math.floor(Math.random() * modules.length)]; const c = m.cases[Math.floor(Math.random() * m.cases.length)]; return href(m.id, 'practice', c.id) }
