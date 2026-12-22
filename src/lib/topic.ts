import { useEffect, useState } from 'react'
import { IMAGERY } from '../data/imagery'
import { PICKS, type SourcePage } from '../data/picks'
import { imagesFor, resolvePicks, type ImgState, type WikiImage } from './wiki'

const same = (a: string, b: string) => a.toLowerCase().replace(/[ _]/g, '') === b.toLowerCase().replace(/[ _]/g, '')
export const topicKey = (moduleId: string, key: string) => `${moduleId}/${key}`
export const topicSources = (moduleId: string, key: string): SourcePage[] => PICKS[topicKey(moduleId, key)]?.sources ?? []
export const hasTopic = (moduleId: string, key: string) => !!(PICKS[topicKey(moduleId, key)]?.commons.length || (key === 'anatomy' ? IMAGERY[moduleId]?.anatomy.length : IMAGERY[moduleId]?.topics[key]?.length))

/** Pictures for one topic: the hand-picked ones first (in the editor's order), then the pictures of the matching Wikipedia articles. */
export function useTopicImages(moduleId: string, key: string): ImgState {
  const [s, set] = useState<ImgState>({ status: 'loading', images: [] })
  useEffect(() => {
    let alive = true
    set({ status: 'loading', images: [] })
    const titles = key === 'anatomy' ? IMAGERY[moduleId]?.anatomy ?? [] : IMAGERY[moduleId]?.topics[key] ?? []
    const picks = PICKS[topicKey(moduleId, key)]?.commons ?? []
    Promise.allSettled([picks.length ? resolvePicks(picks) : Promise.resolve([] as WikiImage[]), titles.length ? imagesFor(titles) : Promise.resolve([] as WikiImage[])]).then(([a, b]) => {
      if (!alive) return
      if (a.status === 'rejected' && b.status === 'rejected') return set({ status: 'error', images: [] })
      const cur = a.status === 'fulfilled' ? a.value : [], rest = b.status === 'fulfilled' ? b.value : []
      set({ status: 'ok', images: [...cur, ...rest.filter(r => !cur.some(c => same(c.file, r.file)))] })
    })
    return () => { alive = false }
  }, [moduleId, key])
  return s
}
