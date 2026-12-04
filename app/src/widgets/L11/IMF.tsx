import { useRef, useState } from 'react'
import type { WidgetProps } from '../../types'
import { Feedback, SlideRef, Step, Verdict, Workbench, recordAttempt, useMode, type Note, type StepStatus } from '../../lib/kit'
import { IMF_LADDER, IMF_NAME, RANK_SETS, SP, SPECIES, imfSets, strongest, type Imf, type Sp } from './imfData'
import './imf.css'

interface R { ok: boolean; notes: Note[] }
interface Ans { p: string | null; s2: string | null; imfs: Imf[]; strong: Imf | null }
const EMPTY: Ans = { p: null, s2: null, imfs: [], strong: null }
const GROUPS = [...new Set(SPECIES.map((s) => s.group))]
const IMF_NOTE: Record<Imf, string> = {
  id: 'strongest; ion has a full charge (s30, s34)',
  hb: '~40 kJ/mol, 5–10 % of a covalent bond (s14, s33)',
  dd: '1–5 % of a covalent bond, falls off as 1/d³ (s13, s33)',
  iid: 'depends on ion charge + polarizability (s32)',
  london: 'in every substance; weakest per contact (s34)',
}
const ENDS: { v: string; label: string }[] = [
  { v: 'neg', label: 'δ− end (the O of water)' },
  { v: 'pos', label: 'δ+ end (the H of water)' },
  { v: 'induced', label: 'No permanent dipole: the ion induces one' },
]
const rightEnd = (s: Sp) => (!s.polar ? 'induced' : s.ion === 'cation' ? 'neg' : 'pos')
const srcTag = (src?: string) => (!src ? '' : src.startsWith('gk') ? 'gk' : src)
const r1 = (x: number) => (Math.round(x * 10) / 10).toString()

/* ---------------- picture ---------------- */
function Capsule({ x, y, ang, inner, show }: { x: number; y: number; ang: number; inner: 'neg' | 'pos'; show: boolean }) {
  const a = (ang * 180) / Math.PI
  const cIn = show ? (inner === 'neg' ? 'var(--neg)' : 'var(--pos)') : '#b8bcc6'
  const cOut = show ? (inner === 'neg' ? 'var(--pos)' : 'var(--neg)') : '#d4d7de'
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} className="imf-cap">
      <path d="M0 -9 H-6 A9 9 0 0 0 -6 9 H0 Z" fill={cIn} />
      <path d="M0 -9 H6 A9 9 0 0 1 6 9 H0 Z" fill={cOut} />
    </g>
  )
}

