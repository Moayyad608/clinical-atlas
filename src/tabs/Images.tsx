import { useMemo, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import type { OrganClinicalModule } from '../types/clinical'
import { H2 } from '../components/ui'
import { ImageGrid, Lightbox, States } from '../components/Gallery'
import { IMAGERY } from '../data/imagery'
import { href } from '../lib/router'
import { topicSources, useTopicImages } from '../lib/topic'

const MODALITIES = [
  { id: 'all', label: 'Everything', re: null }, { id: 'ecg', label: 'ECG', re: /ecg|ekg|electrocardio/i },
  { id: 'xr', label: 'X-ray, CT, MRI', re: /x-?ray|radiograph|\bct\b|ct[ _-]|mri|tomograph|cxr|angiogra/i }, { id: 'us', label: 'Ultrasound', re: /ultraso|echo|sonogra/i },
  { id: 'path', label: 'Pathology, endoscopy', re: /histo|patholog|micrograph|biops|endoscop|colonoscop|gross|specimen|stain|fundus|slit/i },
  { id: 'diagram', label: 'Diagrams', re: /diagram|anatomy|illustration|scheme|schematic|\.svg|gray/i }
]

export function Images({ m, sub }: { m: OrganClinicalModule; sub?: string }) {
  const im = IMAGERY[m.id]
  const topics = useMemo(() => [{ id: 'anatomy', label: 'Anatomy', titles: im.anatomy }, ...m.pathologies.map(p => ({ id: p.id, label: p.name.replace(/\s*\(.*?\)/g, ''), titles: im.topics[p.id] ?? [] }))], [m, im])
  const topic = topics.find(t => t.id === sub) ?? topics[0]
  const [mod, setMod] = useState('all'), [open, setOpen] = useState<number | null>(null)
  const s = useTopicImages(m.id, topic.id), pages = topicSources(m.id, topic.id)
  const re = MODALITIES.find(x => x.id === mod)?.re
  const shown = re ? s.images.filter(i => re.test(i.file) || re.test(i.caption)) : s.images
  const q = encodeURIComponent(topic.label === 'Anatomy' ? m.name : topic.label)
  const wiki = `https://en.wikipedia.org/wiki/${encodeURIComponent((topic.titles[0] ?? m.name).replace(/ /g, '_'))}`
  return (
    <div className="space-y-6">
      <div>
        <H2>Image atlas</H2>
        <p className="max-w-2xl text-ink/80">Hand-picked diagrams, ECGs, radiographs, slides and endoscopy pictures come first, followed by the pictures of the matching Wikipedia articles. Click a picture to enlarge it: what to look for, the author and the licence are shown there.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Topic">
        {topics.map(t => <a key={t.id} role="tab" aria-selected={t.id === topic.id} href={href(m.id, 'images', t.id)} className={`rounded-full border px-3.5 py-1.5 text-sm ${t.id === topic.id ? 'border-ink bg-ink text-bg' : 'border-line bg-surface text-ink/80 hover:border-ink/50'}`}>{t.label}</a>)}
      </div>
      <div role="group" aria-label="Picture type" className="flex flex-wrap items-center gap-2">
        {MODALITIES.map(x => <button key={x.id} aria-pressed={mod === x.id} onClick={() => setMod(x.id)} className={`rounded-full border px-3 py-1 text-sm ${mod === x.id ? 'border-brand bg-brand text-bg' : 'border-line bg-surface text-ink/80'}`}>{x.label}</button>)}
        {s.status === 'ok' && <span className="ml-1 text-sm text-muted">{shown.length} of {s.images.length}</span>}
      </div>
      <States s={s.status === 'ok' && shown.length === 0 && s.images.length > 0 ? { status: 'ok', images: [] } : s} empty="No pictures of this type for this topic. Try Everything." />
      {shown.length > 0 && <ImageGrid images={shown} onOpen={setOpen} />}
      {pages.length > 0 && (
        <section>
          <h3 className="mb-3 font-serif text-xl text-ink">Recommended pages with more examples</h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {pages.map(p => (
              <li key={p.page_url}><a href={p.page_url} target="_blank" rel="noreferrer" className="block h-full rounded-xl border border-line bg-surface p-4 hover:border-brand">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-brand">{p.source} <ExternalLink size={13} /></span>
                <span className="mt-1 block text-sm text-ink">{p.what}</span><span className="mt-1 block text-xs text-muted">{p.why}</span>
              </a></li>
            ))}
          </ul>
        </section>
      )}
      <div className="rounded-xl border border-line bg-surface p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">More from official and reference sources</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-brand">
          <li><a className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer" href={`https://radiopaedia.org/search?lang=us&q=${q}&scope=all`}>Radiopaedia, radiology cases <ExternalLink size={12} /></a></li>
          <li><a className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer" href={`https://vsearch.nlm.nih.gov/vivisimo/cgi-bin/query-meta?v%3Aproject=medlineplus&query=${q}`}>MedlinePlus (US National Library of Medicine) <ExternalLink size={12} /></a></li>
          <li><a className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer" href={wiki}>Wikipedia article <ExternalLink size={12} /></a></li>
          <li><a className="inline-flex items-center gap-1 hover:underline" target="_blank" rel="noreferrer" href={`https://commons.wikimedia.org/w/index.php?search=${q}&ns6=1`}>Wikimedia Commons <ExternalLink size={12} /></a></li>
        </ul>
      </div>
      {open !== null && shown[open] && <Lightbox images={shown} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </div>
  )
}
