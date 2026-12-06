// Kisi-kisi practice: the UAS outline without mock-exam limits. Learn mode (hints, step checks, retry), no timer,
// drawing/explain questions optional (self-checked against the model answer).
import { useState } from 'react'
import { useLocalState } from '../lib/kit'
import type { Question } from '../types'
import { KISI, buildKisiSet } from './kisi'
import { KisiList } from './KisiList'
import Session from './Session'
import { usePStore } from './store'
import { go } from './ui'
import { IconChevronLeft } from '../lib/icons'

export default function KisiPractice() {
  const [cfg, setCfg] = useLocalState('ki-kisi-cfg', { n: 20, open: true, mixed: false, ids: KISI.map((k) => k.id) })
  const [run, setRun] = useState<{ key: number; title: string; qs: Question[] } | null>(null)
  const store = usePStore()
  if (run) return <Session key={run.key} title={run.title} questions={run.qs} mode="learn" src="quiz" onExit={() => setRun(null)}
    onRetry={(qs) => setRun({ key: Date.now(), title: 'Retry: wrong answers', qs })} />
  const opts = { open: cfg.open, mixed: cfg.mixed }
  const start = () => setRun({ key: Date.now(), title: 'Kisi-kisi practice', qs: buildKisiSet(cfg.n, cfg.ids, opts) })
  const solo = (id: string) => {
    const k = KISI.find((x) => x.id === id)!
    setRun({ key: Date.now(), title: `Kisi-kisi ${KISI.indexOf(k) + 1}: ${k.title}`, qs: buildKisiSet(Math.min(cfg.n, 15), [id], opts) })
  }
  return (
    <div className="pr-page">
      <button className="btn ghost sm" onClick={() => go()}><IconChevronLeft size={14} />Practice</button>
      <h2>Kisi-kisi practice</h2>
      <p className="muted">Work through the UAS outline at your own pace. No timer: every question has its hint ladder, each step is checked as you go, and you can retry before the answer is shown.</p>
      <div className="pr-form">
        <section className="pr-card">
          <h3>Settings</h3>
          <div className="pr-field"><label>Questions</label><div className="seg">{[10, 20, 30, 50].map((n) => <button key={n} className={cfg.n === n ? 'on' : ''} onClick={() => setCfg({ ...cfg, n })}>{n}</button>)}</div></div>
          <div className="pr-field"><label>Order</label><div className="seg"><button className={!cfg.mixed ? 'on' : ''} onClick={() => setCfg({ ...cfg, mixed: false })}>Outline order</button><button className={cfg.mixed ? 'on' : ''} onClick={() => setCfg({ ...cfg, mixed: true })}>Mixed</button></div></div>
          <div className="kisi-opt"><label className="pr-check"><input type="checkbox" checked={cfg.open} onChange={(e) => setCfg({ ...cfg, open: e.target.checked })} /> Include drawing &amp; explain questions</label><span className="muted pr-small">Lewis structures, MO diagrams, phase-diagram sketches. You compare your work with the model answer.</span></div>
          <button className="btn primary pr-big" disabled={!cfg.ids.length} onClick={start}>Start practice →</button>
          {!cfg.ids.length && <p className="muted pr-small">Tick at least one item, or use “Just this” on one.</p>}
          <p className="muted pr-small">Want exam conditions instead? <a href="#/practice/mock">Mock quiz</a> has the same kisi-kisi with a timer and no feedback until you submit.</p>
        </section>
        <KisiList ids={cfg.ids} setIds={(ids) => setCfg({ ...cfg, ids })} n={cfg.n} open={cfg.open} attempts={store.attempts} onSolo={solo}
          intro="The outline the SF (Farmasi) lecturer shared for the final. Tick the items to mix, or press “Just this” to drill one."
          foot="About half of each item comes from the bank (including the UAS 2025 papers), the rest freshly generated. Your accuracy counts every attempt on the item's topics, wherever you made it." />
      </div>
    </div>
  )
}
