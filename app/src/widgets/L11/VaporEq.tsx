import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import type { WidgetProps } from '../../types'
import { Feedback, SlideRef, Verdict, Workbench, recordAttempt, useMode, type Note } from '../../lib/kit'
import './vapor-eq.css'

/* ---------- model (general knowledge: the slides show only the shape of the curve) ----------
 * Kinetic-energy distribution of molecules (Maxwell–Boltzmann energy form):
 *   f(E) = 2/√π · (RT)^(-3/2) · √E · e^(−E/RT)
 * Fraction with E ≥ Emin = erfc(√x) + 2√(x/π)·e^(−x),  x = Emin/RT
 * Energies in kJ/mol. Emin values for the "liquids" are made-up model values. */
const RGAS = 0.008314
const EMAX = 20
function erfc(x: number) {
  const t = 1 / (1 + 0.3275911 * x)
  const y = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))))
  return y * Math.exp(-x * x)
}
const fracAbove = (Emin: number, T: number) => { const x = Emin / (RGAS * T); return erfc(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x) }
const fdist = (E: number, T: number) => { const kT = RGAS * T; return (2 / Math.sqrt(Math.PI)) * Math.pow(kT, -1.5) * Math.sqrt(E) * Math.exp(-E / kT) }
const pct = (x: number) => (x * 100 >= 10 ? (x * 100).toFixed(1) : (x * 100).toFixed(2)) + ' %'

type Strength = 'weak' | 'medium' | 'strong'
const PRESET: Record<Strength, { E: number; label: string }> = {
  weak: { E: 7.5, label: 'Weak IMFs' },
  medium: { E: 10, label: 'Medium' },
  strong: { E: 12.5, label: 'Strong IMFs' },
}
const strengthOf = (E: number): Strength | null => (Object.keys(PRESET) as Strength[]).find((k) => Math.abs(PRESET[k].E - E) < 0.01) ?? null
const T_REF = 298

/* ---------- KE plot ---------- */
interface Curve { T: number; color: string; fill: string; label: string }
function KEPlot({ curves, Emin, onEmin, compact, title }: { curves: Curve[]; Emin: number; onEmin?: (E: number) => void; compact?: boolean; title?: string }) {
  const W = 420, H = compact ? 200 : 236, L = 34, Rr = 12, Tp = 16, B = H - 34
  const YMAX = 0.25
  const x = (E: number) => L + (E / EMAX) * (W - L - Rr)
  const y = (f: number) => B - (f / YMAX) * (B - Tp)
  const svgRef = useRef<SVGSVGElement>(null)
  const drag = useRef(false)
  const toE = (cx: number) => {
    const r = svgRef.current!.getBoundingClientRect()
    const vx = ((cx - r.left) / r.width) * W
    return Math.max(1, Math.min(18, Math.round(((vx - L) / (W - L - Rr)) * EMAX * 10) / 10))
  }
  const down = (e: RPointerEvent<SVGSVGElement>) => { if (!onEmin) return; drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); onEmin(toE(e.clientX)) }
  const move = (e: RPointerEvent<SVGSVGElement>) => { if (onEmin && drag.current) onEmin(toE(e.clientX)) }
  const up = () => { drag.current = false }
  const N = 160
  const path = (T: number) => Array.from({ length: N + 1 }, (_, i) => { const E = (i / N) * EMAX; return `${i ? 'L' : 'M'}${x(E).toFixed(1)} ${y(fdist(E, T)).toFixed(1)}` }).join(' ')
  const area = (T: number) => {
    const pts: string[] = [`M${x(Emin).toFixed(1)} ${B}`]
    for (let i = 0; i <= 80; i++) { const E = Emin + (i / 80) * (EMAX - Emin); pts.push(`L${x(E).toFixed(1)} ${y(fdist(E, T)).toFixed(1)}`) }
    pts.push(`L${x(EMAX)} ${B} Z`)
    return pts.join(' ')
  }
  const avgT = curves[curves.length - 1].T
  const avg = 1.5 * RGAS * avgT
  return (
    <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className={'ve-svg' + (onEmin ? ' drag' : '')} role="img"
      aria-label={`Kinetic energy distribution${title ? ' for ' + title : ''}; minimum escape energy ${Emin} kJ/mol`}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      {title && <text x={W / 2} y={13} textAnchor="middle" className="ve-ttl">{title}</text>}
      <line x1={L} y1={B} x2={W - Rr} y2={B} className="ve-axis" />
      <line x1={L} y1={B} x2={L} y2={Tp} className="ve-axis" />
      <text x={W - Rr} y={B + 15} textAnchor="end" className="ve-t">kinetic energy (kJ/mol) →</text>
      {[0, 5, 10, 15, 20].map((E) => <text key={E} x={x(E)} y={B + 15} textAnchor="middle" className="ve-t">{E === 20 ? '' : E}</text>)}
      <text x={12} y={(B + Tp) / 2} transform={`rotate(-90 12 ${(B + Tp) / 2})`} textAnchor="middle" className="ve-t">fraction of molecules</text>
      {curves.map((c) => <path key={'a' + c.T + c.label} d={area(c.T)} fill={c.fill} />)}
      {curves.map((c) => <path key={'c' + c.T + c.label} d={path(c.T)} fill="none" stroke={c.color} strokeWidth={2.2} />)}
      {curves.map((c, i) => { const Ep = RGAS * c.T / 2; return <text key={'l' + i} x={x(Ep) + 6} y={y(fdist(Ep, c.T)) - 4} className="ve-cl" fill={c.color}>{c.label}</text> })}
      {!compact && <g><line x1={x(avg)} y1={B} x2={x(avg)} y2={Tp + 30} className="ve-avg" /><text x={x(avg) + 3} y={Tp + 28} className="ve-t">average KE</text></g>}
      <g className="ve-emin">
        <line x1={x(Emin)} y1={B} x2={x(Emin)} y2={Tp + 4} />
        {onEmin && <circle cx={x(Emin)} cy={Tp + 6} r={7} />}
        <text x={x(Emin) + (Emin > 14 ? -8 : 8)} y={Tp + (compact ? 22 : 10)} textAnchor={Emin > 14 ? 'end' : 'start'} className="ve-t strong">min. KE to escape</text>
      </g>
    </svg>
  )
}