function Picture({ s, rev }: { s: Sp; rev: { polar: boolean; s2: boolean; imfs: boolean; strong: boolean } }) {
  const W = 360, H = 176
  if (s.kind === 'pair') {
    const cx = 180, cy = 84, R = 62
    const n = 6
    const charge = s.id === 'Al3+' ? '3+' : s.ion === 'cation' ? '+' : '−'
    const label = s.f.split(' ')[0].replace(/[⁺⁻³]/g, '')
    const water = s.polar
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="imf-svg" role="img" aria-label={`${s.name}: ion surrounded by ${s.partner}`}>
        {Array.from({ length: n }, (_, k) => {
          const ang = (k / n) * Math.PI * 2 - Math.PI / 2
          const x = cx + R * Math.cos(ang), y = cy + R * Math.sin(ang)
          if (water) return <Capsule key={k} x={x} y={y} ang={ang} inner={s.ion === 'cation' ? 'neg' : 'pos'} show={rev.s2} />
          const hex = Array.from({ length: 6 }, (_, j) => `${x + 11 * Math.cos((j * Math.PI) / 3)},${y + 11 * Math.sin((j * Math.PI) / 3)}`).join(' ')
          return <g key={k}><polygon points={hex} fill="#f1f2f5" stroke="#8a8f9c" strokeWidth={1.4} />
            {rev.s2 && <><circle cx={x - 6 * Math.cos(ang)} cy={y - 6 * Math.sin(ang)} r={3.2} fill="var(--pos)" opacity={0.8} /><circle cx={x + 6 * Math.cos(ang)} cy={y + 6 * Math.sin(ang)} r={3.2} fill="var(--neg)" opacity={0.8} /></>}</g>
        })}
        <circle cx={cx} cy={cy} r={24} fill={s.ion === 'cation' ? '#fde7e6' : '#e3efff'} stroke={s.ion === 'cation' ? 'var(--pos)' : 'var(--neg)'} strokeWidth={2} />
        <text x={cx} y={cy + 5} textAnchor="middle" className="imf-ion">{label}<tspan dy={-8} fontSize={11}>{charge}</tspan></text>
        {rev.strong && <text x={W / 2} y={H - 8} textAnchor="middle" className="imf-lab">{IMF_NAME[strongest(s)[0]]} attraction</text>}
        {water && rev.s2 && <g className="imf-legend"><circle cx={14} cy={14} r={5} fill="var(--neg)" /><text x={24} y={18}>δ− (O)</text><circle cx={14} cy={30} r={5} fill="var(--pos)" /><text x={24} y={34}>δ+ (H)</text></g>}
        {!water && rev.s2 && <text x={10} y={18} className="imf-t">induced dipoles in {s.partner}</text>}
      </svg>
    )
  }
  const xs = [104, 256], y = 80
  const fs = s.f.length > 7 ? 12 : s.f.length > 4 ? 15 : 18
  const polar = rev.polar && s.polar && !s.lenient
  const st = strongest(s)[0]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="imf-svg" role="img" aria-label={`Two ${s.name} molecules`}>
      {xs.map((x, k) => (
        <g key={k}>
          <ellipse cx={x} cy={y} rx={56} ry={34} fill={polar ? 'url(#imf-pol)' : '#f1f2f5'} stroke="#8a8f9c" strokeWidth={1.3} />
          <text x={x} y={y + fs / 3} textAnchor="middle" className="imf-mol" fontSize={fs}>{s.f}</text>
          {polar && <><text x={x - 46} y={y - 22} className="imf-d pos">δ+</text><text x={x + 34} y={y - 22} className="imf-d neg">δ−</text></>}
        </g>
      ))}
      <defs>
        <linearGradient id="imf-pol" x1="0" x2="1"><stop offset="0" stopColor="#fde7e6" /><stop offset="1" stopColor="#e3efff" /></linearGradient>
      </defs>
      {rev.s2 && s.hb && <g><line x1={xs[0] + 56} y1={y} x2={xs[1] - 56} y2={y} stroke="var(--hint)" strokeWidth={2.4} strokeDasharray="3 4" /><text x={180} y={y - 8} textAnchor="middle" className="imf-t" fill="var(--hint)">H-bond</text></g>}
      {rev.s2 && !s.hb && polar && <line x1={xs[0] + 56} y1={y} x2={xs[1] - 56} y2={y} stroke="#9aa0ac" strokeWidth={1.6} strokeDasharray="6 5" />}
      {!rev.s2 && <text x={180} y={y + 4} textAnchor="middle" className="imf-t">?</text>}
      {rev.imfs && <text x={W / 2} y={H - 26} textAnchor="middle" className="imf-t">{imfSets(s).req.map((k) => IMF_NAME[k]).join(' · ')}{s.lenient ? ' (· dipole–dipole, weak)' : ''}</text>}
      {rev.strong && <text x={W / 2} y={H - 8} textAnchor="middle" className="imf-lab">strongest: {IMF_NAME[st]}</text>}
      <text x={8} y={16} className="imf-t">{s.shape}{s.mm ? ` · ${s.mm} g/mol` : ''}</text>
    </svg>
  )
}

function Ladder({ s, showPresent, showStrong }: { s: Sp; showPresent: boolean; showStrong: boolean }) {
  const { req, ok } = imfSets(s)
  const st = strongest(s)
  return (
    <div className="imf-ladder" aria-label="IMF strength ladder (s35)">
      <div className="imf-ladder-h"><span>Strength ladder</span><SlideRef l="L11" s={35} /></div>
      {IMF_LADDER.map((k, i) => {
        const present = showPresent && (req.includes(k) || (ok.includes(k) && k === 'london'))
        return (
          <div key={k} className={'imf-rung' + (present ? ' on' : '') + (showStrong && st.includes(k) && present ? ' top' : '')}>
            <i style={{ width: `${100 - i * 17}%` }} />
            <b>{IMF_NAME[k]}</b><small>{IMF_NOTE[k]}</small>
          </div>
        )
      })}
    </div>
  )
}

