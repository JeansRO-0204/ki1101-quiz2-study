// Mock quiz: timed, mixed from bank + generators, no feedback until submit.
// Blueprint: balanced across L7–L12, or following the lecturer's kisi-kisi for the UAS (see ./kisi.ts).
import { useState } from 'react'
import { LECTURES, type LectureId, type Question } from '../types'
import { SLIDE_COUNT, useLocalState } from '../lib/kit'
import { KISI, allocateKisi, buildKisiMock, kisiBankCount } from './kisi'
import { WIDGET } from '../registry'
import { GENERATORS } from './generators'
import { POOL_Q, shuffled } from './pool'
import Session from './Session'
import { go } from './ui'
import { IconChevronLeft } from '../lib/icons'

const SLIDES: Record<LectureId, number> = SLIDE_COUNT

/** Allocate `n` questions across lectures (even, or proportional to slide counts), largest-remainder rounding. */
function allocate(n: number, byLecture: 'even' | 'slides'): Record<LectureId, number> {
  const w = LECTURES.map((l) => (byLecture === 'even' ? 1 : SLIDES[l.id]))
  const sum = w.reduce((a, b) => a + b, 0)
  const raw = w.map((x) => (x / sum) * n)
  const base = raw.map(Math.floor)
  let rest = n - base.reduce((a, b) => a + b, 0)
  raw.map((r, i) => ({ i, f: r - base[i] })).sort((a, b) => b.f - a.f).forEach(({ i }) => { if (rest-- > 0) base[i]++ })
  return Object.fromEntries(LECTURES.map((l, i) => [l.id, base[i]])) as Record<LectureId, number>
}

export function buildMock(n: number, byLecture: 'even' | 'slides', bankShare = 0.6): Question[] {
  const alloc = allocate(n, byLecture)
  const out: Question[] = []
  for (const l of LECTURES) {
    const want = alloc[l.id]
    const bank = shuffled(POOL_Q.filter((q) => q.lecture === l.id && q.kind !== 'open' && (q.kind !== 'widget' || WIDGET.has(q.widget))))
    const widgets = bank.filter((q) => q.kind === 'widget')
    const nonW = bank.filter((q) => q.kind !== 'widget')
    const fromBank = [...nonW.slice(0, Math.round(want * bankShare)), ...widgets.slice(0, want >= 5 ? 1 : 0)].slice(0, want)
    const gens = GENERATORS.filter((g) => g.lecture === l.id)
    const picked = [...fromBank]
    let guard = 0
    // fill with generators (balanced by cycling through shuffled generator list); if no generators for the lecture use leftover bank questions
    const gq = shuffled(gens)
    while (picked.length < want && gens.length && guard++ < 200) picked.push(gq[picked.length % gq.length].make())
    for (const q of nonW) { if (picked.length >= want) break; if (!picked.includes(q)) picked.push(q) }
    out.push(...picked)
  }
  return shuffled(out)
}

const KISI_DEFAULT = KISI.map((k) => k.id)

