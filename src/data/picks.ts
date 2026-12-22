import type { PickInput } from '../lib/wiki'

/**
 * Hand-picked pictures. Drop one JSON file per topic into src/data/picks/ (the reply from the picture editor, unchanged).
 * "topic" is "<module id>/<topic id>" (topic id is a pathology id or "anatomy"). A broken file is ignored, never breaks the site.
 */
export interface SourcePage { page_url: string; source: string; what: string; why: string }
export interface TopicPicks { commons: PickInput[]; sources: SourcePage[] }

const files = import.meta.glob<string>('./picks/*.json', { query: '?raw', import: 'default', eager: true })
export const PICKS: Record<string, TopicPicks> = {}
for (const [name, raw] of Object.entries(files)) {
  try {
    const j = JSON.parse(String(raw).replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, ''))
    const topic = String(j.topic ?? '').toLowerCase().replace(/\s*\/\s*/g, '/').trim()
    if (!/^[a-z-]+\/[a-z-]+$/.test(topic)) throw new Error('missing or malformed "topic"')
    const t = (PICKS[topic] ??= { commons: [], sources: [] })
    for (const p of (j.commons_picks ?? []) as PickInput[]) if (p?.file) t.commons.push(p)
    for (const s of (j.other_sources ?? []) as SourcePage[]) if (s?.page_url) t.sources.push(s)
  } catch (e) { console.warn('Ignored pictures file', name, e) }
}
