import { Lightbulb, TriangleAlert } from 'lucide-react'
import type { OrganClinicalModule } from '../types/clinical'
import { H2 } from '../components/ui'
import { Hl } from '../lib/format'

export function Pearls({ m }: { m: OrganClinicalModule }) {
  return (
    <div className="space-y-10">
      <section>
        <H2>Pearls</H2>
        <ol className="grid gap-3 md:grid-cols-2">
          {m.pearls.map((t, i) => (
            <li key={t} className="flex gap-3 rounded-xl border border-line bg-surface p-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-hi/70 text-sm font-semibold text-ink"><Lightbulb size={15} /></span>
              <p className="leading-relaxed text-ink/90"><span className="sr-only">Pearl {i + 1}: </span><Hl text={t} /></p>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <H2>Traps that catch juniors</H2>
        <ul className="space-y-4">
          {m.pitfalls.map(p => (
            <li key={p.trap} className="overflow-hidden rounded-xl border border-line bg-surface">
              <p className="flex items-start gap-2 bg-accent/10 px-4 py-2.5 font-semibold text-ink"><TriangleAlert size={18} className="mt-0.5 shrink-0 text-accent" />{p.trap}</p>
              <dl className="grid gap-px bg-line md:grid-cols-2">
                <div className="bg-surface p-4"><dt className="text-xs font-semibold uppercase tracking-wide text-muted">Why it misleads</dt><dd className="mt-1 text-ink/90"><Hl text={p.why} /></dd></div>
                <div className="bg-surface p-4"><dt className="text-xs font-semibold uppercase tracking-wide text-ok">Do this instead</dt><dd className="mt-1 text-ink"><Hl text={p.fix} /></dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