/* ---------------- ranking: why does `hi` boil above `lo`? ---------------- */
function why(hi: Sp, lo: Sp): string {
  const H = hi.f, L = lo.f, mh = hi.mm ?? 0, ml = lo.mm ?? 0
  if (hi.hb && !lo.hb) {
    return ml > mh * 1.5
      ? `**H-bonding wins here**: ${H} can hydrogen-bond (${hi.hbWhy}); ${L} cannot, even though it is heavier (${ml} vs ${mh} g/mol). H-bonds are much stronger than dipole–dipole or London per contact (s16, s35).`
      : `**H-bond > dipole–dipole > London** (s35): ${H} can hydrogen-bond (${hi.hbWhy}); ${L} cannot: ${lo.hbWhy || lo.polarWhy}.`
  }
  if (!hi.hb && lo.hb) return `**Size can beat H-bonding**: ${L} H-bonds, but ${H} is far bigger (${mh} vs ${ml} g/mol). Its many electrons make it very polarizable, so its London forces add up to more (s22; London is weak per contact but "can lead to large net attractions", s34).`
  if (hi.polar && !lo.polar && !hi.lenient) {
    return mh >= ml * 0.8
      ? `**Dipole–dipole on top of London**: ${H} is polar, ${L} is not (${lo.polarWhy}). At similar size (${mh} vs ${ml} g/mol) the permanent dipoles give ${H} the stronger attraction (s11, s35).`
      : `**Polarity**: ${H} is polar while ${L} is not, so ${H} adds dipole–dipole attraction to its London forces (s35).`
  }
  if (!hi.polar && lo.polar) return `**Size beats polarity**: ${L} is polar, but ${H} is much larger (${mh} vs ${ml} g/mol). Its London forces outweigh ${L}'s London + dipole–dipole. Same idea as Your Turn s29, where Cl₂ boils above HCl.`
  // same kind of IMFs
  if (Math.abs(mh - ml) < 0.5) return `**Shape / surface area** (s27–s28): same molar mass, but ${H} (${hi.shape}) vs ${L} (${lo.shape}). More contact area → stronger London forces → higher bp.`
  if (hi.hb && lo.hb) {
    return mh > ml * 1.4
      ? `**Same IMF types, larger molecule**: both H-bond, and ${H} is bigger (${mh} vs ${ml} g/mol), adding more London attraction (s22).`
      : `**Number/strength of H-bonds**: both H-bond, but ${hi.hbNote ?? H + ' forms more H-bonds'}; whereas ${lo.hbNote ?? L + ' forms fewer'}. (Counting H-bonds per molecule is general knowledge, not on the slides; the data are on s16.)`
  }
  if (mh > ml) return `**Bigger, heavier → more polarizable** (s22, s24, s25): both have the same kinds of IMFs, and ${H} has more electrons (${mh} vs ${ml} g/mol), so stronger London forces.`
  if (hi.polar && lo.polar && hi.mu && lo.mu && hi.mu > lo.mu + 0.3) return `**Larger dipole**: both are polar with similar size, but ${H} has the bigger dipole moment (μ ≈ ${hi.mu} vs ${lo.mu} D, general knowledge), so stronger dipole–dipole forces (s11: as dipole moment ↑, IMF ↑).`
  return `**Close call**: ${H} and ${L} have the same kinds of IMFs and similar size; the measured bps (${hi.bp} vs ${lo.bp} °C) decide. Exam questions usually pick pairs where one rule clearly wins.`
}

