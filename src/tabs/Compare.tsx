import { useState } from 'react'
import type { OrganClinicalModule, DifferentialRow } from '../types/clinical'
import { H2 } from '../components/ui'
import { Hl } from '../lib/format'

const ROWS: { key: keyof DifferentialRow; label: string; danger?: boolean }[] = [
  { key: 'history', label: 'Key history' }, { key: 'exam', label: 'Exam findings' }, { key: 'ecgLabs', label: 'ECG and labs' },
  { key: 'imagingFirstLine', label: 'First-line imaging' }, { key: 'imagingGoldStandard', label: 'Gold standard' }, { key: 'contraindications', label: 'Do not', danger: true }
]

export function Compare({ m }: { m: OrganClinicalModule }) {
  const all = m.differentials.rows, [sel, setSel] = useState<string[]>([])
  const rows = sel.length >= 2 ? all.filter(r => sel.includes(r.condition)) : all
  const toggle = (c: string) => setSel(s => (s.includes(c) ? s.filter(x => x !== c) : s.length >= 3 ? [...s.slice(1), c] : [...s, c]))
  return (
    <div>
      <H2>{m.differentials.title}</H2>
      <p className="mb-3 max-w-2xl text-ink/80">Pick two or three conditions to compare them side by side, or leave everything unselected to see the whole table.</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {all.map(r => (
          <button key={r.condition} aria-pressed={sel.includes(r.condition)} onClick={() => toggle(r.condition)}
            className={`rounded-full border px-3 py-1 text-sm ${sel.includes(r.condition) ? 'border-brand bg-brand text-bg' : 'border-line bg-surface text-ink/80 hover:border-ink/50'}`}>{r.condition.split(' (')[0].split(':')[0]}</button>
        ))}
        {sel.length > 0 && <button onClick={() => setSel([])} className="rounded-full px-3 py-1 text-sm text-accent underline">Clear</button>}
      </div>
      <div className="overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 w-32 bg-surface p-3" />
              {rows.map(r => <th key={r.condition} className="min-w-[13rem] border-l border-line bg-brand/10 p-3 align-bottom font-serif text-base text-ink">{r.condition}</th>)}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(f => (
              <tr key={f.key} className="border-t border-line align-top">
                <th scope="row" className={`sticky left-0 z-10 bg-surface p-3 text-xs font-semibold uppercase tracking-wide ${f.danger ? 'text-accent' : 'text-muted'}`}>{f.label}</th>
                {rows.map(r => <td key={r.condition} className={`border-l border-line p-3 leading-relaxed ${f.danger ? 'bg-accent/5 text-ink' : 'text-ink/90'}`}><Hl text={String(r[f.key])} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
