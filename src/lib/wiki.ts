import { useEffect, useState } from 'react'

/** Pictures come live from Wikipedia and Wikimedia Commons (open-licensed). Each keeps its own licence and credit. */
export interface WikiImage { file: string; thumb: string; page: string; license: string; author: string; caption: string; w: number; h: number }

const API = 'https://en.wikipedia.org/w/api.php'
const TTL = 7 * 24 * 3600 * 1000
const JUNK = /^(Commons-logo|Wiki|Question[ _]book|Ambox|Edit-|Padlock|Symbol|Increase2|Decrease2|Nuvola|Emblem|Gnome|Crystal|Folder|Disambig|Portal|Sound-icon|Speaker|P[ _]vip|Cscr|Information[ _]icon|Flag[ _]of|OOjs|Circle-icons|Red[ _]pog|Blue[ _]pog|Green[ _]pog|Merge|Text[ _]document|Lock-|Semi-protection|Stub|Acquire|Gray[ _]check|Yes[ _]check|X[ _]mark|Nobel|Mono[ _]lock|Cc-|Creative[ _]Commons|Status[ _]|Question[ _]mark|Icon|Star[ _]|Searchtool|Magnify|Translation|Loudspeaker|Unbalanced|Wikinews|Wikisource|Wikiquote|Wiktionary|Wikibooks|Wikiversity|Wikispecies|Wikivoyage|Wikidata)/i

const strip = (html?: string) => {
  if (!html) return ''
  const t = typeof DOMParser !== 'undefined' ? new DOMParser().parseFromString(html, 'text/html').body.textContent ?? '' : html.replace(/<[^>]*>/g, '')
  return t.replace(/\s+/g, ' ').trim()
}
async function api(params: Record<string, string>): Promise<any> {
  const r = await fetch(`${API}?${new URLSearchParams({ format: 'json', origin: '*', ...params })}`)
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r.json()
}
const stored = <T,>(key: string): T | null => {
  try { const x = JSON.parse(localStorage.getItem(key) ?? 'null'); return x && Date.now() - x.t < TTL ? (x.v as T) : null } catch { return null }
}
const store = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), v })) } catch { /* storage full or blocked */ } }
const norm = (n: string) => n.replace(/ /g, '_')

const memo = new Map<string, Promise<WikiImage[]>>()
/** Every usable picture in one Wikipedia article, in the order the article shows them. */
export function articleImages(title: string): Promise<WikiImage[]> {
  let p = memo.get(title)
  if (!p) {
    p = (async () => {
      const key = `wiki2:${title}`, hit = stored<WikiImage[]>(key)
      if (hit) return hit
      const j = await api({ action: 'parse', page: title, prop: 'images', redirects: '1' })
      const names = ((j.parse?.images ?? []) as string[]).filter(n => /\.(jpe?g|png|svg|gif|webp)$/i.test(n) && !JUNK.test(n)).slice(0, 45)
      if (!names.length) return []
      const q = await api({ action: 'query', titles: names.map(n => `File:${n}`).join('|'), prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '800' })
      const byName = new Map<string, any>(Object.values(q.query?.pages ?? {}).map((x: any) => [norm(String(x.title).replace(/^File:/, '')), x]))
      const out = names.flatMap(n => {
        const i = byName.get(norm(n))?.imageinfo?.[0]
        if (!i?.thumburl || (i.width ?? 0) < 220 || (i.height ?? 0) < 160) return []
        const m = i.extmetadata ?? {}
        return [{ file: n.replace(/_/g, ' '), thumb: i.thumburl as string, page: (i.descriptionurl as string) ?? '#', license: strip(m.LicenseShortName?.value) || 'See source', author: strip(m.Artist?.value).slice(0, 70), caption: strip(m.ImageDescription?.value).slice(0, 200), w: i.thumbwidth ?? i.width, h: i.thumbheight ?? i.height }]
      })
      store(key, out)
      return out
    })()
    memo.set(title, p)
    p.catch(() => memo.delete(title))
  }
  return p
}

/** Pictures for several articles, de-duplicated, keeping article order. Fails only if every article fails. */
export async function imagesFor(titles: string[]): Promise<WikiImage[]> {
  const res = await Promise.allSettled(titles.map(articleImages))
  if (res.every(r => r.status === 'rejected')) throw new Error('unavailable')
  const seen = new Set<string>()
  return res.flatMap(r => (r.status === 'fulfilled' ? r.value : [])).filter(i => !seen.has(i.file) && !!seen.add(i.file))
}

const leads = new Map<string, Promise<string | null>>()
/** Main picture of an article, used as a thumbnail. */
export function leadImage(title: string): Promise<string | null> {
  let p = leads.get(title)
  if (!p) {
    p = (async () => {
      const key = `wikilead2:${title}`, hit = stored<string | null>(key)
      if (hit) return hit
      const j = await api({ action: 'query', titles: title, prop: 'pageimages', piprop: 'thumbnail', pithumbsize: '480', redirects: '1' })
      const src = (Object.values(j.query?.pages ?? {})[0] as any)?.thumbnail?.source ?? null
      if (src) store(key, src)
      return src
    })()
    leads.set(title, p)
    p.catch(() => leads.delete(title))
  }
  return p
}

export type ImgState = { status: 'loading' | 'ok' | 'error'; images: WikiImage[] }
export function useImages(titles: string[]): ImgState {
  const key = titles.join('|')
  const [s, set] = useState<ImgState>({ status: 'loading', images: [] })
  useEffect(() => {
    let alive = true
    set({ status: 'loading', images: [] })
    imagesFor(key.split('|')).then(images => alive && set({ status: 'ok', images })).catch(() => alive && set({ status: 'error', images: [] }))
    return () => { alive = false }
  }, [key])
  return s
}
export function useLead(title: string): string | null | undefined {
  const [src, set] = useState<string | null | undefined>(undefined)
  useEffect(() => { let alive = true; leadImage(title).then(x => alive && set(x)).catch(() => alive && set(null)); return () => { alive = false } }, [title])
  return src
}
