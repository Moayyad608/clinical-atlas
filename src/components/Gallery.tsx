import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Eye, ExternalLink, ImageOff, X } from 'lucide-react'
import { IMAGERY } from '../data/imagery'
import { href } from '../lib/router'
import { hasTopic, useTopicImages } from '../lib/topic'
import { useLead, type ImgState, type WikiImage } from '../lib/wiki'
import { ModuleIcon } from './ModuleIcon'

const credit = (i: WikiImage) => [i.author, i.license].filter(Boolean).join(', ')
const Look = ({ i, dark = false }: { i: WikiImage; dark?: boolean }) => i.lookFor ? (
  <p className={`mt-1.5 flex gap-1.5 text-sm ${dark ? 'text-white' : 'text-ink'}`}><Eye size={15} className="mt-0.5 shrink-0 text-accent" /><span><strong className="font-semibold">Look for:</strong> {i.lookFor}</span></p>
) : null

export function Lightbox({ images, index, onClose, onIndex }: { images: WikiImage[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const img = images[index], closeBtn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    closeBtn.current?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onIndex((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + images.length) % images.length)
    }
    document.addEventListener('keydown', key)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev }
  }, [index, images.length, onClose, onIndex])
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/85 p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={img.file} onClick={onClose}>
      <div className="flex justify-end"><button ref={closeBtn} onClick={onClose} aria-label="Close" className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"><X size={20} /></button></div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center" onClick={e => e.stopPropagation()}>
        {images.length > 1 && <button aria-label="Previous picture" onClick={() => onIndex((index - 1 + images.length) % images.length)} className="absolute left-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"><ChevronLeft /></button>}
        <img src={img.thumb} alt={img.caption || img.file} className="max-h-full max-w-full rounded-lg bg-white object-contain" />
        {images.length > 1 && <button aria-label="Next picture" onClick={() => onIndex((index + 1) % images.length)} className="absolute right-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"><ChevronRight /></button>}
      </div>
      <div className="mx-auto mt-3 max-w-3xl text-center text-sm text-white/90" onClick={e => e.stopPropagation()}>
        {img.type && <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-white/60">{img.type}</p>}
        <p className="font-medium">{img.caption || img.file}</p>
        <div className="flex justify-center"><Look i={img} dark /></div>
        <p className="mt-1 text-white/60">{credit(img) || 'Wikimedia Commons'} <a className="ml-2 inline-flex items-center gap-1 text-white underline" href={img.page} target="_blank" rel="noreferrer">Source and licence <ExternalLink size={12} /></a></p>
      </div>
    </div>
  )
}

export function States({ s, empty = 'No pictures were found for this topic.' }: { s: ImgState; empty?: string }) {
  if (s.status === 'loading') return <div className="columns-2 gap-4 md:columns-3" aria-busy="true">{[170, 120, 210, 150, 190, 130].map((h, i) => <div key={i} className="mb-4 animate-pulse break-inside-avoid rounded-xl bg-line/60" style={{ height: h }} />)}</div>
  if (s.status === 'error') return <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-5 text-ink/80"><ImageOff className="shrink-0 text-muted" /><p>The pictures could not be loaded. You may be offline, or Wikipedia is blocked on this network. The links to other sources below still work.</p></div>
  if (s.images.length === 0) return <p className="rounded-xl border border-line bg-surface p-5 text-ink/80">{empty}</p>
  return null
}

export function ImageGrid({ images, onOpen }: { images: WikiImage[]; onOpen: (i: number) => void }) {
  return (
    <ul className="columns-2 gap-4 md:columns-3">
      {images.map((im, i) => (
        <li key={im.file} className="mb-4 break-inside-avoid">
          <button onClick={() => onOpen(i)} className="group block w-full overflow-hidden rounded-xl border border-line bg-white text-left shadow-sm transition hover:shadow-md" aria-label={`Open ${im.file}`}>
            <img src={im.thumb} alt={im.caption || im.file} width={im.w} height={im.h} loading="lazy" className="w-full transition duration-300 group-hover:scale-[1.02]" />
          </button>
          <p className="mt-1.5 line-clamp-3 text-xs text-muted">
            {im.type && <span className="mr-1.5 rounded bg-brand/10 px-1.5 py-0.5 font-semibold uppercase tracking-wide text-brand">{im.type}</span>}
            {im.caption || im.file}
          </p>
        </li>
      ))}
    </ul>
  )
}

/** Large picture with a thumbnail strip: the anatomy of the organ (hand-picked pictures first). */
export function AnatomyGallery({ moduleId }: { moduleId: string }) {
  const s = useTopicImages(moduleId, 'anatomy')
  const [sel, setSel] = useState(0), [open, setOpen] = useState(false)
  const imgs = s.images.slice(0, 14), cur = imgs[Math.min(sel, imgs.length - 1)]
  return (
    <section aria-label="Anatomy pictures">
      <States s={s} empty="No anatomy pictures were found." />
      {s.status === 'ok' && cur && (
        <figure>
          <button onClick={() => setOpen(true)} className="block w-full overflow-hidden rounded-2xl border border-line bg-white" aria-label="Enlarge picture">
            <img src={cur.thumb} alt={cur.caption || cur.file} className="mx-auto max-h-[28rem] w-auto max-w-full object-contain" />
          </button>
          <figcaption className="mt-2 text-sm text-muted"><span className="text-ink">{cur.caption || cur.file}</span> {credit(cur) && `(${credit(cur)})`}<Look i={cur} /></figcaption>
          <ul className="mt-3 flex gap-2 overflow-x-auto pb-2" aria-label="More anatomy pictures">
            {imgs.map((im, i) => (
              <li key={im.file} className="shrink-0">
                <button onClick={() => setSel(i)} aria-label={`Show ${im.file}`} aria-current={i === sel} className={`h-20 w-24 overflow-hidden rounded-lg border-2 bg-white ${i === sel ? 'border-brand' : 'border-line opacity-80 hover:opacity-100'}`}>
                  <img src={im.thumb} alt="" loading="lazy" className="h-full w-full object-contain" />
                </button>
              </li>
            ))}
          </ul>
        </figure>
      )}
      {open && <Lightbox images={imgs} index={Math.min(sel, imgs.length - 1)} onClose={() => setOpen(false)} onIndex={setSel} />}
    </section>
  )
}

/** A short row of pictures for one pathology (hand-picked first), with a link to the full set. */
export function TopicPictures({ moduleId, pathId, limit = 6 }: { moduleId: string; pathId: string; limit?: number }) {
  const s = useTopicImages(moduleId, pathId), [open, setOpen] = useState<number | null>(null)
  if (!hasTopic(moduleId, pathId)) return null
  const imgs = s.images.slice(0, limit)
  return (
    <div>
      <States s={s} />
      {imgs.length > 0 && <ImageGrid images={imgs} onOpen={setOpen} />}
      {s.images.length > 0 && <a href={href(moduleId, 'images', pathId)} className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline">All {s.images.length} pictures <ArrowRight size={14} /></a>}
      {open !== null && <Lightbox images={imgs} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </div>
  )
}

/** Organ thumbnail: the lead picture of its Wikipedia article, with an icon while it loads or if it is unavailable. */
export function LeadThumb({ moduleId, className = '' }: { moduleId: string; className?: string }) {
  const src = useLead(IMAGERY[moduleId].lead)
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-line ${className}`}>
      {src ? <img src={src} alt="" loading="lazy" className="h-full w-full object-contain" /> : <ModuleIcon id={moduleId} size={34} className="text-brand/60" />}
    </span>
  )
}
