// The kisi-kisi UAS checklist, shared by Mock (timed) and the Kisi-kisi practice page (hints, no timer).
import type { ReactNode } from 'react'
import { KISI, allocateKisi, kisiBankCount, kisiStats } from './kisi'
import type { Attempt } from './store'

export function KisiList({ ids, setIds, n, open = false, attempts, onSolo, intro, foot }: {
  ids: string[]
  setIds: (ids: string[]) => void
  /** questions in the set, to show each item's share */
  n: number
  /** count drawing/explain questions in the bank totals */
  open?: boolean
  /** show your accuracy per item */
  attempts?: Attempt[]
  /** "just this item" action */
  onSolo?: (id: string) => void
  intro: ReactNode
  foot?: ReactNode
}) {
  const alloc = allocateKisi(n, ids)
  const toggle = (id: string) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : KISI.filter((k) => k.id === id || ids.includes(k.id)).map((k) => k.id))
  return (
    <section className="pr-card kisi">
      <div className="kisi-head">
        <h3>Kisi-kisi UAS</h3>
        <span className="kisi-all">
          <button className="btn ghost sm" onClick={() => setIds(KISI.map((k) => k.id))}>All</button>
          <button className="btn ghost sm" onClick={() => setIds([])}>None</button>
        </span>
      </div>
      <p className="muted pr-small">{intro}</p>
      {KISI.map((k, i) => {
        const on = ids.includes(k.id)
        const g = new Set(k.gens).size
        const st = attempts ? kisiStats(k, attempts) : null
        return (
          <div key={k.id} className={`kisi-row${on ? ' on' : ''}`}>
            <label className="kisi-hit">
              <input type="checkbox" checked={on} onChange={() => toggle(k.id)} />
              <span className="kisi-n">{i + 1}</span>
              <span className="kisi-main">
                <b>{k.title}</b>
                <span className="kisi-orig">“{k.orig}”</span>
                {k.note && <span className="kisi-note">{k.note}</span>}
                <span className="kisi-meta">
                  {kisiBankCount(k, open)} bank questions · {g} generator{g === 1 ? '' : 's'}
                  {st && (st.n ? <> · <span className={st.acc >= 0.8 ? 'kisi-good' : st.acc < 0.5 ? 'kisi-weak' : ''}>{Math.round(st.acc * 100)}% right over {st.n}</span></> : ' · not tried yet')}
                </span>
              </span>
            </label>
            <span className="kisi-side">
              <b className="kisi-count">{on ? alloc[k.id] ?? 0 : '–'}</b>
              {onSolo && <button className="btn ghost sm kisi-solo" onClick={() => onSolo(k.id)}>Just this</button>}
            </span>
          </div>
        )
      })}
      {foot && <p className="muted pr-small">{foot}</p>}
    </section>
  )
}
