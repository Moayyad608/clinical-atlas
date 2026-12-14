import { useEffect, useMemo, useState } from 'react'
import { ExternalLink, ImageOff } from 'lucide-react'
import type { OrganClinicalModule } from '../types/clinical'
import { H2 } from '../components/ui'

interface Img { title: string; thumb: string; page: string; license: string; author: string }
const MODALITIES = [
  { id: 'all', label: 'Everything', q: '' }, { id: 'ecg', label: 'ECG', q: 'ECG electrocardiogram' },
  { id: 'xr', label: 'X-ray, CT, MRI', q: 'radiograph OR CT OR MRI' }, { id: 'us', label: 'Ultrasound', q: 'ultrasound' },
  { id: 'path', label: 'Pathology, endoscopy', q: 'histology OR pathology OR endoscopy' }, { id: 'diagram', label: 'Diagrams', q: 'diagram OR illustration OR anatomy' }
]
const cache = new Map<string, Img[]>()
const text = (html: string | undefined) => (html ? new DOMParser().parseFromString(html, 'text/html').body.textContent ?? '' : '')

type Page = { index?: number; title: string; imageinfo?: { thumburl?: string; descriptionurl?: string; mime?: string; extmetadata?: Record<string, { value: string }> }[] }
async function commons(q: string, signal: AbortSignal): Promise<Img[]> {
  const hit = cache.get(q)
  if (hit) return hit
  const params = new URLSearchParams({ action: 'query', format: 'json', origin: '*', generator: 'search', gsrsearch: `${q} filetype:bitmap|drawing`, gsrnamespace: '6', gsrlimit: '24', prop: 'imageinfo', iiprop: 'url|extmetadata|mime', iiurlwidth: '560' })
  const r = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { signal })
  if (!r.ok) throw new Error(String(r.status))
  const j = (await r.json()) as { query?: { pages?: Record<string, Page> } }
  const out = Object.values(j.query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0)).flatMap(p => {
    const i = p.imageinfo?.[0]
    if (!i?.thumburl || !i.mime?.startsWith('image/')) return []
    return [{ title: p.title.replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' '), thumb: i.thumburl, page: i.descriptionurl ?? '#', license: text(i.extmetadata?.LicenseShortName?.value) || 'See source', author: text(i.extmetadata?.Artist?.value).slice(0, 60) || 'Unknown author' }]
  })
  cache.set(q, out)
  return out
}

export function Images({ m }: { m: OrganClinicalModule }) {
  const topics = useMemo(() => [m.name, ...m.pathologies.map(p => p.name.replace(/\s*\(.*?\)/g, ''))], [m])
  const [topic, setTopic] = useState(topics[1] ?? topics[0]), [mod, setMod] = useState('all')
  const [items, setItems] = useState<Img[] | null>(null), [err, setErr] = useState(false)
  const suffix = MODALITIES.find(x => x.id === mod)?.q ?? ''
  const q = `${topic} ${suffix}`.trim()
  useEffect(() => {
    const ac = new AbortController()
    setItems(null); setErr(false)
    commons(q, ac.signal).then(setItems).catch(e => { if (e.name !== 'AbortError') setErr(true) })
    return () => ac.abort()
  }, [q])
  const e = encodeURIComponent(q)
  return (
    <div className="space-y-5">
      <div>
        <H2>Image atlas</H2>
        <p className="max-w-2xl text-ink/80">Real radiographs, ECGs, slides and endoscopy pictures from Wikimedia Commons, searched live for the topic you pick. Every picture keeps its own licence and credit. For the full range, use the search links on the right.</p>
      </div>
      <div className="flex flex-wrap items-end gap-4">
        <label className="text-sm"><span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">Topic</span>
          <select value={topic} onChange={ev => setTopic(ev.target.value)} className="rounded-lg border border-line bg-surface px-3 py-2">{topics.map(t => <option key={t}>{t}</option>)}</select></label>
        <div role="group" aria-label="Image type" className="flex flex-wrap gap-2">
          {MODALITIES.map(x => <button key={x.id} aria-pressed={mod === x.id} onClick={() => setMod(x.id)} className={`rounded-full border px-3 py-1.5 text-sm ${mod === x.id ? 'border-brand bg-brand text-bg' : 'border-line bg-surface text-ink/80'}`}>{x.label}</button>)}
        </div>
        <div className="ml-auto flex flex-wrap gap-3 text-sm text-brand">
          <a className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer" href={`https://radiopaedia.org/search?lang=us&q=${e}&scope=all`}>Radiopaedia <ExternalLink size={12} /></a>
          <a className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer" href={`https://commons.wikimedia.org/w/index.php?search=${e}&ns6=1`}>Wikimedia Commons <ExternalLink size={12} /></a>
          <a className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer" href={`https://www.google.com/search?tbm=isch&q=${e}`}>Google Images <ExternalLink size={12} /></a>
        </div>
      </div>

      {items === null && !err && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">{Array.from({ length: 6 }, (_, i) => <div key={i} className="h-56 animate-pulse rounded-xl bg-line/60" />)}</div>}
      {err && <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-5 text-ink/80"><ImageOff className="shrink-0 text-muted" /><p>The pictures could not be loaded (you may be offline or the service is blocked). The search links above open the same search in your browser.</p></div>}
      {items && items.length === 0 && <p className="rounded-xl border border-line bg-surface p-5 text-ink/80">No pictures matched this combination. Try Everything, or open one of the search links.</p>}
      {items && items.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(i => (
            <li key={i.page} className="overflow-hidden rounded-xl border border-line bg-surface">
              <a href={i.page} target="_blank" rel="noreferrer" className="block aspect-[4/3] overflow-hidden bg-line/40"><img src={i.thumb} alt={i.title} loading="lazy" className="h-full w-full object-contain" /></a>
              <div className="p-3 text-sm"><p className="line-clamp-2 text-ink">{i.title}</p><p className="mt-1 text-xs text-muted">{i.author}, {i.license}</p></div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
