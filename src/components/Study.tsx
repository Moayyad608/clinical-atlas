import { useState, type MouseEvent, type ReactNode } from 'react'
import { t } from '../lib/i18n'
import type { DifferentialRow } from '../types/clinical'

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ block: 'start' })

export function Study({ children }: { children: ReactNode }) {
  const [recall, setRecall] = useState(false)
  const reveal = (e: MouseEvent) => (e.target as HTMLElement).closest('.secret li, p.secret')?.classList.toggle('shown')
  return (
    <div className={recall ? 'recall space-y-8' : 'space-y-8'} onClick={reveal}>
      <div className="sticky z-20 -mx-1 flex gap-2 overflow-x-auto border-b border-line bg-bg px-1 py-2" style={{ top: 'calc(env(safe-area-inset-top, 0px) + var(--head, 0px))' }}>
        <button aria-pressed={recall} onClick={() => setRecall(!recall)} className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold ${recall ? 'bg-accent text-bg' : 'bg-ink text-bg'}`}>{recall ? t('Show all', 'اعرض الكل') : t('Test myself', 'اختبر نفسي')}</button>
        {[['def', 'Definition'], ['why', 'Causes'], ['mech', 'Mechanism'], ['dx', 'Diagnosis'], ['tx', 'Treatment']].map(([id, t]) => (
          <button key={id} onClick={() => go(id)} className="shrink-0 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm">{t}</button>
        ))}
      </div>
      {recall && <p className="text-sm text-muted">Say the answer first, then tap a blurred line to check it.</p>}
      {children}
    </div>
  )
}

export function WhoAmI({ rows }: { rows: DifferentialRow[] }) {
  const [n, setN] = useState(0)
  const [pick, setPick] = useState<string>()
  const [score, setScore] = useState(0)
  if (rows.length < 2) return null
  const r = rows[(n * (rows.length > 3 ? 3 : 1) + 1) % rows.length]
  return (
    <section className="mb-8 rounded-2xl border-2 border-brand/40 bg-surface p-4 sm:p-6">
      <div className="flex justify-between gap-3"><h2 className="font-serif text-2xl">Which one is it?</h2><span className="text-sm text-muted">{score} right</span></div>
      <dl key={n} className="rise mt-3 space-y-2">
        {([['History', r.history], ['Exam', r.exam], ['ECG and labs', r.ecgLabs]] as const).map(([k, v]) => <div key={k}><dt className="text-sm font-semibold text-muted">{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        {rows.map(x => (
          <button key={x.condition} disabled={!!pick} onClick={() => { setPick(x.condition); if (x === r) setScore(score + 1) }}
            className={`rounded-full border px-3.5 py-1.5 text-sm ${pick && x === r ? 'border-ok bg-ok/15 font-semibold' : pick === x.condition ? 'border-accent bg-accent/15' : 'border-line'}`}>{x.condition}</button>
        ))}
      </div>
      {pick && <div className="rise mt-4" role="status"><p><strong>{pick === r.condition ? 'Correct.' : `It is ${r.condition}.`}</strong> First imaging: {r.imagingFirstLine}</p><button onClick={() => { setPick(undefined); setN(n + 1) }} className="mt-3 rounded-full bg-ink px-4 py-1.5 text-sm text-bg">Next patient</button></div>}
    </section>
  )
}
