import { ArrowUpRight, Shuffle } from 'lucide-react'
import { modules } from '../data/organs'
import { SYSTEMS } from '../data/systems'
import { PlateSvg } from '../figures/PlateView'
import { platesFor } from '../figures/plates'
import { href } from '../lib/router'
import { randomCase } from '../lib/search'

export function Home() {
  const cases = modules.reduce((n, m) => n + m.cases.length, 0)
  return (
    <div>
      <section className="chart-paper relative overflow-hidden rounded-2xl border border-line px-6 py-10 sm:px-10 sm:py-14">
        <svg viewBox="0 0 560 60" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 bottom-3 h-14 w-full opacity-70">
          <polyline className="trace" fill="none" stroke="rgb(var(--accent))" strokeWidth="2" strokeLinejoin="round"
            points="0,38 60,38 70,36 78,38 100,38 108,44 114,8 120,52 126,38 170,38 190,30 210,38 270,38 330,38 340,36 348,38 370,38 378,44 384,8 390,52 396,38 440,38 460,30 480,38 560,38" />
        </svg>
        <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">Work the case, not the chapter.</h1>
        <p className="mt-4 max-w-xl text-lg text-ink/80">{modules.length} organ modules for the wards and the exam. Each one gives you a bedside approach, the look-alike diagnoses side by side, drawings and images, and {cases} practice cases.</p>
        <a href={randomCase()} className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg hover:opacity-90"><Shuffle size={16} />Give me a random case</a>
      </section>

      <div className="mt-10 space-y-10">
        {SYSTEMS.map(s => {
          const list = modules.filter(m => m.system === s.id)
          return list.length === 0 ? null : (
            <section key={s.id} aria-labelledby={`sys-${s.id}`}>
              <h2 id={`sys-${s.id}`} className="border-b-2 border-ink pb-1 font-serif text-xl text-ink">{s.label}</h2>
              <ul className="divide-y divide-line">
                {list.map(m => {
                  const plate = platesFor(m.id)[0]
                  return (
                    <li key={m.id}>
                      <a href={href(m.id)} className="group flex items-center gap-5 py-4 hover:bg-line/30 sm:px-2">
                        <span className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-surface ring-1 ring-line sm:h-28 sm:w-28">{plate && <PlateSvg plate={plate} grid={false} />}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-serif text-xl text-ink group-hover:text-brand">{m.name}</span>
                          <span className="mt-0.5 block text-ink/80">{m.presentation}</span>
                          <span className="mt-1.5 block text-sm text-muted">{m.pathologies.length} pathologies, {m.differentials.rows.length} look-alikes compared, {m.cases.length} cases</span>
                        </span>
                        <ArrowUpRight className="shrink-0 text-muted group-hover:text-brand" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
      <p className="mt-12 text-sm text-muted">For teaching and revision. Doses and thresholds were written from general knowledge, so check them against current local guidelines before clinical use.</p>
    </div>
  )
}
