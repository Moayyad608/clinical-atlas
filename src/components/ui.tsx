import type { ReactNode } from 'react'
import { Hl } from '../lib/format'
import { EcgStrip } from '../figures/Ecg'
import { Decision, Timeline } from '../figures/Charts'
import type { Figure } from '../figures/types'

export const H2 = ({ children, id }: { children: ReactNode; id?: string }) => <h2 id={id} className="mb-3 font-serif text-2xl text-ink">{children}</h2>
export const H3 = ({ children }: { children: ReactNode }) => <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">{children}</h3>
export const Panel = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`rounded-xl border border-line bg-surface p-4 sm:p-5 ${className}`}>{children}</div>

export function Bullets({ items, tone = 'ink' }: { items: string[]; tone?: 'ink' | 'accent' }) {
  return (
    <ul className="space-y-2">
      {items.map(t => (
        <li key={t} className="flex gap-2.5 text-[0.95rem] leading-relaxed text-ink/90">
          <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tone === 'accent' ? 'bg-accent' : 'bg-brand'}`} />
          <span><Hl text={t} /></span>
        </li>
      ))}
    </ul>
  )
}

export function FigureBlock({ fig }: { fig: Figure }) {
  return (
    <Panel>
      <h3 className="mb-4 font-serif text-lg text-ink">{fig.title}</h3>
      {fig.kind === 'ecg' && <div className="grid gap-4 md:grid-cols-2">{fig.strips.map(s => <EcgStrip key={s.label} {...s} />)}</div>}
      {fig.kind === 'timeline' && <Timeline {...fig} />}
      {fig.kind === 'decision' && <Decision node={fig.root} />}
    </Panel>
  )
}
