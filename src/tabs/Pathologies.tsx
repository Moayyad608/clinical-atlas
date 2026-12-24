import { ArrowRight, Pill, Scissors, Siren } from 'lucide-react'
import type { OrganClinicalModule } from '../types/clinical'
import { Bullets, H2, H3, Panel } from '../components/ui'
import { Hl } from '../lib/format'
import { href } from '../lib/router'
import { Beside, assign, useArticles } from '../components/Beside'
import { PROCEDURES } from '../data/sectionImages'
import { useTopicImages } from '../lib/topic'
import { Study } from '../components/Study'
import { COMPLICATIONS } from '../data/complications'

export function Pathologies({ m, sub }: { m: OrganClinicalModule; sub?: string }) {
  const p = m.pathologies.find(x => x.id === sub) ?? m.pathologies[0]
  const topic = useTopicImages(m.id, p.id)
  const pics = assign(topic.images, useArticles(PROCEDURES[`${m.id}/${p.id}`] ?? []))
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pathologies">
        {m.pathologies.map(x => (
          <a key={x.id} role="tab" aria-selected={x.id === p.id} href={href(m.id, 'pathologies', x.id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm ${x.id === p.id ? 'border-ink bg-ink text-bg' : 'border-line bg-surface text-ink/80 hover:border-ink/50'}`}>{x.name.replace(/\s*\(.*?\)/g, '')}</a>
        ))}
      </div>

      <Study key={p.id}>
      <Beside key={`${p.id}-main`} images={pics.main}>
        <section id="def">
          <h2 className="font-serif text-3xl text-ink">{p.name}</h2>
          <p className="mt-2 max-w-3xl font-serif text-lg leading-relaxed text-ink/85">{p.definition}</p>
        </section>
      </Beside>

      <section id="why" className="grid gap-4 md:grid-cols-2">
        <Panel><H3>Causes</H3><Bullets items={p.etiology} /></Panel>
        <Panel><H3>Who is at risk</H3><Bullets items={p.riskFactors} /></Panel>
      </section>

      <Beside key={`${p.id}-mech`} images={pics.mech}>
      <section id="mech">
        <H2>Why the signs happen</H2>
        <ul className="space-y-2.5">
          {p.pathophysiology.map(l => (
            <li key={l.mechanism} className="grid items-stretch gap-2 md:grid-cols-[1fr_auto_1fr]">
              <div className="rounded-xl border border-line bg-surface p-3 text-ink/90"><span className="text-xs font-semibold uppercase tracking-wide text-muted">Mechanism</span><p className="mt-1">{l.mechanism}</p></div>
              <div className="flex items-center justify-center text-brand"><ArrowRight className="rotate-90 md:rotate-0" /></div>
              <div className="rounded-xl border-2 border-brand/40 bg-brand/5 p-3 text-ink"><span className="text-xs font-semibold uppercase tracking-wide text-brand">What you see</span><p className="mt-1">{l.sign}</p></div>
            </li>
          ))}
        </ul>
      </section>
      </Beside>

      <Beside key={`${p.id}-dx`} images={pics.dx}>
      <section id="dx">
        <H2>Making the diagnosis</H2>
        <div className="secret grid gap-4 xl:grid-cols-[1.3fr_1fr]">
          <Panel><H3>Criteria</H3><Bullets items={p.diagnostics.criteria} /></Panel>
          <Panel className="border-hi bg-hi/10"><H3>Numbers</H3><Bullets items={p.diagnostics.cutoffs} /></Panel>
        </div>
        <p className="secret mt-4 rounded-xl border-l-4 border-ok bg-ok/10 px-4 py-3"><strong>Gold standard:</strong> <Hl text={p.diagnostics.goldStandard} /></p>
      </section>
      </Beside>

      {COMPLICATIONS[`${m.id}/${p.id}`] && (
        <section>
          <H2>Complications</H2>
          <Panel className="secret"><ul className="space-y-2">{COMPLICATIONS[`${m.id}/${p.id}`].map(c => <li key={c.text} className="flex gap-2"><span>{c.text}</span> <a href={c.url} target="_blank" rel="noreferrer" className="shrink-0 text-sm text-brand underline">source</a></li>)}</ul><p className="mt-3 text-sm text-muted">StatPearls. Not yet reviewed by a doctor.</p></Panel>
        </section>
      )}

      <Beside key={`${p.id}-tx`} images={pics.tx}>
      <section id="tx" className="secret">
        <H2>Treatment</H2>
        <div className="grid gap-4 xl:grid-cols-3">
          <Panel className="border-t-4 border-t-accent"><p className="mb-3 flex items-center gap-2 font-serif text-lg"><Siren size={18} className="text-accent" />First hour</p><Bullets items={p.management.acute} tone="accent" /></Panel>
          <Panel className="border-t-4 border-t-brand"><p className="mb-3 flex items-center gap-2 font-serif text-lg"><Pill size={18} className="text-brand" />Definitive therapy</p><Bullets items={p.management.definitive} /></Panel>
          <Panel className="border-t-4 border-t-warn"><p className="mb-3 flex items-center gap-2 font-serif text-lg"><Scissors size={18} className="text-warn" />Procedures and surgery</p><Bullets items={p.management.interventional} /></Panel>
        </div>
      </section>
      </Beside>

      </Study>

      <div className="flex flex-wrap justify-between gap-3">
        {[-1, 1].map(d => { const x = m.pathologies[m.pathologies.indexOf(p) + d]; return x ? <a key={d} href={href(m.id, 'pathologies', x.id)} className={`rounded-xl border border-line bg-surface px-4 py-3 text-sm hover:border-brand ${d > 0 ? 'ml-auto text-right' : ''}`}><span className="block text-muted">{d > 0 ? 'Next disease' : 'Previous disease'}</span>{x.name}</a> : null })}
      </div>

      <a href={href(m.id, 'images', p.id)} className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline">All pictures for this disease <ArrowRight size={14} /></a>
    </div>
  )
}
