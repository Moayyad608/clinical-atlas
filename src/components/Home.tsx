import { useState } from 'react'
import { modules } from '../data/organs'
import { SYSTEMS } from '../data/systems'
import { LeadThumb } from './Gallery'
import { WhoAmI } from './Study'
import { href } from '../lib/router'
import { randomCase } from '../lib/search'
import { load } from '../lib/progress'
import { t, dir, switchLang } from '../lib/i18n'

const roomPassed = () => { try { return Object.values(JSON.parse(localStorage.getItem('bay3m') || '{}') as Record<string, Record<string, number>>).flatMap(Object.values).filter(v => v >= 70).length } catch { return 0 } }

export function Home() {
  const [id, setId] = useState(modules[0].id), [sys, setSys] = useState('all'), [q, setQ] = useState(() => Math.floor(Math.random() * modules.length))
  const m = modules.find(x => x.id === id)!, seen = Object.values(load()), due = seen.filter(r => r.due <= Date.now())
  const total = modules.reduce((n, x) => n + x.cases.length, 0)
  const tried = (x: string) => seen.filter(r => r.to.startsWith(`#/m/${x}/`)).length
  const chip = (on: boolean) => `shrink-0 rounded-full border px-3.5 py-2 text-sm transition ${on ? 'border-brand bg-brand text-bg' : 'border-line bg-surface hover:border-brand'}`
  return (
    <div className="space-y-12">
      <div className="flex justify-end"><button onClick={switchLang} className="rounded-full border border-line bg-surface px-4 py-2 text-sm">{t('العربية', 'English')}</button></div>
      <section dir={dir} className="monitor overflow-hidden rounded-3xl p-5 sm:p-10">
        <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight sm:text-6xl">{t("Your patient is waiting.", 'مريضك ينتظرك.')}</h1>
        <p className="mt-3 max-w-xl text-lg opacity-80">{t("Pick an organ and work the case from the first minute.", 'اختر العضو وابدأ الحالة من أول دقيقة.')}</p>
        <svg key={id} viewBox="0 0 560 60" preserveAspectRatio="none" aria-hidden="true" className="my-4 h-16 w-full">
          <polyline className="trace" fill="none" stroke="#5cf2a5" strokeWidth="2" points="0,38 60,38 78,36 100,38 108,44 114,8 120,52 126,38 190,30 210,38 330,38 370,38 378,44 384,8 390,52 396,38 460,30 480,38 560,38" />
        </svg>
        <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap" role="group" aria-label="Organ">
          {modules.map(x => <button key={x.id} aria-pressed={x.id === id} onClick={() => setId(x.id)} className={`pick shrink-0 ${x.id === id ? 'on' : ''}`}>{x.name}</button>)}
        </div>
        <div key={m.id} className="rise mt-5 rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-6">
          <p dir="ltr" className="text-lg">{m.presentation}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a className="rounded-full bg-[#5cf2a5] px-5 py-2.5 text-sm font-semibold text-[#06121a]" href={href(m.id, 'practice')}>{t("Start a case", 'ابدأ حالة')}</a>
            <a className="pick" href={href(m.id)}>{t("Read the module", 'اقرأ الوحدة')}</a>
            <a className="pick" href="./room.html">{t("Open the patient room", 'غرفة المريض')}</a>
            <a className="pick" href={randomCase()}>{t("Surprise me", 'حالة عشوائية')}</a>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-[1fr_2fr]">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <div className="dial mx-auto" style={{ ['--v' as string]: (seen.length / total) * 100 }}><b>{seen.length}/{total}</b></div>
          <p className="mt-1 text-center text-sm text-muted" dir={dir}>{t('Patient room cases passed', 'حالات نجحت فيها بغرفة المريض')}: {roomPassed()}/100</p>
          <p className="mt-3 text-center text-sm text-muted">{t("practice cases tried", 'حالات تدريب جربتها')}</p>
          {due.length > 0 && <ul className="mt-3 space-y-2 text-sm"><li className="font-semibold">{t("Due for review", 'تحتاج مراجعة')}</li>{due.slice(0, 4).map(r => <li key={r.to}><a className="text-brand underline" href={r.to}>{r.title}</a></li>)}</ul>}
        </div>
        <div>
          <WhoAmI key={q} rows={modules[q].differentials.rows} />
          <button onClick={() => setQ((q + 1) % modules.length)} className={chip(false)}>{t("Try another organ", 'جرب عضو ثاني')}</button>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-3xl">{t("All modules", 'كل الوحدات')}</h2>
        <div className="my-4 flex gap-2 overflow-x-auto pb-1">
          {[{ id: 'all', label: 'All' }, ...SYSTEMS].map(s => <button key={s.id} aria-pressed={sys === s.id} onClick={() => setSys(s.id)} className={chip(sys === s.id)}>{s.label}</button>)}
        </div>
        <div key={sys} className="rise grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.filter(x => sys === 'all' || x.system === sys).map(x => (
            <a key={x.id} href={href(x.id)} className="lift flex gap-4 rounded-2xl border border-line bg-surface p-4">
              <LeadThumb moduleId={x.id} className="h-20 w-20" />
              <span className="min-w-0 flex-1">
                <span className="block font-serif text-xl">{x.name}</span>
                <span className="line-clamp-2 text-sm text-muted">{x.presentation}</span>
                <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-line"><span className="block h-full bg-ok" style={{ width: `${(tried(x.id) / x.cases.length) * 100}%` }} /></span>
              </span>
            </a>
          ))}
        </div>
      </section>
      <p className="text-sm text-muted">Pictures load live from Wikipedia and Wikimedia Commons, each under its own open licence with the credit shown when you enlarge it. For teaching and revision. Doses and thresholds were written from general knowledge, so check them against current local guidelines before clinical use.</p>
    </div>
  )
}