/* ---------- closed-flask simulation ---------- */
interface P { x: number; y: number; vx: number; vy: number }
interface Sim { ps: P[]; t: number; evts: { t: number; e: 0 | 1 }[]; hist: { t: number; ev: number; cd: number; n: number }[]; nextH: number }
const SW = 360, TOP = 22, SURF = 214, BOT = 268
const WIDE = 320, NARROW = 170
const V300 = 140 // px/s at 300 K
const KEV = 150 // evaporation events per s for the wide flask per unit escape fraction
const CAP = 260
const WIN = 4
const newSim = (): Sim => ({ ps: [], t: 0, evts: [], hist: [], nextH: 0 })
/** condensation events per s per vapor molecule: 1 / (mean round-trip time); 1.47 = ⟨1/(speed factor · sin θ)⟩ for the spawn distribution below */
const hitRate = (T: number) => (V300 * Math.sqrt(T / 300)) / (2 * (SURF - TOP - 8) * 1.47)
const nEq = (T: number, E: number, W: number) => (KEV * (W / WIDE) * fracAbove(E, T)) / hitRate(T)

function stepSim(s: Sim, dt: number, T: number, E: number, W: number) {
  const x0 = (SW - W) / 2
  const v0 = V300 * Math.sqrt(T / 300)
  const speed = () => v0 * (0.6 + 0.8 * Math.random())
  let k = KEV * (W / WIDE) * fracAbove(E, T) * dt
  while (k > 0) {
    if (Math.random() < Math.min(1, k) && s.ps.length < CAP) {
      const a = -Math.PI * (0.12 + 0.76 * Math.random()), sp = speed()
      s.ps.push({ x: x0 + 8 + Math.random() * (W - 16), y: SURF - 4, vx: sp * Math.cos(a), vy: sp * Math.sin(a) })
      s.evts.push({ t: s.t, e: 1 })
    }
    k -= 1
  }
  const keep: P[] = []
  for (const p of s.ps) {
    p.x += p.vx * dt; p.y += p.vy * dt
    let bounced = false
    if (p.x < x0 + 5) { p.x = x0 + 5; p.vx = Math.abs(p.vx); bounced = true }
    if (p.x > x0 + W - 5) { p.x = x0 + W - 5; p.vx = -Math.abs(p.vx); bounced = true }
    if (p.y < TOP + 5) { p.y = TOP + 5; p.vy = Math.abs(p.vy); bounced = true }
    if (bounced) { const m = Math.hypot(p.vx, p.vy) || 1, sp = speed(); p.vx *= sp / m; p.vy *= sp / m } // walls at temperature T
    if (p.y >= SURF - 3 && p.vy > 0) { s.evts.push({ t: s.t, e: 0 }); continue } // strikes the liquid surface and condenses (s59)
    keep.push(p)
  }
  s.ps = keep
  s.t += dt
  while (s.evts.length && s.evts[0].t < s.t - WIN) s.evts.shift()
  if (s.t >= s.nextH) {
    const span = Math.min(WIN, Math.max(0.5, s.t))
    let ev = 0, cd = 0
    for (const e of s.evts) { if (e.e) ev++; else cd++ }
    s.hist.push({ t: s.t, ev: ev / span, cd: cd / span, n: s.ps.length })
    if (s.hist.length > 160) s.hist.shift()
    s.nextH = s.t + 0.25
  }
}

