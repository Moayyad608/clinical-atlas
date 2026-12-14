import { useEffect, useState } from 'react'

export const TABS = [
  { id: 'overview', label: 'Overview' }, { id: 'approach', label: 'Bedside approach' }, { id: 'pathologies', label: 'Pathologies' },
  { id: 'compare', label: 'Compare' }, { id: 'pearls', label: 'Pearls and traps' }, { id: 'practice', label: 'Practice cases' },
  { id: 'images', label: 'Image atlas' }, { id: 'references', label: 'References' }
] as const
export type TabId = (typeof TABS)[number]['id']
export type Route = { page: 'home' } | { page: 'module'; id: string; tab: TabId; sub?: string }

const parse = (): Route => {
  const [a, id, tab, sub] = location.hash.replace(/^#\/?/, '').split('/')
  if (a === 'm' && id) return { page: 'module', id, tab: (TABS.some(t => t.id === tab) ? tab : 'overview') as TabId, sub: sub ? decodeURIComponent(sub) : undefined }
  return { page: 'home' }
}
export const href = (id: string, tab: TabId = 'overview', sub?: string) => `#/m/${id}/${tab}${sub ? `/${encodeURIComponent(sub)}` : ''}`

export function useRoute(): Route {
  const [r, setR] = useState<Route>(parse)
  useEffect(() => {
    const on = () => { setR(parse()); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return r
}
export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = () => {
    const n = !dark
    setDark(n)
    document.documentElement.classList.toggle('dark', n)
    try { localStorage.setItem('theme', n ? 'dark' : 'light') } catch { /* storage unavailable */ }
  }
  return { dark, toggle }
}
