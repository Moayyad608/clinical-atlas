import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { modules } from '../data/organs'
import { SYSTEMS } from '../data/systems'
import { ModuleIcon } from './ModuleIcon'
import { href, useTheme, type Route } from '../lib/router'
import { search } from '../lib/search'

function SearchBox() {
  const [q, setQ] = useState(''), [open, setOpen] = useState(false), [sel, setSel] = useState(0)
  const hits = search(q), box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const out = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); box.current?.querySelector('input')?.focus() } }
    document.addEventListener('mousedown', out); document.addEventListener('keydown', key)
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', key) }
  }, [])
  const go = (h: string) => { location.hash = h; setQ(''); setOpen(false) }
  return (
    <div ref={box} className="relative w-full max-w-xl">
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
      <input value={q} onChange={e => { setQ(e.target.value); setOpen(true); setSel(0) }} onFocus={() => setOpen(true)} aria-label="Search diagnoses, presentations and cases"
        placeholder="Search a presentation, diagnosis or case" role="combobox" aria-expanded={open && hits.length > 0} aria-controls="search-list"
        onKeyDown={e => {
          if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(s + 1, hits.length - 1)) }
          if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(s - 1, 0)) }
          if (e.key === 'Enter' && hits[sel]) go(hits[sel].link)
          if (e.key === 'Escape') setOpen(false)
        }}
        className="w-full rounded-full border border-line bg-surface py-2 pl-9 pr-3 text-sm placeholder:text-muted" />
      {open && hits.length > 0 && (
        <ul id="search-list" role="listbox" className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
          {hits.map((h, i) => (
            <li key={h.link + h.label} role="option" aria-selected={i === sel}>
              <button onMouseEnter={() => setSel(i)} onClick={() => go(h.link)} className={`flex w-full items-baseline gap-3 px-3 py-2 text-left text-sm ${i === sel ? 'bg-brand/10' : ''}`}>
                <span className="w-20 shrink-0 text-xs font-semibold text-brand">{h.kind}</span>
                <span className="min-w-0"><span className="block truncate text-ink">{h.label}</span><span className="block truncate text-xs text-muted">{h.where}</span></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Contents({ activeId, onNavigate }: { activeId?: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Contents" className="space-y-5 text-sm">
      {SYSTEMS.map(s => {
        const list = modules.filter(m => m.system === s.id)
        return list.length === 0 ? null : (
          <div key={s.id}>
            <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wide text-muted">{s.label}</p>
            <ul>
              {list.map(m => {
                return (
                  <li key={m.id}>
                    <a href={href(m.id)} onClick={onNavigate} aria-current={activeId === m.id ? 'page' : undefined}
                      className={`flex items-center gap-2.5 rounded-md px-2 py-1.5 ${activeId === m.id ? 'bg-brand/10 font-semibold text-ink' : 'text-ink/80 hover:bg-line/50'}`}>
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-brand/10 text-brand"><ModuleIcon id={m.id} size={16} /></span>
                      {m.name}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}

export function Shell({ route, children }: { route: Route; children: ReactNode }) {
  const { dark, toggle } = useTheme()
  const [drawer, setDrawer] = useState(false)
  const activeId = route.page === 'module' ? route.id : undefined
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-[88rem] items-center gap-3 px-4 py-2.5">
          <button className="rounded-md p-2 lg:hidden" aria-label="Open contents" onClick={() => setDrawer(true)}><Menu size={20} /></button>
          <a href="#/" className="flex shrink-0 items-center gap-2 font-serif text-lg font-semibold text-ink">
            <svg width="30" height="20" viewBox="0 0 30 20" aria-hidden="true"><path d="M0 11 H7 L10 3 L14 17 L17 9 H30" fill="none" stroke="rgb(var(--accent))" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" /></svg>
            <span className="hidden sm:inline">Clinical Reasoning Atlas</span>
          </a>
          <div className="flex flex-1 justify-center"><SearchBox /></div>
          <a href="./room.html" className="whitespace-nowrap rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-bg">Patient room</a>
          <button onClick={toggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} className="rounded-md p-2 text-muted hover:text-ink">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
        </div>
      </header>
      <div className="mx-auto flex max-w-[88rem] gap-8 px-4">
        <aside className="sticky top-16 hidden h-[calc(100vh-4.5rem)] w-64 shrink-0 overflow-y-auto py-6 lg:block"><Contents activeId={activeId} /></aside>
        <main className="min-w-0 flex-1 py-6">{children}</main>
      </div>
      {drawer && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Contents">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-bg p-4">
            <button className="mb-3 rounded-md p-2" aria-label="Close contents" onClick={() => setDrawer(false)}><X size={20} /></button>
            <Contents activeId={activeId} onNavigate={() => setDrawer(false)} />
          </div>
        </div>
      )}
    </div>
  )
}