function RateChart({ sim }: { sim: Sim }) {
  const W = 340, H = 120, L = 30, B = H - 20, Tp = 10
  const hs = sim.hist
  const t1 = Math.max(10, hs.length ? hs[hs.length - 1].t : 0), t0 = Math.max(0, t1 - 40)
  const ymax = Math.max(4, ...hs.map((h) => Math.max(h.ev, h.cd))) * 1.15
  const X = (t: number) => L + ((t - t0) / (t1 - t0)) * (W - L - 6)
  const Y = (v: number) => B - (v / ymax) * (B - Tp)
  const line = (k: 'ev' | 'cd') => hs.filter((h) => h.t >= t0).map((h, i) => `${i ? 'L' : 'M'}${X(h.t).toFixed(1)} ${Y(h[k]).toFixed(1)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="ve-svg" role="img" aria-label="Rates of evaporation and condensation over time">
      <line x1={L} y1={B} x2={W - 6} y2={B} className="ve-axis" /><line x1={L} y1={B} x2={L} y2={Tp} className="ve-axis" />
      <text x={W - 6} y={H - 5} textAnchor="end" className="ve-t">time →</text>
      <text x={L - 4} y={Tp + 8} textAnchor="end" className="ve-t">{Math.round(ymax)}</text>
      <text x={L - 4} y={B} textAnchor="end" className="ve-t">0</text>
      {hs.length > 1 && <><path d={line('ev')} className="ve-ln ev" /><path d={line('cd')} className="ve-ln cd" /></>}
      <g className="ve-legend"><rect x={L + 8} y={Tp} width={10} height={4} className="ev" /><text x={L + 22} y={Tp + 5}>evaporation /s</text>
        <rect x={L + 120} y={Tp} width={10} height={4} className="cd" /><text x={L + 134} y={Tp + 5}>condensation /s</text></g>
    </svg>
  )
}

/* ---------- predict-then-reveal ---------- */
interface QQ { q: string; opts: string[]; a: number; ex: string; demo?: { T?: number; s?: Strength; wide?: boolean; label: string } }
const QUIZ: QQ[] = [
  { q: 'You warm the same liquid from 298 K to 350 K. The **rate of evaporation** per unit surface area…', opts: ['increases', 'decreases', 'stays the same'], a: 0,
    ex: 'At higher T a larger fraction of molecules has at least the minimum KE to escape (bigger shaded tail), so the rate goes up (s56).', demo: { T: 350, label: 'Run the flask at 350 K' } },
  { q: '…and the **equilibrium vapor pressure** in the closed flask…', opts: ['increases', 'decreases', 'stays the same'], a: 0,
    ex: 'More molecules leave per second, so more must pile up in the vapor before condensation can match evaporation: the vapor pressure at equilibrium rises with T (general knowledge; vapor pressure vs T is developed in L12).', demo: { T: 350, label: 'Run at 350 K, then compare with 298 K' } },
  { q: 'Liquids A and B are at the same T. B has **stronger IMFs**. Which evaporates faster?', opts: ['A', 'B', 'same rate'], a: 0,
    ex: 'Stronger IMFs mean a higher minimum KE to escape, so a smaller fraction of B can leave: A (weaker IMFs) evaporates faster (s57).', demo: { s: 'strong', label: 'Run strong IMFs' } },
  { q: 'Which liquid has the **higher equilibrium vapor pressure**?', opts: ['A (weaker IMFs)', 'B (stronger IMFs)', 'they are equal'], a: 0,
    ex: 'With stronger attractions a larger fraction of molecules stays in the condensed phase (s58), so B ends with fewer molecules in the vapor: A has the higher vapor pressure.', demo: { s: 'weak', label: 'Run weak IMFs' } },
  { q: 'You use a **wider flask**, so the liquid surface area doubles (same T, same liquid). The total **rate of evaporation**…', opts: ['increases', 'decreases', 'stays the same'], a: 0,
    ex: 'Rate of evaporation depends on surface area (s55): twice the surface lets twice as many molecules escape per second.', demo: { wide: true, label: 'Run the wide flask' } },
  { q: '…and the **equilibrium vapor pressure**…', opts: ['increases', 'decreases', 'stays the same'], a: 2,
    ex: 'A larger surface also catches returning molecules faster, so condensation speeds up by the same factor. The vapor ends with the same number of molecules per unit volume, so the vapor pressure is unchanged (general knowledge, not stated on the slides). Compare "particles per volume" for the two flasks.', demo: { wide: false, label: 'Run the narrow flask' } },
  { q: 'At equilibrium in the closed flask, evaporation…', opts: ['stops', 'continues, at the same rate as condensation', 'continues, faster than condensation'], a: 1,
    ex: 'The equilibrium is **dynamic**: molecules keep leaving and returning, at equal rates (s60). Before equilibrium, evaporation is faster (s59).' },
  { q: 'Molecules that escape have ___ than the average kinetic energy, so the remaining liquid ___.', opts: ['more; cools down', 'more; warms up', 'less; cools down'], a: 0,
    ex: 'Only the high-KE tail escapes, so the average KE of what is left drops and T falls: evaporation cools (s55).' },
]

type Tab = 'curve' | 'compare' | 'flask' | 'quiz'

export default function VaporEq({ mode: forced, onResult, compact }: WidgetProps) {
  const [mode, setMode] = useMode(forced)
  const [tab, setTab] = useState<Tab>('curve')
  const [T, setT] = useState(T_REF)
  const [E, setE] = useState(PRESET.medium.E)
  const [showRef, setShowRef] = useState(true)
  // flask
  const [wide, setWide] = useState(true)
  const [running, setRunning] = useState(false)
  const [fast, setFast] = useState(false)
  const [, setFrame] = useState(0)
  const sim = useRef<Sim>(newSim())
  const prm = useRef({ T, E, W: WIDE, fast })
  prm.current = { T, E, W: wide ? WIDE : NARROW, fast }
  // quiz
  const [ans, setAns] = useState<(number | null)[]>(QUIZ.map(() => null))
  const [checked, setChecked] = useState(false)
  const fired = useRef(false)

  useEffect(() => {
    if (!running) return
    let id = 0, last = performance.now()
    const loop = (now: number) => {
      const p = prm.current
      const dt = Math.min(0.05, (now - last) / 1000) * (p.fast ? 3 : 1)
      last = now
      // substeps keep fast mode stable
      const n = p.fast ? 3 : 1
      for (let i = 0; i < n; i++) stepSim(sim.current, dt / n, p.T, p.E, p.W)
      setFrame((f) => (f + 1) % 1e6)
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [running])

  const restartFlask = (run = true) => { sim.current = newSim(); setFrame((f) => f + 1); setRunning(run) }
  const resetAll = () => {
    setT(T_REF); setE(PRESET.medium.E); setWide(true); restartFlask(false); setAns(QUIZ.map(() => null)); setChecked(false); fired.current = false
  }
  const strength = strengthOf(E)
  const fT = fracAbove(E, T), fRef = fracAbove(E, T_REF)

  const tSlider = (
    <label className="ve-ctl">T <input type="range" min={250} max={380} step={1} value={T} onChange={(e) => setT(+e.target.value)} aria-label="Temperature in kelvin" /> <b>{T} K</b></label>
  )
  const strengthSeg = (
    <div className="seg" title="IMF strength sets the minimum KE needed to escape">
      {(Object.keys(PRESET) as Strength[]).map((k) => <button key={k} className={strength === k ? 'on' : ''} onClick={() => setE(PRESET[k].E)}>{PRESET[k].label}</button>)}
    </div>
  )

  /* ----- flask derived ----- */
  const W = wide ? WIDE : NARROW, x0 = (SW - W) / 2
  const s = sim.current
  const last = s.hist[s.hist.length - 1]
  const evR = last?.ev ?? 0, cdR = last?.cd ?? 0
  const n = s.ps.length
  const neq = nEq(T, E, W)
  const perVol = n / (W / WIDE)
  const phase = s.t < 0.5 ? 'start' : n < neq - Math.max(3, 0.18 * neq) ? 'before' : n > neq + Math.max(4, 0.22 * neq) ? 'over' : 'eq'
  const liquidDots = Array.from({ length: Math.floor((W - 12) / 11) * 4 }, (_, i) => {
    const cols = Math.floor((W - 12) / 11), r = Math.floor(i / cols), c = i % cols
    return { x: x0 + 10 + c * 11 + (r % 2 ? 5.5 : 0), y: SURF + 8 + r * 11 }
  }).filter((d) => d.x < x0 + W - 6)

  /* ----- quiz ----- */
  const answered = ans.filter((v) => v != null).length
  const score = ans.filter((v, i) => v === QUIZ[i].a).length
  const finish = (sc: number) => {
    if (fired.current) return
    fired.current = true
    const ok = sc === QUIZ.length
    onResult?.({ correct: ok, score: sc / QUIZ.length, summary: `Evaporation/equilibrium predictions: ${sc}/${QUIZ.length}` })
    recordAttempt({ id: 'vapor-eq', lecture: 'L11', topic: 'Evaporation & dynamic equilibrium', correct: ok, score: sc / QUIZ.length })
  }
  const choose = (qi: number, oi: number) => {
    if (mode === 'learn' && ans[qi] != null) return // predict once, then reveal
    if (mode === 'test' && checked) return
    const nx = ans.map((v, i) => (i === qi ? oi : v))
    setAns(nx)
    if (mode === 'learn' && nx.every((v) => v != null)) finish(nx.filter((v, i) => v === QUIZ[i].a).length)
  }
  const demo = (d: NonNullable<QQ['demo']>) => {
    if (d.T != null) setT(d.T); else setT(T_REF)
    if (d.s) setE(PRESET[d.s].E); else if (d.T == null) setE(PRESET.medium.E)
    if (d.wide != null) setWide(d.wide)
    setTab('flask'); restartFlask(true)
  }
  const revealQ = (i: number) => (mode === 'learn' ? ans[i] != null : checked)

  return (
    <Workbench title="Evaporation & dynamic equilibrium" compact={compact} mode={mode} onMode={setMode} onReset={resetAll}
      subtitle={<>KE distribution, IMF strength, closed flask <SlideRef l="L11" s={56} /> <SlideRef l="L11" s={60} /></>}
      tools={<div className="seg ve-tabs">
        {([['curve', 'KE curve'], ['compare', 'A vs B'], ['flask', 'Flask'], ['quiz', 'Predict']] as [Tab, string][]).map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => { setTab(k); if (k !== 'flask') setRunning(false) }}>{l}</button>)}
      </div>}>
      {tab === 'curve' && (
        <div className={'ve-layout' + (compact ? ' compact' : '')}>
          <div>
            <KEPlot Emin={E} onEmin={setE} curves={[
              ...(showRef && T !== T_REF ? [{ T: T_REF, color: '#5b5bb5', fill: 'rgba(91, 91, 181, .28)', label: `T₁ = ${T_REF} K` }] : []),
              { T, color: '#8b1a1a', fill: 'rgba(139, 26, 26, .32)', label: showRef && T !== T_REF ? `T₂ = ${T} K` : `${T} K` },
            ]} />
            <p className="ve-small muted">Drag anywhere on the plot (or use the slider) to move the minimum-KE line. Shaded area = fraction of molecules with enough KE to escape (s56–s57).</p>
          </div>
          <div className="ve-side">
            <div className="ve-ctls">
              {tSlider}
              <label className="ve-ctl">E<sub>min</sub> <input type="range" min={1} max={18} step={0.1} value={E} onChange={(e) => setE(+e.target.value)} aria-label="Minimum kinetic energy to escape" /> <b>{E.toFixed(1)}</b></label>
              {strengthSeg}
              <label className="ve-check"><input type="checkbox" checked={showRef} onChange={(e) => setShowRef(e.target.checked)} /> show T₁ = {T_REF} K for comparison</label>
            </div>
            <div className="ve-read">
              <div><span>Fraction able to escape at {T} K</span><b>{pct(fT)}</b></div>
              {T !== T_REF && <div><span>at {T_REF} K</span><b>{pct(fRef)}</b></div>}
              {T !== T_REF && <div><span>Evaporation rate vs {T_REF} K</span><b>× {(fT / fRef).toFixed(2)}</b></div>}
            </div>
            <ul className="ve-notes">
              <li>Rate of evaporation depends on <b>temperature</b>, <b>surface area</b> and <b>IMF strength</b> <SlideRef l="L11" s={55} />.</li>
              <li>Raising T flattens and stretches the curve, so a bigger fraction lies past E<sub>min</sub>: faster evaporation <SlideRef l="L11" s={56} />.</li>
              <li>Escaping molecules have <b>above-average KE</b>, so the liquid left behind cools <SlideRef l="L11" s={55} />.</li>
              <li>Stronger IMFs push E<sub>min</sub> to the right: smaller tail, slower evaporation <SlideRef l="L11" s={57} />.</li>
            </ul>
            <p className="ve-small muted">Curve: Maxwell–Boltzmann energy distribution, f(E) ∝ √E·e<sup>−E/RT</sup>. The formula and the E<sub>min</sub> numbers are a model (general knowledge); the slides show only the shape.</p>
          </div>
        </div>
      )}

      {tab === 'compare' && (
        <div>
          <div className="ve-ctls row">{tSlider}</div>
          <div className="ve-pair">
            {([['A', PRESET.weak.E, 'Smaller IMFs'], ['B', PRESET.strong.E, 'Larger IMFs']] as [string, number, string][]).map(([k, Em, lab]) => {
              const fr = fracAbove(Em, T)
              return (
                <div key={k} className="ve-card">
                  <KEPlot compact title={`Liquid ${k}: ${lab.toLowerCase()}`} Emin={Em} curves={[{ T, color: '#8b1a1a', fill: 'rgba(139, 26, 26, .34)', label: '' }]} />
                  <ul className="ve-notes">
                    <li>{lab}</li>
                    <li>{k === 'A' ? 'Lower' : 'Higher'} KE required to escape (E<sub>min</sub> = {Em} kJ/mol, model value)</li>
                    <li>Fraction able to escape: <b>{pct(fr)}</b></li>
                    <li><b>{k} evaporates {k === 'A' ? 'faster' : 'slower'}</b></li>
                  </ul>
                </div>
              )
            })}
          </div>
          <p className="ve-small">At {T} K liquid A has <b>{(fracAbove(PRESET.weak.E, T) / fracAbove(PRESET.strong.E, T)).toFixed(1)}×</b> as many molecules able to escape as B <SlideRef l="L11" s={57} />. Slide the temperature: both tails grow, but A stays ahead.</p>
        </div>
      )}

      {tab === 'flask' && (
        <div className={'ve-layout' + (compact ? ' compact' : '')}>
          <div>
            <svg viewBox={`0 0 ${SW} ${BOT + 14}`} className="ve-svg ve-flask" role="img" aria-label={`Closed container: ${n} molecules in the vapor`}>
              <rect x={x0} y={TOP - 6} width={W} height={BOT - TOP + 6} rx={12} className="ve-glass" />
              <rect x={x0 - 4} y={TOP - 12} width={W + 8} height={8} rx={4} className="ve-lid" />
              <rect x={x0 + 1.5} y={SURF} width={W - 3} height={BOT - SURF - 1.5} rx={10} className="ve-liquid" />
              {liquidDots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={4.6} className="ve-ldot" />)}
              {s.ps.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={4.2} className="ve-gdot" />)}
              <text x={x0 + 8} y={TOP + 12} className="ve-t">closed lid</text>
            </svg>
            <div className="ve-ctls row">
              {!running ? <button className="btn primary sm" onClick={() => (s.t > 0 ? setRunning(true) : restartFlask(true))}>{s.t > 0 ? 'Resume' : 'Start: pour liquid in'}</button>
                : <button className="btn sm" onClick={() => setRunning(false)}>Pause</button>}
              <button className="btn ghost sm" onClick={() => restartFlask(running)}>Empty vapor & restart</button>
              <div className="seg"><button className={!fast ? 'on' : ''} onClick={() => setFast(false)}>1×</button><button className={fast ? 'on' : ''} onClick={() => setFast(true)}>3×</button></div>
            </div>
          </div>
          <div className="ve-side">
            <div className="ve-ctls">
              {tSlider}
              {strengthSeg}
              <div className="seg" title="Surface area of the liquid">
                <button className={!wide ? 'on' : ''} onClick={() => setWide(false)}>Narrow flask</button>
                <button className={wide ? 'on' : ''} onClick={() => setWide(true)}>Wide flask (≈2× area)</button>
              </div>
            </div>
            <div className={'ve-status ' + phase}>
              {phase === 'start' && <>A liquid is placed in an empty closed container and begins to evaporate <SlideRef l="L11" s={59} />.</>}
              {phase === 'before' && <><b>Before equilibrium:</b> evaporation is faster than condensation, so molecules pile up in the vapor <SlideRef l="L11" s={59} />.</>}
              {phase === 'eq' && <><b>Dynamic equilibrium:</b> rate of evaporation = rate of condensation. Molecules still leave and return, but the amount of vapor stays constant <SlideRef l="L11" s={60} />.</>}
              {phase === 'over' && <><b>Too much vapor for these conditions:</b> condensation is faster than evaporation until the rates match again.</>}
            </div>
            <div className="ve-read">
              <div><span>Evaporation (last {WIN} s)</span><b className="ev">{evR.toFixed(1)} /s</b></div>
              <div><span>Condensation (last {WIN} s)</span><b className="cd">{cdR.toFixed(1)} /s</b></div>
              <div><span>Molecules in vapor</span><b>{n}</b></div>
              <div><span>Particles per volume ∝ vapor pressure</span><b>{Math.round(perVol)}</b></div>
            </div>
            <RateChart sim={s} />
            <p className="ve-small muted">Each red dot that strikes the liquid surface gives up its KE and condenses <SlideRef l="L11" s={59} />. Evaporation uses the escaping fraction from the KE curve at this T and IMF strength (model). Random fluctuations are normal.</p>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <div className="ve-quiz">
          <p className="ve-small">{mode === 'learn' ? 'Predict first; the answer appears as soon as you pick. Then test it in the flask.' : 'Answer every question, then press Check all.'}</p>
          {QUIZ.map((q, i) => {
            const rv = revealQ(i), mine = ans[i]
            const notes: Note[] = rv && mine != null ? [{ level: mine === q.a ? 'ok' : 'err', msg: (mine === q.a ? '' : `Answer: **${q.opts[q.a]}**. `) + q.ex }] : rv ? [{ level: 'err', msg: `Not answered. Answer: **${q.opts[q.a]}**. ${q.ex}` }] : []
            return (
              <div key={i} className={'ve-q' + (rv ? (mine === q.a ? ' ok' : ' err') : '')}>
                <div className="ve-qh"><span className="ve-qn">{i + 1}</span><Fmt s={q.q} /></div>
                <div className="ve-opts">
                  {q.opts.map((o, oi) => <button key={oi} className={(mine === oi ? 'on' : '') + (rv && oi === q.a ? ' right' : '')} onClick={() => choose(i, oi)} disabled={rv && mode === 'learn'}>{o}</button>)}
                </div>
                <Feedback notes={notes} />
                {rv && q.demo && <button className="btn ghost sm" onClick={() => demo(q.demo!)}>{q.demo.label} ↗</button>}
              </div>
            )
          })}
          {mode === 'test' && !checked && <div className="ve-ctls row"><button className="btn primary" disabled={answered === 0} onClick={() => { setChecked(true); finish(score) }}>Check all</button><span className="muted ve-small">{answered}/{QUIZ.length} answered</span></div>}
          {((mode === 'learn' && answered === QUIZ.length) || (mode === 'test' && checked)) && (
            <Verdict correct={score === QUIZ.length ? true : score >= QUIZ.length / 2 ? 'partial' : false} title={`${score} / ${QUIZ.length} predictions right`}>
              <div className="ve-ctls row"><button className="btn sm" onClick={() => { setAns(QUIZ.map(() => null)); setChecked(false); fired.current = false }}>Try again</button></div>
            </Verdict>
          )}
        </div>
      )}
    </Workbench>
  )
}

/** tiny **bold** formatter for quiz prompts */
function Fmt({ s }: { s: string }) {
  return <span>{s.split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p))}</span>
}
