import { useEffect } from 'react'
import { save } from '../lib/progress'
import { useMemo, useState } from 'react'
import { ArrowLeft, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import type { OrganClinicalModule, SimCase } from '../types/clinical'
import { Bullets, H2, H3, Panel } from '../components/ui'
import { Hl } from '../lib/format'
import { href } from '../lib/router'

/** Seeded Fisher-Yates shuffle: option order changes every attempt, answers are tracked by their original index. */
function rng(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
function shuffled(n: number, seed: number) { const a = Array.from({ length: n }, (_, i) => i), r = rng(seed); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

function Run({ c, back }: { c: SimCase; back: string }) {
  const [step, setStep] = useState(0), [picks, setPicks] = useState<(number | null)[]>([null, null, null, null])
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 2 ** 32))
  const orders = useMemo(() => c.checkpoints.map((k, i) => shuffled(k.options.length, seed + i * 7919)), [c, seed])
  const done = step >= c.checkpoints.length, cp = c.checkpoints[Math.min(step, c.checkpoints.length - 1)], picked = picks[step] ?? null
  const score = picks.filter((p, i) => p !== null && c.checkpoints[i].options[p].correct).length
  useEffect(() => { if (done) save(c.id, score, c.checkpoints.length, location.hash, c.title) }, [done])
  const restart = () => { setSeed(Math.floor(Math.random() * 2 ** 32)); setStep(0); setPicks([null, null, null, null]) }
  return (
    <div className="space-y-6">
      <a href={back} className="inline-flex items-center gap-1 text-sm text-brand hover:underline"><ArrowLeft size={14} />All cases</a>
      <Panel className="chart-paper">
        <h2 className="font-serif text-2xl text-ink">{c.title}</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-ink/90">{c.vignette}</p>
        <dl className="mt-4 flex flex-wrap gap-2">
          {c.vitals.map(v => <div key={v.label} className="rounded-lg border border-line bg-surface px-3 py-1.5"><dt className="text-xs text-muted">{v.label}</dt><dd className="font-semibold text-ink"><Hl text={v.value} /></dd></div>)}
        </dl>
        <ol className="mt-4 flex gap-1.5" aria-label="Progress">{c.checkpoints.map((k, i) => <li key={k.stage} className={`h-1.5 flex-1 rounded-full ${i < step || done ? 'bg-brand' : i === step ? 'bg-brand/40' : 'bg-line'}`} />)}</ol>
      </Panel>

      {c.checkpoints.slice(0, step).map(k => (
        <div key={k.stage} className="rounded-lg border-l-4 border-line bg-line/30 px-4 py-2.5 text-sm"><p className="text-xs font-semibold uppercase tracking-wide text-muted">{k.stage}: findings</p><p className="mt-0.5 text-ink/90">{k.reveal}</p></div>
      ))}

      {!done && (
        <Panel>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">Decision {step + 1} of 4: {cp.stage}</p>
          <p className="mt-2 text-ink/90">{cp.reveal}</p>
          <p className="mt-4 font-serif text-xl text-ink">{cp.prompt}</p>
          <div className="mt-3 space-y-2">
            {orders[step].map((oi, di) => {
              const o = cp.options[oi], shown = picked !== null
              const tone = !shown ? 'border-line hover:border-brand' : o.correct ? 'border-ok bg-ok/10' : oi === picked ? 'border-accent bg-accent/10' : 'border-line opacity-90'
              return (
                <button key={oi} disabled={shown} aria-pressed={oi === picked} onClick={() => setPicks(p => p.map((v, k) => (k === step ? oi : v)))} className={`block w-full rounded-xl border-2 p-3.5 text-left ${tone}`}>
                  <span className="flex items-start gap-3 text-ink"><span className="font-semibold text-muted">{String.fromCharCode(65 + di)}</span><span className="flex-1">{o.text}</span>
                    {shown && (o.correct ? <CheckCircle2 size={18} className="shrink-0 text-ok" aria-label="Correct" /> : oi === picked ? <XCircle size={18} className="shrink-0 text-accent" aria-label="Your answer, incorrect" /> : null)}</span>
                  {shown && <span className="mt-2 block pl-6 text-sm leading-relaxed text-ink/85">{o.feedback}</span>}
                </button>
              )
            })}
          </div>
          {picked !== null && (
            <div className="mt-4 rounded-xl bg-hi/30 p-4">
              <p className="text-ink"><strong>The reasoning.</strong> {cp.teaching}</p>
              <button onClick={() => setStep(step + 1)} className="mt-3 rounded-full bg-ink px-5 py-2 text-sm font-medium text-bg">{step === 3 ? 'See the debrief' : 'Next decision'}</button>
            </div>
          )}
        </Panel>
      )}

      {done && (
        <Panel className="border-t-4 border-t-brand">
          <h3 className="font-serif text-2xl text-ink">Debrief</h3>
          <p className="mt-2 text-ink"><strong>Diagnosis:</strong> {c.debrief.diagnosis}</p>
          <p className="mt-1 text-sm text-muted">The look-alikes in play: {c.targetDifferential}</p>
          <p className="mt-3 font-semibold text-ink">{score} of 4 decisions correct</p>
          <ul className="mt-1 space-y-1 text-sm">{c.checkpoints.map((k, i) => { const ok = picks[i] !== null && k.options[picks[i] as number].correct; return <li key={k.stage} className="flex items-center gap-2">{ok ? <CheckCircle2 size={15} className="text-ok" /> : <XCircle size={15} className="text-accent" />}{k.stage}</li> })}</ul>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div><H3>Where the diagnosis turned</H3><Bullets items={c.debrief.pivots} /></div>
            <div><H3>Look-alikes ruled out</H3><Bullets items={c.debrief.mimicsExcluded} /></div>
            <div className="md:col-span-2"><H3>Take home</H3><Bullets items={c.debrief.takeaways} /></div>
          </div>
          <button onClick={restart} className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm"><RotateCcw size={14} />Try again (options reshuffle)</button>
        </Panel>
      )}
    </div>
  )
}

export function Practice({ m, sub }: { m: OrganClinicalModule; sub?: string }) {
  const c = m.cases.find(x => x.id === sub)
  if (c) return <Run key={c.id} c={c} back={href(m.id, 'practice')} />
  return (
    <div>
      <H2>Practice cases</H2>
      <p className="mb-4 max-w-2xl text-ink/80">Each case runs in four decisions: stabilize, ask the question that discriminates, choose the next test, and treat while checking what could do harm. You get an explanation for every option.</p>
      <ul className="grid gap-3 md:grid-cols-2">
        {m.cases.map((k, i) => (
          <li key={k.id}>
            <a href={href(m.id, 'practice', k.id)} className="block h-full rounded-xl border border-line bg-surface p-4 hover:border-brand">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">Case {i + 1}</span>
              <span className="mt-1 block font-serif text-lg text-ink">{k.title}</span>
              <span className="mt-1 line-clamp-3 block text-sm text-ink/80">{k.vignette}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
