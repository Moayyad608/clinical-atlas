import { useEffect, useState, type ReactNode } from 'react'
import { Eye } from 'lucide-react'
import { imagesFor, type WikiImage } from '../lib/wiki'
import { Lightbox } from './Gallery'

export type Slot = 'main' | 'mech' | 'dx' | 'tx'
const TX = /stent|\bpci\b|angioplasty|surg|drain|chest tube|catheter|ligation|banding|resection|ectomy|graft|bypass|dialysis|intubat|otomy|ostomy|scopic repair|decompress|thrombectomy|centesis|coiling|nebuli|inhaler|collar|filter/i
const DX = /ecg|ekg|electrocardio|x-?ray|radiograph|\bct\b|ct[ _-]|\bmri\b|angiogra|ultraso|echocardio|sonogra|endoscop|smear|micrograph|fundus|gram stain/i
const MECH = /diagram|mechanism|schem|illustration|pathophys|patholog|histo|plaque|gross|specimen|anatom|\.svg|blausen/i
const NOT_CLINICAL = /portrait|statue|signature|\bstamp\b|memorial/i
const text = (i: WikiImage) => `${i.type ?? ''} ${i.file} ${i.caption}`

/** Sorts one topic's pictures into page sections. A picture is used once; a section with no matching picture stays empty. */
export function assign(topic: WikiImage[], procedures: WikiImage[]): Record<Slot, WikiImage[]> {
  const out: Record<Slot, WikiImage[]> = { main: [], mech: [], dx: [], tx: [] }
  const used = new Set<string>()
  const put = (s: Slot, i: WikiImage) => { if (out[s].length < 2 && !used.has(i.file)) { out[s].push(i); used.add(i.file) } }
  const pool = topic.filter(i => !NOT_CLINICAL.test(text(i)))
  for (const i of pool) { const t = text(i); if (TX.test(t)) put('tx', i); else if (DX.test(t)) put('dx', i); else if (MECH.test(t)) put('mech', i) }
  for (const i of procedures) if (TX.test(text(i)) && !NOT_CLINICAL.test(text(i))) put('tx', i)
  const first = pool.find(i => !used.has(i.file))
  if (first) put('main', first)
  return out
}

export function useArticles(titles: string[]): WikiImage[] {
  const [imgs, set] = useState<WikiImage[]>([])
  const key = titles.join('|')
  useEffect(() => {
    let alive = true
    set([])
    if (key) imagesFor(key.split('|')).then(x => alive && set(x)).catch(() => {})
    return () => { alive = false }
  }, [key])
  return imgs
}

/** A section with its own pictures beside it (below it on a phone). */
export function Beside({ images = [], children }: { images?: WikiImage[]; children: ReactNode }) {
  const [open, setOpen] = useState<number | null>(null)
  if (!images.length) return <>{children}</>
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="min-w-0">{children}</div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        {images.map((im, k) => (
          <figure key={im.file}>
            <button onClick={() => setOpen(k)} aria-label={`Open ${im.file}`} className="block w-full overflow-hidden rounded-xl border border-line bg-white">
              <img src={im.thumb} alt={im.caption || im.file} loading="lazy" className="mx-auto max-h-64 w-full object-contain" />
            </button>
            <figcaption className="mt-1.5 text-xs text-muted">
              <span className="line-clamp-3">{im.caption || im.file}</span>
              {im.lookFor && <span className="mt-1 flex gap-1 text-ink"><Eye size={13} className="mt-0.5 shrink-0 text-accent" />{im.lookFor}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      {open !== null && images[open] && <Lightbox images={images} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </div>
  )
}
