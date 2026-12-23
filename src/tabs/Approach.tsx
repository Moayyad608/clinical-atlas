import { useState } from 'react'
import { ArrowRight, FlaskConical, HeartPulse, MessagesSquare, Siren, Stethoscope } from 'lucide-react'
import type { OrganClinicalModule } from '../types/clinical'
import { Bullets, H2, Panel } from '../components/ui'
import { Hl } from '../lib/format'
import { Beside, useArticles } from '../components/Beside'
import { BEDSIDE } from '../data/sectionImages'

const ICONS = [HeartPulse, MessagesSquare, Stethoscope, FlaskConical]

export function Approach({ m }: { m: OrganClinicalModule }) {
  const [i, setI] = useState(0)
  const step = m.bedside.steps[i]
  const titles = step.phase === 'Examine' ? BEDSIDE[m.id]?.[0] : step.phase === 'Test' ? BEDSIDE[m.id]?.[1] : undefined
  const pics = useArticles(titles ?? []).slice(0, 2)
  return (
    <div className="space-y-10">
      <section>
        <H2>At the bedside, in order</H2>
        <ol className="mb-4 grid grid-cols-4 gap-2" aria-label="Steps">
          {m.bedside.steps.map((s, k) => {
            const Icon = ICONS[k % ICONS.length]
            return (
              <li key={s.phase}>
                <button onClick={() => setI(k)} aria-current={k === i ? 'step' : undefined}
                  className={`flex w-full flex-col items-center gap-1 rounded-xl border-2 px-2 py-3 text-sm ${k === i ? 'border-brand bg-brand/10 text-ink' : 'border-line bg-surface text-ink/70 hover:border-ink/40'}`}>
                  <Icon size={22} className={k === i ? 'text-brand' : ''} /><span className="font-semibold">{k + 1}. {s.phase}</span>
                </button>
              </li>
            )
          })}
        </ol>
        <Beside key={step.phase} images={titles ? pics : []}>
        <Panel>
          <p className="font-serif text-xl text-ink">{step.title}</p>
          <div className="mt-3"><Bullets items={step.items} /></div>
          <div className="mt-4 flex justify-between text-sm">
            <button disabled={i === 0} onClick={() => setI(i - 1)} className="rounded-full border border-line px-4 py-1.5 disabled:opacity-40">Previous</button>
            <button disabled={i === m.bedside.steps.length - 1} onClick={() => setI(i + 1)} className="inline-flex items-center gap-1 rounded-full bg-ink px-4 py-1.5 text-bg disabled:opacity-40">Next <ArrowRight size={14} /></button>
          </div>
        </Panel>
        </Beside>
      </section>

      <section>
        <H2>Next best step</H2>
        <p className="mb-4 max-w-2xl text-ink/80">Match what you find to the left card, then do what the right card says. Red cards are time-critical.</p>
        <ul className="space-y-3">
          {m.bedside.nextBestStep.map(b => (
            <li key={b.when} className="grid items-stretch gap-2 md:grid-cols-[1fr_auto_1.15fr]">
              <div className="rounded-xl border border-line bg-surface p-3.5"><p className="text-xs font-semibold uppercase tracking-wide text-muted">If</p><p className="mt-1 text-ink"><Hl text={b.when} /></p></div>
              <div className="flex items-center justify-center text-muted"><ArrowRight className="rotate-90 md:rotate-0" /></div>
              <div className={`rounded-xl border-2 p-3.5 ${b.urgent ? 'border-accent bg-accent/5' : 'border-brand/50 bg-brand/5'}`}>
                <p className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide ${b.urgent ? 'text-accent' : 'text-brand'}`}>{b.urgent && <Siren size={14} />}Then{b.urgent && ', time-critical'}</p>
                <p className="mt-1 text-ink"><Hl text={b.action} /></p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
