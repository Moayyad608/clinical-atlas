import { useState } from 'react'
import { ArrowRight, Flag } from 'lucide-react'
import type { OrganClinicalModule } from '../types/clinical'
import { PlateView } from '../figures/PlateView'
import { platesFor } from '../figures/plates'
import { FIGURES } from '../data/figures'
import { FigureBlock, H2, H3, Panel, Bullets } from '../components/ui'
import { Hl } from '../lib/format'
import { href } from '../lib/router'

export function Overview({ m }: { m: OrganClinicalModule }) {
  const plates = platesFor(m.id), [pi, setPi] = useState(0)
  const first = m.bedside.steps[0].items
  const flags = first.find(i => i.startsWith('Red flags')) ?? first[first.length - 1]
  return (
    <div className="space-y-10">
      <section aria-label="Anatomy">
        {plates.length > 1 && (
          <div role="tablist" className="mb-3 inline-flex rounded-full border border-line bg-surface p-1 text-sm">
            {plates.map((p, i) => <button key={p.id} role="tab" aria-selected={i === pi} onClick={() => setPi(i)} className={`rounded-full px-3 py-1 ${i === pi ? 'bg-ink text-bg' : 'text-ink/80'}`}>{p.title}</button>)}
          </div>
        )}
        {plates[pi] && <PlateView key={plates[pi].id} plate={plates[pi]} />}
      </section>

      <section>
        <div className="flex items-start gap-3 rounded-xl border-2 border-accent/70 bg-accent/5 p-4">
          <Flag className="mt-0.5 shrink-0 text-accent" size={20} />
          <div><p className="font-semibold text-accent">Red flags: stop and act</p><p className="mt-1 text-ink/90"><Hl text={flags.replace(/^Red flags:\s*/, '')} /></p></div>
        </div>
      </section>

      <section>
        <H2>What this module covers</H2>
        <div className="grid gap-3 md:grid-cols-2">
          {m.pathologies.map(p => (
            <a key={p.id} href={href(m.id, 'pathologies', p.id)} className="group rounded-xl border border-line bg-surface p-4 hover:border-brand">
              <p className="font-serif text-lg text-ink group-hover:text-brand">{p.name}</p>
              <p className="mt-1 line-clamp-3 text-sm text-ink/80">{p.definition}</p>
              <p className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand">Open <ArrowRight size={14} /></p>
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