export default function Mock() {
  const [cfg, setCfg] = useLocalState('ki-mock-cfg', { n: 20, minutes: 30, by: 'even' as 'even' | 'slides', plan: 'lectures' as 'lectures' | 'kisi', kisi: KISI_DEFAULT })
  const [run, setRun] = useState<{ key: number; qs: Question[]; minutes: number; mode: 'learn' | 'test' } | null>(null)
  const kisiOn = cfg.plan === 'kisi'
  if (run) return <Session key={run.key} title={kisiOn ? 'Mock UAS (kisi-kisi)' : 'Mock quiz'} questions={run.qs} mode={run.mode} src="mock" timeLimit={run.minutes ? run.minutes * 60 : undefined} onExit={() => setRun(null)}
    onRetry={(qs, mode) => setRun({ key: Date.now(), qs, minutes: 0, mode })} />
  const alloc = allocate(cfg.n, cfg.by)
  const kAlloc = allocateKisi(cfg.n, cfg.kisi)
  const toggle = (id: string) => setCfg({ ...cfg, kisi: cfg.kisi.includes(id) ? cfg.kisi.filter((x) => x !== id) : KISI.filter((k) => k.id === id || cfg.kisi.includes(k.id)).map((k) => k.id) })
  const canStart = !kisiOn || cfg.kisi.length > 0
  const start = () => setRun({ key: Date.now(), qs: kisiOn ? buildKisiMock(cfg.n, cfg.kisi) : buildMock(cfg.n, cfg.by), minutes: cfg.minutes, mode: 'test' })
  return (
    <div className="pr-page">
      <button className="btn ghost sm" onClick={() => go()}><IconChevronLeft size={14} />Practice</button>
      <h2>Mock quiz</h2>
      <p className="muted">A timed exam-style set mixing the question bank with freshly generated problems. No feedback until you submit, then a full review.</p>
      <div className="pr-form">
        <section className="pr-card">
          <h3>Exam settings</h3>
          <div className="pr-field"><label>Blueprint</label><div className="seg"><button className={!kisiOn ? 'on' : ''} onClick={() => setCfg({ ...cfg, plan: 'lectures' })}>By lecture</button><button className={kisiOn ? 'on' : ''} onClick={() => setCfg({ ...cfg, plan: 'kisi' })}>Kisi-kisi UAS</button></div></div>
          <div className="pr-field"><label>Questions</label><div className="seg">{[10, 15, 20, 30].map((n) => <button key={n} className={cfg.n === n ? 'on' : ''} onClick={() => setCfg({ ...cfg, n })}>{n}</button>)}</div></div>
          <div className="pr-field"><label>Time limit</label><div className="seg">{[15, 30, 45, 60].map((m) => <button key={m} className={cfg.minutes === m ? 'on' : ''} onClick={() => setCfg({ ...cfg, minutes: m })}>{m} min</button>)}</div></div>
          {!kisiOn && <div className="pr-field"><label>Lecture balance</label><div className="seg"><button className={cfg.by === 'even' ? 'on' : ''} onClick={() => setCfg({ ...cfg, by: 'even' })}>Even</button><button className={cfg.by === 'slides' ? 'on' : ''} onClick={() => setCfg({ ...cfg, by: 'slides' })}>By lecture size</button></div></div>}
          <button className="btn primary pr-big" disabled={!canStart} onClick={start}>{kisiOn ? 'Start mock UAS →' : 'Start mock →'}</button>
          {!canStart && <p className="muted pr-small">Tick at least one kisi-kisi item.</p>}
        </section>
        {!kisiOn ? (
          <section className="pr-card">
            <h3>Composition</h3>
            {LECTURES.map((l) => <div key={l.id} className="pr-comp"><span className="pr-lec" style={{ background: l.color }}>{l.id}</span><span>{l.short}</span><b>{alloc[l.id]}</b></div>)}
            <p className="muted pr-small">About 60% of each lecture's share comes from the bank (when it has enough), the rest from generators.</p>
          </section>
        ) : (
          <section className="pr-card kisi">
            <div className="kisi-head">
              <h3>Kisi-kisi UAS</h3>
              <span className="kisi-all">
                <button className="btn ghost sm" onClick={() => setCfg({ ...cfg, kisi: KISI.map((k) => k.id) })}>All</button>
                <button className="btn ghost sm" onClick={() => setCfg({ ...cfg, kisi: [] })}>None</button>
              </span>
            </div>
            <p className="muted pr-small">The outline the SF (Farmasi) lecturer shared for the final. Tick what you want in the paper; questions come in this order, easiest first.</p>
            {KISI.map((k, i) => {
              const on = cfg.kisi.includes(k.id)
              return (
                <label key={k.id} className={`kisi-row${on ? ' on' : ''}`}>
                  <input type="checkbox" checked={on} onChange={() => toggle(k.id)} />
                  <span className="kisi-n">{i + 1}</span>
                  <span className="kisi-main">
                    <b>{k.title}</b>
                    <span className="kisi-orig">“{k.orig}”</span>
                    {k.note && <span className="kisi-note">{k.note}</span>}
                    <span className="kisi-meta">{kisiBankCount(k)} bank questions · {new Set(k.gens).size} generator{new Set(k.gens).size === 1 ? '' : 's'}</span>
                  </span>
                  <b className="kisi-count">{on ? kAlloc[k.id] ?? 0 : '–'}</b>
                </label>
              )
            })}
            <p className="muted pr-small">Each item is about half bank questions (including the UAS 2025 papers) and half freshly generated. Drawing questions aren't auto-graded, so practise those in Past papers.</p>
          </section>
        )}
      </div>
    </div>
  )
}
