import { useEffect, useState } from 'react'

/** Pictures come live from Wikipedia and Wikimedia Commons. Each keeps its own licence and credit. */
export interface WikiImage {
  file: string; thumb: string; page: string; license: string; author: string; caption: string; w: number; h: number
  /** Set for hand-picked pictures: kind of picture, what the student must notice, and the editor's rating. */
  type?: string; lookFor?: string; quality?: string; curated?: boolean
}
/** One entry of a hand-picked list: the file name exactly as on its Commons File: page. */
export interface PickInput { file: string; type?: string; caption?: string; look_for?: string; quality?: string }

const WIKI = 'https://en.wikipedia.org/w/api.php'
const COMMONS = 'https://commons.wikimedia.org/w/api.php'
const TTL = 7 * 24 * 3600 * 1000
const JUNK = /^(Commons-logo|Wiki|Question[ _]book|Ambox|Edit-|Padlock|Symbol|Increase2|Decrease2|Nuvola|Emblem|Gnome|Crystal|Folder|Disambig|Portal|Sound-icon|Speaker|P[ _]vip|Cscr|Information[ _]icon|Flag[ _]of|OOjs|Circle-icons|Red[ _]pog|Blue[ _]pog|Green[ _]pog|Merge|Text[ _]document|Lock-|Semi-protection|Stub|Acquire|Gray[ _]check|Yes[ _]check|X[ _]mark|Nobel|Mono[ _]lock|Cc-|Creative[ _]Commons|Status[ _]|Question[ _]mark|Icon|Star[ _]|Searchtool|Magnify|Translation|Loudspeaker|Unbalanced|Wikinews|Wikisource|Wikiquote|Wiktionary|Wikibooks|Wikiversity|Wikispecies|Wikivoyage|Wikidata)/i

const strip = (html?: string) => {
  if (!html) return ''
  const t = typeof DOMParser !== 'undefined' ? new DOMParser().parseFromString(html, 'text/html').body.textContent ?? '' : html.replace(/<[^>]*>/g, '')
  return t.replace(/\s+/g, ' ').trim()
}
async function api(base: string, params: Record<string, string>): Promise<any> {
  const r = await fetch(`${base}?${new URLSearchParams({ format: 'json', origin: '*', ...params })}`)
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r.json()
}
const stored = <T,>(key: string): T | null => {
  try { const x = JSON.parse(localStorage.getItem(key) ?? 'null'); return x && Date.now() - x.t < TTL ? (x.v as T) : null } catch { return null }
}
const store = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), v })) } catch { /* storage full or blocked */ } }
const norm = (n: string) => n.replace(/^File:/i, '').replace(/ /g, '_')

type Info = { thumburl?: string; thumbwidth?: number; thumbheight?: number; width?: number; height?: number; descriptionurl?: string; extmetadata?: Record<string, { value?: string }> }
const toImage = (name: string, i: Info): WikiImage => {
  const m = i.extmetadata ?? {}
  return { file: name.replace(/^File:/i, '').replace(/_/g, ' '), thumb: i.thumburl as string, page: i.descriptionurl ?? '#', license: strip(m.LicenseShortName?.value) || 'See source', author: strip(m.Artist?.value).slice(0, 70), caption: strip(m.ImageDescription?.value).slice(0, 200), w: i.thumbwidth ?? i.width ?? 800, h: i.thumbheight ?? i.height ?? 600 }
}

const memo = new Map<string, Promise<WikiImage[]>>()
/** Every usable picture in one Wikipedia article, in the order the article shows them. */
export function articleImages(title: string): Promise<WikiImage[]> {
  let p = memo.get(title)
  if (!p) {
    p = (async () => {
      const key = `wiki2:${title}`, hit = stored<WikiImage[]>(key)
      if (hit) return hit
      const j = await api(WIKI, { action: 'parse', page: title, prop: 'images', redirects: '1' })
      const names = ((j.parse?.images ?? []) as string[]).filter(n => /\.(jpe?g|png|svg|gif|webp)$/i.test(n) && !JUNK.test(n)).slice(0, 45)
      if (!names.length) return []
      const q = await api(WIKI, { action: 'query', titles: names.map(n => `File:${n}`).join('|'), prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '800' })
      const byName = new Map<string, any>(Object.values(q.query?.pages ?? {}).map((x: any) => [norm(String(x.title)), x]))
      const out = names.flatMap(n => {
        const i = byName.get(norm(n))?.imageinfo?.[0] as Info | undefined
        return !i?.thumburl || (i.width ?? 0) < 220 || (i.height ?? 0) < 160 ? [] : [toImage(n, i)]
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

const picksMemo = new Map<string, Promise<WikiImage[]>>()
/**
 * Checks a hand-picked list against Commons. A name that does not exist (or is not a picture) is dropped, so a wrong name
 * can never break the page. The editor's order, caption and "look for" note are kept.
 */
export function resolvePicks(picks: PickInput[]): Promise<WikiImage[]> {
  const key = picks.map(p => norm(p.file)).join('|')
  let p = picksMemo.get(key)
  if (!p) {
    p = (async () => {
      const ck = `pick2:${key}`, hit = stored<WikiImage[]>(ck)
      if (hit) return hit
      const names = [...new Set(picks.map(x => norm(x.file)))]
      const info = new Map<string, Info>()
      for (let k = 0; k < names.length; k += 40) {
        const q = await api(COMMONS, { action: 'query', titles: names.slice(k, k + 40).map(n => `File:${n}`).join('|'), prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1000', redirects: '1' })
        for (const x of Object.values(q.query?.pages ?? {}) as any[]) { const i = x.imageinfo?.[0]; if (i?.thumburl) info.set(norm(String(x.title)), i) }
        // a redirect resolves to its target title, so also index the original name
        for (const r of (q.query?.redirects ?? []) as { from: string; to: string }[]) { const t = info.get(norm(r.to)); if (t) info.set(norm(r.from), t) }
      }
      const seen = new Set<string>()
      const out = picks.flatMap(pk => {
        const n = norm(pk.file), i = info.get(n)
        if (!i || seen.has(n)) return []
        seen.add(n)
        const im = toImage(n, i)
        return [{ ...im, caption: pk.caption?.trim() || im.caption, type: pk.type, lookFor: pk.look_for, quality: pk.quality, curated: true }]
      })
      store(ck, out)
      return out
    })()
    picksMemo.set(key, p)
    p.catch(() => picksMemo.delete(key))
  }
  return p
}

const leads = new Map<string, Promise<string | null>>()
/** Main picture of an article, used as a thumbnail. */
export function leadImage(title: string): Promise<string | null> {
  let p = leads.get(title)
  if (!p) {
    p = (async () => {
      const key = `wikilead2:${title}`, hit = stored<string | null>(key)
      if (hit) return hit
      const j = await api(WIKI, { action: 'query', titles: title, prop: 'pageimages', piprop: 'thumbnail', pithumbsize: '480', redirects: '1' })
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
export function useLead(title: string): string | null | undefined {
  const [src, set] = useState<string | null | undefined>(undefined)
  useEffect(() => { let alive = true; leadImage(title).then(x => alive && set(x)).catch(() => alive && set(null)); return () => { alive = false } }, [title])
  return src
}
