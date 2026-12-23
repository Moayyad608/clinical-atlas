import { ArrowRight, Flag } from 'lucide-react'
import type { OrganClinicalModule } from '../types/clinical'
import { Beside } from '../components/Beside'
import { IMAGERY } from '../data/imagery'
import { useTopicImages } from '../lib/topic'
import { useLead } from '../lib/wiki'
import { FIGURES } from '../data/figures'
import { FigureBlock, H2, H3, Panel, Bullets } from '../components/ui'
import { Hl } from '../lib/format'
import { href } from '../lib/router'

function Thumb({ title }: { title?: string }) {
  const src = useLead(title ?? '')
  return src ? <img src={src} alt="" loading="lazy" className="h-24 w-24 shrink-0 rounded-lg bg-white object-contain" /> : null
}

export function Overview({ m }: { m: OrganClinicalModule }) {
  const first = m.bedside.steps[0].items
  const flags = first.find(i => i.startsWith('Red flags')) ?? first[first.length - 1]
  const anatomy = useTopicImages(m.id, 'anatomy').images.slice(0, 1)
  return (
    <div className="space-y-10">
      <Beside images={anatomy}>
      <section>
        <div className="flex items-start gap-3 rounded-xl border-2 border-accent/70 bg-accent/5 p-4">
          <Flag className="mt-0.5 shrink-0 text-accent" size={20} />
          <div><p className="font-semibold text-accent">Red flags: stop and act</p><p className="mt-1 text-ink/90"><Hl text={flags.replace(/^Red flags:\s*/, '')} /></p></div>
        </div>
      </section>
      </Beside>

      <section>
        <H2>What this module covers</H2>
        <div className="grid gap-3 md:grid-cols-2">
          {m.pathologies.map(p => (
            <a key={p.id} href={href(m.id, 'pathologies', p.id)} className="group flex gap-3 rounded-xl border border-line bg-surface p-4 hover:border-brand">
              <Thumb title={IMAGERY[m.id].topics[p.id]?.[0]} />
              <div className="min-w-0">
              <p className="font-serif text-lg text-ink group-hover:text-brand">{p.name}</p>
              <p className="mt-1 line-clamp-3 text-sm text-ink/80">{p.definition}</p>
              <p className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand">Open <ArrowRight size={14} /></p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section>
        <H2>Numbers to remember</H2>
        <div className="grid gap-4 md:grid-cols-2">
          {m.pathologies.map(p => (
            <Panel key={p.id}><H3>{p.name.replace(/\s*\(.*?\)/g, '')}</H3><Bullets items={p.diagnostics.cutoffs.slice(0, 3)} /></Panel>
          ))}
        </div>
      </section>

      {(FIGURES[m.id] ?? []).length > 0 && (
        <section><H2>Figures</H2><div className="space-y-5">{FIGURES[m.id].map(f => <FigureBlock key={f.title} fig={f} />)}</div></section>
      )}
    </div>
  )
}
