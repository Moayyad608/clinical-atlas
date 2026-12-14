import { useId, useState } from 'react'
import type { Plate, Shape } from './plates'

const OUT = 'rgb(var(--ink) / 0.55)'

function Sh({ s, fill, dash }: { s: Shape; fill: string; dash?: boolean }) {
  const common = { fill, stroke: OUT, strokeWidth: dash ? 2 : 1.4, strokeDasharray: dash ? '6 5' : undefined }
  if (s.t === 'ellipse') return <ellipse cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} transform={s.rot ? `rotate(${s.rot} ${s.cx} ${s.cy})` : undefined} {...common} />
  if (s.t === 'rect') return <rect x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r} {...common} />
  if (s.t === 'path') return <path d={s.d} {...common} fill={dash ? 'none' : fill} />
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={s.d} stroke={OUT} strokeWidth={s.w + 2.6} />
      <path d={s.d} stroke={fill} strokeWidth={s.w} />
    </g>
  )
}

export function PlateSvg({ plate, active, onPick, grid = true }: { plate: Plate; active?: string | null; onPick?: (id: string) => void; grid?: boolean }) {
  const gid = useId().replace(/:/g, '')
  return (
    <svg viewBox={plate.viewBox ?? '0 0 400 400'} role="img" aria-label={plate.title} className="h-full w-full">
      {grid && (
        <>
          <defs>
            <pattern id={gid} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="rgb(var(--line))" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${gid})`} />
        </>
      )}
      {plate.clips && <defs>{Object.entries(plate.clips).map(([k, d]) => <clipPath key={k} id={`${gid}-${k}`}><path d={d} /></clipPath>)}</defs>}
      {plate.parts.map(p => {
        const dim = active && active !== p.id
        return (
          <g key={p.id} clipPath={p.clip ? `url(#${gid}-${p.clip})` : undefined} opacity={p.ghost ? (p.solid ? 1 : 0.3) : dim ? 0.2 : 1} style={{ transition: 'opacity .15s', filter: active === p.id ? 'drop-shadow(0 0 4px rgb(var(--accent)))' : undefined, cursor: onPick && !p.ghost ? 'pointer' : undefined }}
            onClick={() => !p.ghost && onPick?.(p.id)} pointerEvents={p.ghost ? 'none' : undefined}>
            {p.shapes.map((s, i) => <Sh key={i} s={s} fill={p.fill} dash={p.dash} />)}
          </g>
        )
      })}
    </svg>
  )
}

/** Plate with a legend. Hover or focus a legend row (or tap the drawing) to isolate a structure and read its clinical note. */
export function PlateView({ plate }: { plate: Plate }) {
  const [hover, setHover] = useState<string | null>(null)
  const [pin, setPin] = useState<string | null>(null)
  const active = hover ?? pin
  const part = plate.parts.find(p => p.id === active)
  const items = plate.parts.filter(p => !p.ghost)
  return (
    <figure className="grid gap-5 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <div className="aspect-square max-h-[30rem] overflow-hidden rounded-xl border border-line bg-surface p-2 md:aspect-auto md:min-h-[24rem]"
        style={plate.viewBox ? { aspectRatio: plate.viewBox.split(' ').slice(2).join('/') } : undefined}>
        <PlateSvg plate={plate} active={active} onPick={id => setPin(pin === id ? null : id)} />
      </div>
      <figcaption className="flex min-w-0 flex-col">
        <h3 className="font-serif text-xl text-ink">{plate.title}</h3>
        <p className="mt-1 text-sm text-muted">{plate.caption}</p>
        <ul className="mt-4 grid gap-1" onMouseLeave={() => setHover(null)}>
          {items.map(p => (
            <li key={p.id}>
              <button onMouseEnter={() => setHover(p.id)} onFocus={() => setHover(p.id)} onBlur={() => setHover(null)} onClick={() => setPin(pin === p.id ? null : p.id)}
                aria-pressed={pin === p.id}
                className={`flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm transition-colors ${active === p.id ? 'bg-brand/10 text-ink' : 'text-ink/80 hover:bg-line/40'}`}>
                <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-ink/40" style={{ background: p.fill === 'none' ? 'transparent' : p.fill, borderStyle: p.dash ? 'dashed' : 'solid' }} />
                {p.label}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 min-h-[4.5rem] rounded-lg border-l-4 border-accent bg-accent/5 px-3 py-2 text-sm leading-relaxed text-ink" aria-live="polite">
          {part ? <><strong className="font-semibold">{part.label}.</strong> {part.note}</> : 'Hover or tap a structure for its clinical significance.'}
        </p>
      </figcaption>
    </figure>
  )
}