/* ---------------- main ---------------- */
export default function IMF({ mode: forced, task, onResult, compact }: WidgetProps<{ species?: string }>) {
  const [mode, setMode] = useMode(forced)
  const taskSp = task?.species && SP[task.species] ? task.species : null
  const [view, setView] = useState<'id' | 'rank'>('id')
  const [spId, setSpId] = useState<string>(taskSp ?? 'EtOH')
  const [a, setA] = useState<Ans>(EMPTY)
  const [res, setRes] = useState<Record<number, R | undefined>>({})
  const [wrong, setWrong] = useState<number[]>([0, 0, 0, 0])
  const [revealed, setRevealed] = useState(0)
  const [checked, setChecked] = useState(false)
  const fired = useRef(false)
  // ranking
  const [setIdx, setSetIdx] = useState(0)
  const [randIds, setRandIds] = useState<string[] | null>(null)
  const [order, setOrder] = useState<string[]>([])
  const [rres, setRres] = useState<R | null>(null)
  const [rwrong, setRwrong] = useState(0)
  const [rdone, setRdone] = useState(false)

  const s = SP[spId]
  const pure = s.kind === 'pure'

  const reset = () => { setA(EMPTY); setRes({}); setWrong([0, 0, 0, 0]); setRevealed(0); setChecked(false); fired.current = false; setOrder([]); setRres(null); setRwrong(0); setRdone(false) }
  const pick = (id: string) => { setSpId(id); setA(EMPTY); setRes({}); setWrong([0, 0, 0, 0]); setRevealed(0); setChecked(false); fired.current = false }
  const randomSp = () => { const pool = SPECIES.filter((x) => x.id !== spId); pick(pool[Math.floor(Math.random() * pool.length)].id) }
  const clear = (i: number) => setRes((r) => { const x = { ...r }; delete x[i]; return x })
  const update = (i: number, patch: Partial<Ans>) => { setA((p) => ({ ...p, ...patch })); clear(i) }

  /** full = give the reason (test mode, or after a first wrong try in learn mode) */
  function ev(i: number, x: Ans, full: boolean): R {
    const name = s.f
    if (i === 0) {
      if (!x.p) return { ok: false, notes: [{ level: 'err', msg: pure ? 'Choose polar or nonpolar.' : 'Choose whether the partner molecule is polar.' }] }
      const want = s.polar ? 'polar' : 'nonpolar'
      const who = pure ? name : s.partner!
      if (x.p === want || s.lenient) return { ok: true, notes: [{ level: s.lenient && x.p !== want ? 'warn' : 'ok', msg: `${who} is **${s.lenient ? 'weakly polar' : want}**: ${s.polarWhy}.` }] }
      if (!full) return { ok: false, notes: [{ level: 'hint', msg: x.p === 'polar' ? `Are there polar bonds, and if so do their dipoles **cancel**? ${who} is a ${s.shape}. Symmetric molecules are nonpolar even with polar bonds (s8).` : `Look for polar bonds whose dipoles do **not** cancel. ${who} is ${s.shape}; asymmetric molecules have a permanent net dipole (s8).` }] }
      return { ok: false, notes: [{ level: 'err', msg: `${who} is ${want}: ${s.polarWhy} (s8).` }] }
    }
    if (i === 1) {
      if (pure) {
        if (!x.s2) return { ok: false, notes: [{ level: 'err', msg: 'Choose yes or no.' }] }
        const want = s.hb ? 'yes' : 'no'
        if (x.s2 === want) return { ok: true, notes: [{ level: 'ok', msg: s.hb ? `Yes: ${s.hbWhy}. The δ+ H of one molecule sits on a lone pair of N/O/F on the next (s14–s15).` : `No: ${s.hbWhy}.` }] }
        if (!full) return { ok: false, notes: [{ level: 'hint', msg: 'An H-bond needs an H **bonded directly to N, O or F** on one molecule, and a lone pair on N, O or F of the neighbour (s14). An O with lone pairs is not enough on its own; H on C does not count.' }] }
        return { ok: false, notes: [{ level: 'err', msg: s.hb ? `It can: ${s.hbWhy}.` : `It cannot: ${s.hbWhy}.` }] }
      }
      if (!x.s2) return { ok: false, notes: [{ level: 'err', msg: 'Pick one option.' }] }
      const want = rightEnd(s)
      if (x.s2 === want) return { ok: true, notes: [{ level: 'ok', msg: want === 'induced' ? `Right: ${s.partner} has no permanent dipole; the ion's charge distorts its electron cloud and **induces** one (s32).` : want === 'neg' ? 'Right: the cation pulls the **δ− oxygen** end of each water toward it (s30a; for Al³⁺ see s31).' : 'Right: the anion attracts the **δ+ hydrogen** ends of the water molecules (s30b).' }] }
      if (!full) return { ok: false, notes: [{ level: 'hint', msg: s.polar ? `Opposite charges attract. Which partial charge of water does a ${s.ion} (charge ${s.ion === 'cation' ? '+' : '−'}) pull toward itself?` : 'Check step 1: does the partner molecule have a permanent dipole?' }] }
      return { ok: false, notes: [{ level: 'err', msg: want === 'induced' ? `${s.partner} is nonpolar, so there is no permanent end to point; the ion induces a dipole (s32).` : want === 'neg' ? 'A cation attracts the δ− end: the O atoms of water face the ion (s30a).' : 'An anion attracts the δ+ end: the H atoms of water face the ion (s30b).' }] }
    }
    if (i === 2) {
      const { req, ok } = imfSets(s)
      const n: Note[] = []
      if (!x.imfs.length) return { ok: false, notes: [{ level: 'err', msg: 'Tick every IMF type that acts between these particles.' }] }
      for (const k of req) if (!x.imfs.includes(k)) {
        if (k === 'london') n.push({ level: 'err', msg: 'Missing **London dispersion**: it acts between **all** molecules, polar or not (s20, s34).' })
        else if (k === 'dd') n.push({ level: 'err', msg: s.hb ? `Missing **dipole–dipole**: H-bonding is a special dipole–dipole, and ${name} is polar, so list dipole–dipole too (s23: the answer for ethanol is "H-bonding, dipole–dipole, London").` : `Missing **dipole–dipole**: ${name} is polar (step 1), so its permanent dipoles attract (s11).` })
        else if (k === 'hb') n.push({ level: 'err', msg: `Missing **hydrogen bonding**: ${s.hbWhy} (step 2).` })
        else if (k === 'id') n.push({ level: 'err', msg: 'Missing **ion–dipole**: an ion meets polar water molecules (s30).' })
        else if (k === 'iid') n.push({ level: 'err', msg: `Missing **ion–induced dipole**: the ion's charge induces a dipole in nonpolar ${s.partner} (s32).` })
      }
      for (const k of x.imfs) if (!ok.includes(k)) {
        if (k === 'dd') n.push({ level: 'err', msg: pure ? `No dipole–dipole: ${s.polarWhy}.` : 'An ion carries a full charge, not a dipole, so the ion–water attraction is ion–dipole, not dipole–dipole (s30).' })
        else if (k === 'hb') n.push({ level: 'err', msg: pure ? `No H-bonding: ${s.hbWhy}.` : 'The slides class the attraction between an ion and water as **ion–dipole**, not H-bonding (s30–s31).' })
        else if (k === 'id') n.push({ level: 'err', msg: pure ? `No ion–dipole: ${name} is a neutral molecule; ion–dipole needs an ion (s30).` : `No ion–dipole: ${s.partner} has no permanent dipole (s32).` })
        else if (k === 'iid') n.push({ level: 'err', msg: `No ion–induced dipole: there is no ion in pure ${name} (s32).` })
        else n.push({ level: 'err', msg: `${IMF_NAME[k]} does not belong here.` })
      }
      if (n.length) {
        if (!full && n.length > 0) return { ok: false, notes: [{ level: 'hint', msg: `${n.length} of your ticks/blanks need another look. Work down the list: London always (s20) → dipole–dipole if polar → H-bonding if H on N/O/F → ion–dipole / ion–induced dipole only if an ion is present.` }] }
        return { ok: false, notes: n }
      }
      const extra: Note[] = []
      if (!pure && s.polar && x.imfs.length === 1) extra.push({ level: 'info', msg: 'London forces also act between the ion and water (they act between all particles, s20); ticking them is fine too.' })
      return { ok: true, notes: [{ level: 'ok', msg: `Present: ${req.map((k) => IMF_NAME[k]).join(', ')}${s.lenient ? ' (+ weak dipole–dipole)' : ''}.` }, ...extra] }
    }
    // strongest
    if (!x.strong) return { ok: false, notes: [{ level: 'err', msg: 'Pick the strongest IMF type present.' }] }
    const st = strongest(s)
    if (st.includes(x.strong)) {
      const n: Note[] = [{ level: 'ok', msg: `**${IMF_NAME[x.strong]}** is the strongest type present for ${name} (ladder on s35: ion–dipole > H-bond > dipole–dipole > London).` }]
      if (s.note) n.push({ level: 'info', msg: s.note })
      return { ok: true, notes: n }
    }
    const { ok } = imfSets(s)
    if (!full) return { ok: false, notes: [{ level: 'hint', msg: ok.includes(x.strong) ? `${IMF_NAME[x.strong]} is present, but is it the strongest? Compare with the ladder on s35.` : `${IMF_NAME[x.strong]} is not one of the forces you found in step 3.` }] }
    return { ok: false, notes: [{ level: 'err', msg: ok.includes(x.strong) ? `${IMF_NAME[x.strong]} is present but weaker than **${IMF_NAME[st[0]]}** (s35).` : `${IMF_NAME[x.strong]} is not present; the strongest type here is **${IMF_NAME[st[0]]}**.` }] }
  }

  const finish = (ok: boolean, score: number, summary: string) => {
    if (fired.current) return
    fired.current = true
    onResult?.({ correct: ok, score, summary })
    recordAttempt({ id: 'imf', lecture: 'L11', topic: 'Intermolecular forces', correct: ok, score })
  }
  const after = (i: number, r: R, w: number[], rev: number) => {
    if (r.ok && i === 3 && mode === 'learn') {
      const tw = w.reduce((p, q) => p + q, 0)
      finish(tw === 0 && rev === 0, Math.max(0, 1 - 0.15 * tw - 0.25 * rev), `${s.f}: strongest IMF ${IMF_NAME[strongest(s)[0]]}`)
    }
  }
  const checkStep = (i: number) => {
    const r = ev(i, a, wrong[i] > 0)
    setRes((p) => ({ ...p, [i]: r }))
    const w = [...wrong]
    if (!r.ok) { w[i]++; setWrong(w) }
    after(i, r, w, revealed)
  }
  const answerFor = (i: number): Partial<Ans> => {
    if (i === 0) return { p: s.polar ? 'polar' : 'nonpolar' }
    if (i === 1) return { s2: pure ? (s.hb ? 'yes' : 'no') : rightEnd(s) }
    if (i === 2) return { imfs: imfSets(s).req }
    return { strong: strongest(s)[0] }
  }
  const reveal = (i: number) => {
    const x = { ...a, ...answerFor(i) }
    setA(x)
    const r = ev(i, x, true)
    r.notes = [{ level: 'info', msg: 'Answer shown.' }, ...r.notes]
    setRes((p) => ({ ...p, [i]: r }))
    setRevealed(revealed + 1)
    after(i, r, wrong, revealed + 1)
  }
  const checkAll = () => {
    const rs: Record<number, R> = {}
    for (let i = 0; i < 4; i++) rs[i] = ev(i, a, true)
    setRes(rs); setChecked(true)
    const ok = [0, 1, 2, 3].filter((i) => rs[i].ok).length
    finish(ok === 4, ok / 4, ok === 4 ? `${s.f}: all correct` : `${s.f}: ${4 - ok} of 4 steps wrong`)
  }
  const isOk = (i: number) => !!res[i]?.ok
  const status = (i: number): StepStatus => {
    if (mode === 'learn') {
      if (i > 0 && !isOk(i - 1)) return 'locked'
      return isOk(i) ? 'done' : res[i] ? 'error' : 'active'
    }
    return checked ? (isOk(i) ? 'done' : 'error') : 'active'
  }
  const ctl = (i: number) => mode === 'learn' && status(i) !== 'done' && (
    <div className="imf-check">
      <button className="btn primary sm" onClick={() => checkStep(i)}>Check</button>
      {wrong[i] >= 2 && <button className="btn ghost sm" onClick={() => reveal(i)}>Show answer</button>}
    </div>
  )
  const allOk = [0, 1, 2, 3].every(isOk)
  const show = (i: number) => (mode === 'learn' ? isOk(i) : checked)
  const opt = (on: boolean, label: string, onClick: () => void, key?: string) => (
    <button key={key ?? label} className={on ? 'on' : ''} onClick={onClick} disabled={mode === 'test' && checked}>{label}</button>
  )

  /* ----- ranking ----- */
  const rset = randIds ? { label: 'Random set', ids: randIds } : RANK_SETS[setIdx]
  const rsp = rset.ids.map((id) => SP[id])
  const truth = [...rsp].sort((p, q) => (p.bp ?? 0) - (q.bp ?? 0)).map((x) => x.id)
  const slideKey = 'slideKey' in rset ? rset.slideKey : undefined
  const newRandom = () => {
    const pool = SPECIES.filter((x) => x.kind === 'pure' && x.bp != null)
    for (let tries = 0; tries < 200; tries++) {
      const pickd: Sp[] = []
      const p = [...pool].sort(() => Math.random() - 0.5)
      for (const c of p) { if (pickd.every((d) => Math.abs((d.bp ?? 0) - (c.bp ?? 0)) >= 8)) pickd.push(c); if (pickd.length === 4) break }
      if (pickd.length === 4) { setRandIds(pickd.map((x) => x.id)); break }
    }
    setOrder([]); setRres(null); setRwrong(0); setRdone(false)
  }
  const evRank = (full: boolean): R => {
    if (order.length < rsp.length) return { ok: false, notes: [{ level: 'err', msg: `Tap all ${rsp.length} species, lowest boiling point first.` }] }
    const same = (k: string[]) => k.every((id, i) => order[i] === id)
    const pairNotes = (ids: string[]) => ids.slice(1).map((id, i) => ({ level: 'info' as const, msg: `${SP[id].f} > ${SP[ids[i]].f}: ${why(SP[id], SP[ids[i]])}` }))
    if (same(truth)) {
      const n: Note[] = [{ level: 'ok', msg: 'Correct order (lowest → highest bp): ' + truth.map((id) => SP[id].f).join(' < ') }, ...pairNotes(truth)]
      if (slideKey) n.push({ level: 'warn', msg: `Heads-up: the answer key on s36 ranks by IMF type, ${slideKey.map((id) => SP[id].f).join(' < ')}, putting CBr₄ below H₂S. Measured data (general knowledge) put CBr₄ highest at 189.5 °C because of its huge London forces. If an exam asks this slide's question, the slide's IMF-type order is what the lecturer expects.` })
      return { ok: true, notes: n }
    }
    if (slideKey && same(slideKey)) return { ok: true, notes: [
      { level: 'ok', msg: 'This matches the slide s36 answer key, which ranks by the strongest IMF type: London (Ne, CBr₄) < dipole–dipole (H₂S) < H-bonding (CH₃OH).' },
      { level: 'warn', msg: `Measured boiling points (general knowledge) are actually ${truth.map((id) => `${SP[id].f} ${SP[id].bp} °C`).join(' < ')}. CBr₄ (331.6 g/mol) is so polarizable that its London forces beat methanol's H-bonds. Use the slide's order on that question, but know that size can win.` },
    ] }
    const n: Note[] = []
    for (let i = 1; i < order.length && n.length < 2; i++) {
      const lo = SP[order[i - 1]], hi = SP[order[i]]
      if ((lo.bp ?? 0) > (hi.bp ?? 0)) n.push(full ? { level: 'err', msg: `${lo.f} boils **above** ${hi.f}. ${why(lo, hi)}` } : { level: 'hint', msg: `Look again at ${lo.f} vs ${hi.f}: which IMF types does each have, and how big is each (${lo.mm} vs ${hi.mm} g/mol)?` })
    }
    if (!n.length) n.push({ level: 'err', msg: 'Order is not right yet.' })
    return { ok: false, notes: n }
  }
  const checkRank = () => {
    const r = evRank(mode === 'test' || rwrong > 0)
    setRres(r)
    if (!r.ok && order.length === rsp.length) setRwrong((w) => w + 1)
    // test mode ends the round on the first complete answer; an incomplete order just shows the "tap all" message
    if (r.ok || (mode === 'test' && order.length === rsp.length)) {
      setRdone(true)
      const score = r.ok ? Math.max(0, 1 - 0.25 * rwrong) : 0
      onResult?.({ correct: r.ok && rwrong === 0, score, summary: `Rank by bp (${rset.label}): ${r.ok ? 'correct' : 'wrong'}` })
      recordAttempt({ id: 'imf-rank', lecture: 'L11', topic: 'Boiling point & IMFs', correct: r.ok && rwrong === 0, score })
    }
  }
  const showRank = () => {
    setOrder(truth); setRdone(true)
    setRres({ ok: true, notes: [{ level: 'info', msg: 'Answer shown.' }, ...truth.slice(1).map((id, i) => ({ level: 'info' as const, msg: `${SP[id].f} > ${SP[truth[i]].f}: ${why(SP[id], SP[truth[i]])}` }))] })
  }
  const bpMin = Math.min(...rsp.map((x) => x.bp ?? 0)), bpMax = Math.max(...rsp.map((x) => x.bp ?? 0))

  return (
    <Workbench title="Intermolecular forces" compact={compact} mode={mode} onMode={setMode} onReset={reset}
      subtitle={<>Identify the IMFs, then rank by boiling point <SlideRef l="L11" s={35} /></>}
      tools={!taskSp && <div className="seg"><button className={view === 'id' ? 'on' : ''} onClick={() => setView('id')}>Identify</button><button className={view === 'rank' ? 'on' : ''} onClick={() => setView('rank')}>Rank bp</button></div>}>
      {view === 'id' ? (
        <div className={'imf-layout' + (compact ? ' compact' : '')}>
          <div>
            {!taskSp && (
              <div className="imf-pick">
                <select className="imf-select" value={spId} onChange={(e) => pick(e.target.value)} aria-label="Species">
                  {GROUPS.map((g) => <optgroup key={g} label={g}>{SPECIES.filter((x) => x.group === g).map((x) => <option key={x.id} value={x.id}>{x.f} · {x.name}</option>)}</optgroup>)}
                </select>
                <button className="btn sm" onClick={randomSp}>Random</button>
              </div>
            )}
            <Picture s={s} rev={{ polar: show(0), s2: show(1), imfs: show(2), strong: show(3) }} />
            <Ladder s={s} showPresent={show(2)} showStrong={show(3)} />
            {s.slide && <p className="imf-small muted">Related slide: <SlideRef l="L11" s={s.slide} />{s.bp != null && (mode === 'learn' ? allOk : checked) && <> · bp {s.bp} °C ({srcTag(s.bpSrc)})</>}</p>}
          </div>
          <div>
            <Step n={1} title={pure ? <>Is {s.f} polar?</> : <>Is the partner, {s.partner}, polar?</>} status={status(0)} notes={res[0]?.notes}>
              <div className="imf-opts">{opt(a.p === 'polar', 'Polar (net dipole)', () => update(0, { p: 'polar' }))}{opt(a.p === 'nonpolar', 'Nonpolar', () => update(0, { p: 'nonpolar' }))}</div>
              {ctl(0)}
            </Step>
            <Step n={2} title={pure ? <>Can {s.f} molecules hydrogen-bond to each other?</> : <>Which end of {s.partner} faces the ion?</>} status={status(1)} notes={res[1]?.notes}>
              {pure
                ? <div className="imf-opts">{opt(a.s2 === 'yes', 'Yes', () => update(1, { s2: 'yes' }))}{opt(a.s2 === 'no', 'No', () => update(1, { s2: 'no' }))}</div>
                : <div className="imf-opts col">{ENDS.map((e) => opt(a.s2 === e.v, e.label, () => update(1, { s2: e.v }), e.v))}</div>}
              {pure && <p className="imf-small muted">Needs H on N, O or F, plus a lone pair on N, O or F (s14).</p>}
              {ctl(1)}
            </Step>
            <Step n={3} title="Which IMFs are present? (tick all)" status={status(2)} notes={res[2]?.notes}>
              <div className="imf-opts col">
                {IMF_LADDER.map((k) => opt(a.imfs.includes(k), IMF_NAME[k], () => update(2, { imfs: a.imfs.includes(k) ? a.imfs.filter((q) => q !== k) : [...a.imfs, k] }), k))}
              </div>
              {ctl(2)}
            </Step>
            <Step n={4} title="Strongest IMF type present" status={status(3)} notes={res[3]?.notes}>
              <div className="imf-opts">{IMF_LADDER.map((k) => opt(a.strong === k, IMF_NAME[k], () => update(3, { strong: k }), k))}</div>
              {ctl(3)}
            </Step>
            {mode === 'test' && !checked && <div className="imf-check"><button className="btn primary" onClick={checkAll}>Check all</button></div>}
            {(allOk || checked) && (
              <Verdict correct={allOk ? true : 'partial'} title={allOk ? `${s.f} done` : 'Some steps need another look'}>
                <div className="imf-next"><button className="btn sm" onClick={randomSp}>Next species</button>{!taskSp && <button className="btn sm" onClick={() => setView('rank')}>Try ranking</button>}</div>
              </Verdict>
            )}
          </div>
        </div>
      ) : (
        <div className="imf-rankwrap">
          <div className="imf-pick">
            <select className="imf-select" value={randIds ? -1 : setIdx} onChange={(e) => { const v = +e.target.value; if (v < 0) { newRandom(); return } setRandIds(null); setSetIdx(v); setOrder([]); setRres(null); setRwrong(0); setRdone(false) }} aria-label="Set">
              {RANK_SETS.map((r, i) => <option key={i} value={i}>{r.label}</option>)}
              <option value={-1}>Random set</option>
            </select>
            <button className="btn sm" onClick={newRandom}>New random set</button>
          </div>
          <p className="imf-cap">Tap the species in order of <b>increasing boiling point</b> (lowest first). Tap again to remove.</p>
          <div className="imf-chips">
            {rsp.map((x) => {
              const k = order.indexOf(x.id)
              return (
                <button key={x.id} className={'imf-chip' + (k >= 0 ? ' on' : '')} disabled={rdone} onClick={() => { setOrder(k >= 0 ? order.filter((q) => q !== x.id) : [...order, x.id]); setRres(null) }}>
                  {k >= 0 && <span className="imf-rank">{k + 1}</span>}
                  {x.f}
                  {mode === 'learn' && <small>{x.mm} g/mol</small>}
                </button>
              )
            })}
          </div>
          {mode === 'learn' && <p className="imf-small muted">Rules: H-bonding &gt; dipole–dipole &gt; London for molecules of similar size (s35); within one IMF type, bigger and heavier → higher bp (s24–s25); same mass → less compact shape → higher bp (s27–s28); a much bigger molecule can beat a smaller polar one (s29).</p>}
          {!rdone && <div className="imf-check">
            <button className="btn primary sm" onClick={checkRank}>Check</button>
            <button className="btn ghost sm" onClick={() => { setOrder([]); setRres(null) }}>Clear</button>
            {mode === 'learn' && rwrong >= 2 && <button className="btn ghost sm" onClick={showRank}>Show answer</button>}
          </div>}
          {rres && <Feedback notes={rres.notes} />}
          {rdone && (
            <div className="imf-bars" aria-label="Boiling points">
              {[...rsp].sort((p, q) => (p.bp ?? 0) - (q.bp ?? 0)).map((x) => (
                <div key={x.id} className="imf-bar">
                  <span>{x.f}</span>
                  <i style={{ width: `${8 + 92 * (((x.bp ?? 0) - bpMin) / Math.max(1, bpMax - bpMin))}%` }} />
                  <em>{r1(x.bp ?? 0)} °C <small>{srcTag(x.bpSrc)}</small></em>
                </div>
              ))}
              <p className="imf-small muted">Source tags: slide numbers, or "gk" = general-knowledge data not printed on the slides.</p>
              <button className="btn sm" onClick={() => { setOrder([]); setRres(null); setRwrong(0); setRdone(false); if (randIds) newRandom(); else setSetIdx((setIdx + 1) % RANK_SETS.length) }}>Next set</button>
            </div>
          )}
        </div>
      )}
    </Workbench>
  )
}
