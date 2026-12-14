import { useId } from 'react'
import type { EcgVariant } from './types'

interface Cfg { p: number; pr: number; q: number; r: number; s: number; w: number; st: number; shape: 'flat' | 'convex' | 'concave'; t: number; tc: number; tw: number }
const BASE: Cfg = { p: 0.12, pr: 0, q: 1, r: 1, s: 1, w: 1, st: 0, shape: 'flat', t: 0.28, tc: 0.55, tw: 0.06 }
const CFG: Record<Exclude<EcgVariant, 'sine'>, Cfg> = {
  normal: BASE,
  stemi: { ...BASE, q: 1.6, st: 0.5, shape: 'convex', t: 0.3, tc: 0.52, tw: 0.08 },
  pericarditis: { ...BASE, pr: -0.16, st: 0.5, shape: 'concave', t: 0.1, tc: 0.54, tw: 0.04 },
  peaked: { ...BASE, p: 0.07, t: 0.78, tc: 0.54, tw: 0.034 },
  wide: { ...BASE, p: 0.02, q: 0.6, r: 0.8, s: 1.3, w: 6, t: 0.22, tc: 0.66, tw: 0.07 }
}
const g = (t: number, c: number, w: number) => Math.exp(-((t - c) * (t - c)) / (2 * w * w))
const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x) }

function beat(t: number, v: EcgVariant): number {
  if (v === 'sine') return 0.55 * Math.sin(2 * Math.PI * t)
  const c = CFG[v]
  const win = sm(0.29, 0.33, t) * (1 - sm(0.45, 0.5, t))
  const shape = c.shape === 'convex' ? 1 + 0.5 * g(t, 0.38, 0.06) : c.shape === 'concave' ? 0.5 + 0.5 * Math.min(1, ((t - 0.4) / 0.12) ** 2) : 1
  return c.p * g(t, 0.13, 0.03) + c.pr * (sm(0.15, 0.19, t) - sm(0.2, 0.22, t)) - 0.12 * c.q * g(t, 0.215, 0.008 * (c.w > 1 ? c.w : 1))
    + c.r * g(t, 0.24, 0.011 * c.w) - 0.22 * c.s * g(t, 0.268 + (c.w - 1) * 0.008, 0.01 * c.w) + c.st * win * shape + c.t * g(t, c.tc, c.tw)
}

export function EcgStrip({ variant, label, note }: { variant: EcgVariant; label: string; note: string }) {
  const id = useId().replace(/:/g, ''), W = 560, H = 130, BEAT = variant === 'sine' ? 112 : 140
  const pts: string[] = []
  for (let x = 0; x <= W; x += 2) pts.push(`${x},${(86 - 64 * beat((x % BEAT) / BEAT, variant)).toFixed(1)}`)
  return (
    <figure className="min-w-0">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="w-full rounded-lg border border-line bg-surface">
        <defs>
          <pattern id={`${id}s`} width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="#e58f8f" strokeOpacity=".28" strokeWidth=".6" /></pattern>
          <pattern id={`${id}b`} width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#e58f8f" strokeOpacity=".55" strokeWidth=".9" /></pattern>
        </defs>
        <rect width={W} height={H} fill={`url(#${id}s)`} /><rect width={W} height={H} fill={`url(#${id}b)`} />
        <polyline points={pts.join(' ')} fill="none" stroke="rgb(var(--ink))" strokeWidth="1.9" strokeLinejoin="round" />
      </svg>
      <figcaption className="mt-2 text-sm"><strong className="text-ink">{label}.</strong> <span className="text-muted">{note}</span></figcaption>
    </figure>
  )
}
