import type { OrganClinicalModule } from '../types/clinical'
import { systemLabel } from '../data/systems'
import { TABS, href, type TabId } from '../lib/router'
import { Overview } from '../tabs/Overview'
import { Approach } from '../tabs/Approach'
import { Pathologies } from '../tabs/Pathologies'
import { Compare } from '../tabs/Compare'
import { Pearls } from '../tabs/Pearls'
import { Practice } from '../tabs/Practice'
import { Images } from '../tabs/Images'
import { References } from '../tabs/References'
import { WhoAmI } from './Study'

export function Module({ m, tab, sub }: { m: OrganClinicalModule; tab: TabId; sub?: string }) {
  return (
    <article>
      <nav aria-label="Breadcrumb" className="text-sm text-muted"><a href="#/" className="hover:underline">Contents</a> <span aria-hidden="true">/</span> {systemLabel(m.system)}</nav>
      <h1 className="mt-1 font-serif text-4xl font-semibold text-ink">{m.name}</h1>
      <p className="mt-2 max-w-3xl text-lg text-ink/80">{m.presentation}</p>
      <div role="tablist" aria-label="Sections" className="-mx-1 mt-6 flex gap-1 overflow-x-auto border-b border-line px-1">
        {TABS.map(t => (
          <a key={t.id} role="tab" aria-selected={t.id === tab} href={href(m.id, t.id)}
            className={`-mb-px shrink-0 border-b-[3px] px-3.5 py-2.5 text-sm font-medium ${t.id === tab ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'}`}>{t.label}</a>
        ))}
      </div>
      <div key={`${m.id}-${tab}`} className="rise mt-8" role="tabpanel">
        {tab === 'overview' && <Overview m={m} />}
        {tab === 'approach' && <Approach m={m} />}
        {tab === 'pathologies' && <Pathologies m={m} sub={sub} />}
        {tab === 'compare' && <><WhoAmI key={m.id} rows={m.differentials.rows} /><Compare m={m} /></>}
        {tab === 'pearls' && <Pearls m={m} />}
        {tab === 'practice' && <Practice m={m} sub={sub} />}
        {tab === 'images' && <Images m={m} sub={sub} />}
        {tab === 'references' && <References m={m} />}
      </div>
    </article>
  )
}
