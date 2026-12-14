import type { DecisionNode, DecisionResult, Tone } from './types'
import { Hl } from '../lib/format'

export const TONE: Record<Tone, string> = {
  go: 'bg-ok/15 border-ok/60 text-ink',
  info: 'bg-brand/10 border-brand/50 text-ink',
  warn: 'bg-warn/20 border-warn/70 text-ink',
  stop: 'bg-accent/10 border-accent/70 text-ink'
}
const BAR: Record<Tone, string> = { go: 'bg-ok', info: 'bg-brand', warn: 'bg-warn', stop: 'bg-accent' }

export function Timeline({ unit, max, ticks, bars, note }: { unit: string; max: number; ticks: number[]; bars: { from: number; to: number; label: string; tone: Tone; row: number }[]; note?: string }) {
  const rows = Math.max(...bars.map(b => b.row)) + 1
  return (
    <div>
      <div className="relative" style={{ height: rows * 44 + 26 }}>
        {ticks.map(t => (
          <div key={t} className="absolute top-0 bottom-6 border-l border-dashed border-line" style={{ left: `${(t / max) * 100}%` }}>
            <span className="absolute -bottom-6 -translate-x-1/2 text-xs text-muted">{t} {unit}</span>
          </div>
        ))}
        {bars.map(b => (
          <div key={b.label} className={`absolute flex h-9 items-center overflow-hidden rounded-md px-2 text-xs font-medium text-white ${BAR[b.tone]}`}
            style={{ top: b.row * 44, left: `${(b.from / max) * 100}%`, width: `${((b.to - b.from) / max) * 100}%`, minWidth: 8 }} title={b.label}>
            <span className="whitespace-nowrap">{b.label}</span>
          </div>
        ))}
      </div>
      {note && <p className="mt-3 text-sm text-muted">{note}</p>}
    </div>
  )
}

const isResult = (x: DecisionNode | DecisionResult): x is DecisionResult => 'result' in x
export function Decision({ node }: { node: DecisionNode }) {
  return (
    <div>
      <div className="inline-block max-w-full rounded-lg border-2 border-ink/70 bg-surface px-3 py-2">
        <p className="text-sm font-semibold text-ink"><Hl text={node.q} /></p>
        {node.hint && <p className="mt-0.5 text-xs text-muted">{node.hint}</p>}
      </div>
      <ul className="ml-4 mt-2 space-y-3 border-l-2 border-ink/25 pl-4">
        {node.options.map(o => (
          <li key={o.label} className="relative">
            <span className="absolute -left-4 top-3 h-0.5 w-4 bg-ink/25" />
            <p className="mb-1.5 inline-block rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-surface"><Hl text={o.label} /></p>
            {isResult(o.to)
              ? <div className={`rounded-lg border px-3 py-2 text-sm ${TONE[o.to.tone]}`}><strong>{o.to.result}.</strong> <Hl text={o.to.detail} /></div>
              : <Decision node={o.to} />}
          </li>
        ))}
      </ul>
    </div>
  )
}
