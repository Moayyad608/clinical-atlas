import { ExternalLink } from 'lucide-react'
import type { OrganClinicalModule } from '../types/clinical'
import { H2 } from '../components/ui'

const GROUPS = [
  { kind: 'Guideline', title: 'Society guidelines' }, { kind: 'PubMed', title: 'Landmark papers and search terms' }, { kind: 'UpToDate', title: 'UpToDate topics' }
] as const

export function References({ m }: { m: OrganClinicalModule }) {
  return (
    <div className="space-y-8">
      <p className="max-w-2xl text-ink/80">Each link opens a live PubMed or UpToDate search for the named document, so it always lands on the current version. Check the date of the latest edition before you quote a threshold.</p>
      {GROUPS.map(g => {
        const list = m.references.filter(r => r.kind === g.kind)
        return list.length === 0 ? null : (
          <section key={g.kind}>
            <H2>{g.title}</H2>
            <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
              {list.map(r => (
                <li key={r.title}>
                  <a href={r.url} target="_blank" rel="noreferrer" className="flex items-start gap-3 p-3.5 hover:bg-line/30">
                    <ExternalLink size={16} className="mt-1 shrink-0 text-brand" />
                    <span><span className="block text-ink">{r.title}</span><span className="block text-sm text-muted">{r.source}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
