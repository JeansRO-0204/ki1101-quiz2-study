// L12 'bragg': X-ray diffraction and Bragg's law, nλ = 2d sin θ (slides 19–25, 28).
// Explore: two/three planes of atoms, incoming and reflected waves, path difference 2d sin θ highlighted,
// the two exiting waves and their sum, and an idealised intensity-vs-θ scan. Workbench: step-checked Bragg problems.
import { Fragment, useMemo, useState } from 'react'
import type { WidgetProps, Mode } from '../../types'
import { Workbench, useMode, Step, Verdict, NumInput, Tex, Md, SlideRef, recordAttempt, type Note } from '../../lib/kit'
import { BRAGG_PROBLEMS, REARRANGE, randomBragg, solveBragg, orderFor, rad, deg, sinD, type BraggProblem } from './braggData'
import { useSteps, StepButtons, useReportOnce, Choice, num, near, blank, fmt, type StepResult } from './cellKit'
import './cells.css'

/* ---------------- diagram ---------------- */
const PX = 22 // px per Å
const VW = 360, VH = 250, Y0 = 82, CX = 180
type P2 = [number, number]
const add = (a: P2, b: P2, k = 1): P2 => [a[0] + b[0] * k, a[1] + b[1] * k]
const dot = (a: P2, b: P2) => a[0] * b[0] + a[1] * b[1]
const pts = (ps: P2[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')

/** Is 2d sin θ an integer number of wavelengths? */
export function braggState(theta: number, d: number, lam: number) {
  const delta = 2 * d * sinD(theta)
  const m = delta / lam
  const n = Math.round(m)
  return { delta, m, n, on: n >= 1 && Math.abs(m - n) < 0.03 }
}

function wavePath(from: P2, dir: P2, len: number, phase0: number, k: number, amp: number): string {
  const perp: P2 = [-dir[1], dir[0]]
  const out: P2[] = []
  for (let t = 0; t <= len; t += 2) {
    const ph = phase0 + k * t
    out.push(add(add(from, dir, t), perp, amp * Math.sin(ph)))
  }
  return pts(out)
}

export function BraggDiagram({ theta, d, lam, uid = 'bd' }: { theta: number; d: number; lam: number; uid?: string }) {
  const th = rad(theta)
  const dpx = d * PX
  const lpx = lam * PX
  const k = (2 * Math.PI) / lpx
  const inn: P2 = [Math.cos(th), Math.sin(th)] // travelling down-right
  const out: P2 = [Math.cos(th), -Math.sin(th)] // travelling up-right
  const R1: P2 = [CX, Y0], R2: P2 = [CX, Y0 + dpx]
  const planes = [Y0, Y0 + dpx, Y0 + 2 * dpx].filter((y) => y < VH - 6)
  const st = braggState(theta, d, lam)
  const L = 420
  const ray = (R: P2) => {
    const start = add(R, inn, -L)
    const ph0 = k * dot(start, inn)
    const phR = k * dot(R, inn)
    return { start, ph0, phR }
  }
  const r1 = ray(R1), r2 = ray(R2)
  const ds = dpx * Math.sin(th)
  const A = add(R2, inn, -ds), B = add(R2, out, ds)
  const good = st.on
  const inCol = '#ff2d55', outCol = good ? '#1f8a3c' : '#ff2d55'
  const arc = (R: P2, left: boolean) => {
    const r = 24
    const a0 = left ? Math.PI : 0, a1 = left ? Math.PI + th : -th
    const p0: P2 = [R[0] + r * Math.cos(a0), R[1] + r * Math.sin(a0)], p1: P2 = [R[0] + r * Math.cos(a1), R[1] + r * Math.sin(a1)]
    const lab: P2 = [R[0] + (r + 9) * Math.cos((a0 + a1) / 2), R[1] + (r + 9) * Math.sin((a0 + a1) / 2)]
    return (
      <g>
        <path d={`M${p0[0]},${p0[1]} A${r},${r} 0 0 ${left ? 1 : 0} ${p1[0]},${p1[1]}`} fill="none" stroke="#6b6b73" strokeWidth={1} />
        <text x={lab[0]} y={lab[1] + 3} fontSize={11} textAnchor="middle" fill="#3c3c43" fontStyle="italic">θ</text>
      </g>
    )
  }
  return (
    <svg className="bragg-svg" viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label={`Bragg reflection: theta ${theta.toFixed(1)} degrees, d ${d.toFixed(2)} angstrom, lambda ${lam.toFixed(2)} angstrom`}>
      <defs>
        <clipPath id={`${uid}-clip`}><rect x={0} y={0} width={VW} height={VH} /></clipPath>
      </defs>
      <g clipPath={`url(#${uid}-clip)`}>
        {/* planes of atoms */}
        {planes.map((y, i) => (
          <g key={i}>
            <line x1={6} x2={VW - 6} y1={y} y2={y} stroke="#9a9aa2" strokeDasharray="4 4" strokeWidth={1} />
            {Array.from({ length: 21 }, (_, j) => CX + (j - 10) * 18).filter((x) => x > 4 && x < VW - 4).map((x) => <circle key={x} cx={x} cy={y} r={3.3} fill="#6b6b73" />)}
          </g>
        ))}
        <line x1={CX} x2={CX} y1={Y0 - 40} y2={Math.min(VH, Y0 + 2 * dpx + 8)} stroke="#9a9aa2" strokeDasharray="3 4" strokeWidth={0.8} />
        {/* incoming and outgoing waves */}
        {[r1, r2].map((r, i) => {
          const R = i === 0 ? R1 : R2
          return (
            <g key={i} opacity={i === 0 ? 1 : 0.92}>
              <polyline points={wavePath(r.start, inn, L, r.ph0, k, 4.5)} fill="none" stroke={inCol} strokeWidth={1.6} />
              <polyline points={wavePath(R, out, L, r.phR, k, 4.5)} fill="none" stroke={outCol} strokeWidth={1.6} />
            </g>
          )
        })}
        {/* wavefronts and extra path */}
        <line x1={R1[0]} y1={R1[1]} x2={A[0]} y2={A[1]} stroke="#007aff" strokeDasharray="3 3" strokeWidth={1.1} />
        <line x1={R1[0]} y1={R1[1]} x2={B[0]} y2={B[1]} stroke="#007aff" strokeDasharray="3 3" strokeWidth={1.1} />
        <polyline points={pts([A, R2, B])} fill="none" stroke="#ff9f0a" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
        {ds > 16 && (
          <>
            <text x={(A[0] + R2[0]) / 2 - 8} y={(A[1] + R2[1]) / 2 + 4} fontSize={10.5} textAnchor="end" fill="#a35a00">d sin θ</text>
            <text x={(B[0] + R2[0]) / 2 + 8} y={(B[1] + R2[1]) / 2 + 4} fontSize={10.5} fill="#a35a00">d sin θ</text>
          </>
        )}
        {arc(R1, true)}{arc(R1, false)}
        <circle cx={R1[0]} cy={R1[1]} r={4.5} fill="#1d1d1f" /><circle cx={R2[0]} cy={R2[1]} r={4.5} fill="#1d1d1f" />
        {/* d marker */}
        <g stroke="#1d1d1f" strokeWidth={1}>
          <line x1={VW - 22} x2={VW - 22} y1={Y0} y2={Y0 + dpx} />
          <line x1={VW - 28} x2={VW - 16} y1={Y0} y2={Y0} /><line x1={VW - 28} x2={VW - 16} y1={Y0 + dpx} y2={Y0 + dpx} />
        </g>
        <text x={VW - 12} y={Y0 + dpx / 2 + 4} fontSize={12} fontStyle="italic" fill="#1d1d1f">d</text>
        {/* callouts */}
        <text x={8} y={16} fontSize={11} fill="#c21d45">incoming X-rays</text>
        <text x={VW - 8} y={16} fontSize={11} textAnchor="end" fill={good ? '#1f8a3c' : '#c21d45'}>{good ? `in phase: n = ${st.n}` : 'out of phase'}</text>
      </g>
    </svg>
  )
}

/** The two exiting waves (shifted by the path difference) and their sum. */
export function WaveSum({ delta, lam }: { delta: number; lam: number }) {
  const x0 = 62, x1 = VW - 8, cycles = 3
  const w = (x1 - x0) / cycles
  const shift = (delta / lam) * 2 * Math.PI
  const row = (cy: number, amp: number, f: (ph: number) => number) => {
    const ps: P2[] = []
    for (let x = x0; x <= x1; x += 2) ps.push([x, cy - amp * f(((x - x0) / w) * 2 * Math.PI)])
    return pts(ps)
  }
  const sumAmp = Math.abs(2 * Math.cos(shift / 2))
  const on = braggStateFrom(delta, lam)
  return (
    <svg className="bragg-svg bragg-sum" viewBox={`0 0 ${VW} 118`} role="img" aria-label="Exiting waves and their sum">
      {[{ y: 18, l: 'from plane 1' }, { y: 46, l: 'from plane 2' }, { y: 88, l: 'sum' }].map((r) => (
        <g key={r.l}><line x1={x0} x2={x1} y1={r.y} y2={r.y} stroke="#e3e3e8" /><text x={4} y={r.y + 4} fontSize={10.5} fill="#6b6b73">{r.l}</text></g>
      ))}
      <polyline points={row(18, 9, Math.sin)} fill="none" stroke="#ff2d55" strokeWidth={1.6} />
      <polyline points={row(46, 9, (p) => Math.sin(p - shift))} fill="none" stroke="#af52de" strokeWidth={1.6} />
      <polyline points={row(88, 9, (p) => Math.sin(p) + Math.sin(p - shift))} fill="none" stroke={on ? '#1f8a3c' : '#8e8e93'} strokeWidth={2} />
      <text x={x1} y={114} fontSize={10.5} textAnchor="end" fill="#6b6b73">amplitude {sumAmp.toFixed(2)} of 2</text>
    </svg>
  )
}
const braggStateFrom = (delta: number, lam: number) => { const m = delta / lam, n = Math.round(m); return n >= 1 && Math.abs(m - n) < 0.03 }

/** Idealised scan: intensity from N equally spaced planes vs θ. Click to set θ. */
export function IntensityScan({ d, lam, theta, onPick }: { d: number; lam: number; theta: number; onPick?: (t: number) => void }) {
  const N = 6, x0 = 30, x1 = VW - 10, yb = 92, yt = 16
  const X = (t: number) => x0 + (t / 90) * (x1 - x0)
  const I = (t: number) => {
    const ph = (2 * Math.PI * 2 * d * sinD(t)) / lam
    const s = Math.sin(ph / 2)
    if (Math.abs(s) < 1e-6) return 1
    const v = Math.sin((N * ph) / 2) / (N * s)
    return v * v
  }
  const path: P2[] = []
  for (let t = 0.2; t <= 89.8; t += 0.15) path.push([X(t), yb - (yb - yt) * I(t)])
  const peaks: { n: number; t: number }[] = []
  for (let n = 1; n <= 8; n++) { const s = (n * lam) / (2 * d); if (s <= 1) peaks.push({ n, t: deg(Math.asin(s)) }) }
  const pick = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!onPick) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * VW
    const t = Math.max(2, Math.min(88, ((x - x0) / (x1 - x0)) * 90))
    onPick(Math.round(t * 10) / 10)
  }
  return (
    <svg className="bragg-svg bragg-scan" viewBox={`0 0 ${VW} 116`} onPointerDown={pick} role="img" aria-label="Diffracted intensity against theta">
      <line x1={x0} x2={x1} y1={yb} y2={yb} stroke="#c7c7cc" />
      {[0, 30, 60, 90].map((t) => <g key={t}><line x1={X(t)} x2={X(t)} y1={yb} y2={yb + 4} stroke="#c7c7cc" /><text x={X(t)} y={yb + 14} fontSize={9.5} textAnchor="middle" fill="#8e8e93">{t}°</text></g>)}
      <text x={4} y={yt + 4} fontSize={9.5} fill="#8e8e93">I</text>
      <polyline points={pts(path)} fill="none" stroke="#007aff" strokeWidth={1.5} />
      {peaks.map((p) => <text key={p.n} x={X(p.t)} y={yt - 3} fontSize={9.5} textAnchor="middle" fill="#0a6cf0">n={p.n}</text>)}
      <line x1={X(theta)} x2={X(theta)} y1={yt} y2={yb} stroke="#ff9f0a" strokeWidth={1.5} />
      <circle cx={X(theta)} cy={yb - (yb - yt) * I(theta)} r={3.5} fill="#ff9f0a" />
      <text x={VW - 8} y={yb + 22} fontSize={9.5} textAnchor="end" fill="#8e8e93">θ (idealised, {N} planes){onPick ? ' · tap to set θ' : ''}</text>
    </svg>
  )
}

/* ---------------- Explore ---------------- */
function Slider({ label, value, min, max, step, unit, onChange, digits = 2 }: { label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (v: number) => void; digits?: number }) {
  return (
    <label className="bragg-slider">
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <output>{value.toFixed(digits)} {unit}</output>
    </label>
  )
}

function Explore() {
  const [theta, setTheta] = useState(20)
  const [d, setD] = useState(2.82)
  const [lam, setLam] = useState(1.54)
  const st = braggState(theta, d, lam)
  const orders: { n: number; t: number }[] = []
  for (let n = 1; n <= 4; n++) { const s = (n * lam) / (2 * d); if (s < 0.999) orders.push({ n, t: deg(Math.asin(s)) }) }
  return (
    <div className="cell-grid">
      <div>
        <BraggDiagram theta={theta} d={d} lam={lam} uid="bx" />
        <div className="bragg-sliders">
          <Slider label="θ" value={theta} min={2} max={88} step={0.1} unit="°" digits={1} onChange={setTheta} />
          <Slider label="d" value={d} min={0.6} max={6.5} step={0.01} unit="Å" onChange={setD} />
          <Slider label="λ" value={lam} min={0.5} max={2.5} step={0.01} unit="Å" onChange={setLam} />
        </div>
        <div className="row bragg-snaps">
          <span className="muted">Jump to a peak:</span>
          {orders.length ? orders.map((o) => <button key={o.n} className="btn sm" onClick={() => setTheta(Math.round(o.t * 10) / 10)}>n = {o.n} ({o.t.toFixed(1)}°)</button>) : <span className="muted">none: λ &gt; 2d, so no angle works</span>}
        </div>
      </div>
      <div>
        <div className={'cell-card bragg-read ' + (st.on ? 'on' : '')}>
          <div className="bragg-eq"><Tex>{'n\\lambda = 2d\\sin\\theta'}</Tex> <SlideRef l="L12" s={22} /></div>
          <div className="bragg-line">Extra path (orange) <Tex>{`= 2d\\sin\\theta = 2(${d.toFixed(2)})\\sin ${theta.toFixed(1)}^\\circ = ${st.delta.toFixed(3)}\\text{ Å}`}</Tex></div>
          <div className="bragg-line">In wavelengths: <Tex>{`\\dfrac{2d\\sin\\theta}{\\lambda} = ${st.m.toFixed(2)}`}</Tex></div>
          <div className="bragg-verdict">
            {st.on
              ? <span className="chip ok">Constructive: path difference = {st.n}λ, a diffracted beam (n = {st.n})</span>
              : <span className="chip">Not a whole number of λ: the waves cancel, no beam</span>}
          </div>
        </div>
        <WaveSum delta={st.delta} lam={lam} />
        <IntensityScan d={d} lam={lam} theta={theta} onPick={setTheta} />
        <p className="cell-tip muted">The wave reflected by the lower plane travels an extra <b>d sin θ</b> down and <b>d sin θ</b> back up. Only when that extra <b>2d sin θ</b> is a whole number of wavelengths do the exiting waves stay in phase (slides 19–22). Measuring θ with a known λ gives d, and from d the cell size and atomic radii (slides 23–25).</p>
      </div>
    </div>
  )
}

/* ---------------- Workbench ---------------- */
const UNIT_NAME = (f: BraggProblem['find'], u: string) => (f === 'theta' ? '°' : u)
interface Ans { form: string; sin: string; val: string }

function Work({ p, mode, onResult, compact }: { p: BraggProblem; mode: Mode; onResult?: WidgetProps['onResult']; compact?: boolean }) {
  const S = useMemo(() => solveBragg(p), [p])
  const [ans, setAns] = useState<Ans>({ form: '', sin: '', val: '' })
  const learn = mode === 'learn'
  const opts = useMemo(() => orderFor(REARRANGE[p.find], p.id), [p])
  const want = p.find === 'd' ? S.d : p.find === 'lambda' ? S.lambda : S.theta
  const u = UNIT_NAME(p.find, p.unit)
  const sym = p.find === 'theta' ? 'θ' : p.find === 'lambda' ? 'λ' : 'd'

  const evalStep = (i: number): StepResult => {
    const notes: Note[] = []
    if (i === 0) {
      if (!ans.form) return { ok: false, notes: [{ level: 'err', msg: 'Pick an expression.' }] }
      const o = REARRANGE[p.find].find((x) => x.id === ans.form)!
      if (o.id === 'ok') return { ok: true, notes: [{ level: 'ok', msg: `From $n\\lambda = 2d\\sin\\theta$: $${o.tex}$.` }] }
      notes.push({ level: 'err', msg: o.why! })
      if (learn) notes.push({ level: 'hint', msg: `Isolate ${sym} in $n\\lambda = 2d\\sin\\theta$ one operation at a time.` })
      return { ok: false, notes }
    }
    if (i === 1) {
      const v = num(ans.sin)
      if (blank(ans.sin)) return { ok: false, notes: [{ level: 'err', msg: 'Enter the value of sin θ.' }] }
      if (near(v, S.sin, 0.005)) return {
        ok: true, notes: [{ level: 'ok', msg: p.find === 'theta' ? `$\\sin\\theta = \\dfrac{${p.n}(${p.lambda})}{2(${p.d})} = ${S.sin.toFixed(4)}$` : `$\\sin ${p.theta}^\\circ = ${S.sin.toFixed(4)}$ (degree mode).` }],
      }
      if (p.find !== 'theta') {
        if (near(v, Math.sin(p.theta!), 0.005)) notes.push({ level: 'err', msg: `That is sin(${p.theta} **radians**). Put the calculator in DEG mode.` })
        else if (near(v, Math.cos(rad(p.theta!)), 0.005)) notes.push({ level: 'err', msg: 'That is cos θ. Bragg uses sin θ.' })
        else notes.push({ level: 'err', msg: `Not ${ans.sin}. Evaluate sin ${p.theta}° (degrees).` })
      } else {
        const s = S.sin
        if (near(v, 1 / s, 0.005)) notes.push({ level: 'err', msg: 'Upside down: $\\sin\\theta = n\\lambda / 2d$. A sine can never exceed 1.' })
        else if (p.n > 1 && near(v, s / p.n, 0.005)) notes.push({ level: 'err', msg: `You left out n = ${p.n}: $\\sin\\theta = n\\lambda/2d$.` })
        else if (near(v, s * 2, 0.005)) notes.push({ level: 'err', msg: 'You dropped the 2 in the denominator: $2d$.' })
        else notes.push({ level: 'err', msg: `Not ${ans.sin}. Compute $n\\lambda / 2d$ with n = ${p.n}, λ = ${p.lambda} ${p.unit}, d = ${p.d} ${p.unit}.` })
      }
      return { ok: false, notes }
    }
    const v = num(ans.val)
    if (blank(ans.val)) return { ok: false, notes: [{ level: 'err', msg: `Enter ${sym} in ${u}.` }] }
    if (near(v, want, 0.01)) {
      const line = p.find === 'd'
        ? `$d = \\dfrac{${p.n}(${p.lambda})}{2(${S.sin.toFixed(4)})} = ${fmt(want)}$ ${p.unit}`
        : p.find === 'lambda'
          ? `$\\lambda = \\dfrac{2(${p.d})(${S.sin.toFixed(4)})}{${p.n}} = ${fmt(want)}$ ${p.unit}`
          : `$\\theta = \\sin^{-1}(${S.sin.toFixed(4)}) = ${want.toFixed(1)}^\\circ$`
      return { ok: true, notes: [{ level: 'ok', msg: line + (p.slidePrinted ? `. ${p.slidePrinted.why}` : '.') }] }
    }
    if (p.slidePrinted && near(v, p.slidePrinted.value, 0.01)) notes.push({ level: 'err', msg: p.slidePrinted.why })
    else if (p.find === 'theta') {
      if (near(v, rad(want), 0.01)) notes.push({ level: 'err', msg: `${ans.val} is in **radians**. Use DEG mode, or multiply by 180/π.` })
      else if (p.n > 1 && near(v, deg(Math.asin(S.sin / p.n)), 0.01)) notes.push({ level: 'err', msg: `That is the n = 1 angle. This is order n = ${p.n}.` })
      else notes.push({ level: 'err', msg: `Not ${ans.val}°. θ = sin⁻¹(${S.sin.toFixed(4)}).` })
    } else {
      const sr = Math.sin(p.theta!)
      const radV = p.find === 'd' ? (p.n * p.lambda!) / (2 * sr) : (2 * p.d! * sr) / p.n
      if (near(v, radV, 0.01)) notes.push({ level: 'err', msg: `Your calculator is in **radians**: that answer uses sin(${p.theta} rad).` })
      else if (near(v, want * 2, 0.01) || near(v, want / 2, 0.01)) notes.push({ level: 'err', msg: 'Off by a factor of 2: keep the 2 in $2d\\sin\\theta$.' })
      else if (p.n > 1 && (near(v, want / p.n, 0.01) || near(v, want * p.n, 0.01))) notes.push({ level: 'err', msg: `Off by a factor of n = ${p.n}: include the order.` })
      else if (near(v, want * 100, 0.01) || near(v, want / 100, 0.01)) notes.push({ level: 'err', msg: `Wrong unit: give it in ${p.unit} (1 Å = 100 pm).` })
      else notes.push({ level: 'err', msg: `Not ${ans.val} ${p.unit}. Substitute into your step-1 expression.` })
    }
    if (learn) notes.push({ level: 'hint', msg: `Use sin θ = ${S.sin.toFixed(4)} from step 2.` })
    return { ok: false, notes }
  }
  const reveal = (i: number): string => {
    if (i === 0) { setAns((a) => ({ ...a, form: 'ok' })); return `Answer: $${REARRANGE[p.find][0].tex}$` }
    if (i === 1) { setAns((a) => ({ ...a, sin: S.sin.toFixed(4) })); return `Answer: sin θ = ${S.sin.toFixed(4)}` }
    const shown = p.find === 'theta' ? want.toFixed(1) : fmt(want)
    setAns((a) => ({ ...a, val: shown }))
    return `Answer: ${sym} = ${shown} ${u}.${p.slidePrinted ? ' ' + p.slidePrinted.why : ''}`
  }
  const st = useSteps(mode, 3, evalStep, reveal)
  const result = `${sym} = ${p.find === 'theta' ? want.toFixed(1) : fmt(want)} ${u}`
  useReportOnce(st.finished, onResult, () => {
    const correct = st.wrong === 0, score = Math.max(0, 1 - st.wrong / 3)
    recordAttempt({ id: 'bragg', lecture: 'L12', topic: 'X-ray diffraction', correct, score })
    return { correct, score, summary: correct ? `${p.title}: ${result}` : `${p.title}: ${st.firstErr.current || 'some steps wrong'} (${result})` }
  })
  const toA = (x: number) => (p.unit === 'pm' ? x / 100 : x)
  const fz = st.frozen

  return (
    <div className="cell-grid">
      <div>
        <div className="cell-card cell-stem">
          <Md>{p.stem}</Md>
          <div className="bragg-given">
            <span>n = {p.n}</span>
            {p.lambda != null && <span>λ = {p.lambda} {p.unit}</span>}
            {p.theta != null && <span>θ = {p.theta}°</span>}
            {p.d != null && <span>d = {p.d} {p.unit}</span>}
            <span className="find">{sym} = ?</span>
          </div>
          {(p.slides?.length || p.note) && <div className="cell-stem-foot">{p.slides?.map((s) => <SlideRef key={s} l="L12" s={s} />)}{p.note && <span className="muted">{p.note}</span>}</div>}
        </div>
        <Step n={1} title={`Rearrange nλ = 2d sin θ for ${sym}`} status={st.status(0)} notes={st.notes(0)}>
          <Choice options={opts.map((o) => ({ id: o.id, label: <Tex>{o.tex}</Tex> }))} value={ans.form} onChange={(v) => setAns((a) => ({ ...a, form: v }))} disabled={fz(0)} state={st.state(0)} />
          <StepButtons st={st} i={0} mode={mode} />
        </Step>
        <Step n={2} title={p.find === 'theta' ? 'Work out sin θ = nλ / 2d' : `Evaluate sin ${p.theta}°`} status={st.status(1)} notes={st.notes(1)}>
          <div className="cell-fields"><label><span>sin θ =</span><NumInput value={ans.sin} onChange={(v) => setAns((a) => ({ ...a, sin: v }))} placeholder="e.g. 0.5" width={110} state={st.state(1)} disabled={fz(1)} /></label></div>
          {learn && p.find !== 'theta' && <div className="muted cell-small">Calculator in DEG mode.</div>}
          <StepButtons st={st} i={1} mode={mode} />
        </Step>
        <Step n={3} title={`Solve for ${sym}`} status={st.status(2)} notes={st.notes(2)}>
          <div className="cell-fields"><label><span>{sym} =</span><NumInput value={ans.val} onChange={(v) => setAns((a) => ({ ...a, val: v }))} unit={u} placeholder={p.find === 'theta' ? 'e.g. 15.8' : 'e.g. 2.5'} width={110} state={st.state(2)} disabled={fz(2)} /></label></div>
          <StepButtons st={st} i={2} mode={mode} />
        </Step>
        {mode === 'test' && !st.submitted && <button className="btn primary" onClick={st.checkAll}>Check all</button>}
        {st.finished && (
          <Verdict correct={st.wrong === 0 ? true : 'partial'} title={st.wrong === 0 ? 'All steps correct' : `Finished: ${st.wrong} step${st.wrong > 1 ? 's' : ''} needed another go`}>
            <span>{result}{p.id === 's28-kcl' ? ' = edge length a of the KCl cell.' : ''}</span>
          </Verdict>
        )}
      </div>
      <div>
        {st.finished ? (
          <>
            <BraggDiagram theta={S.theta} d={toA(S.d)} lam={toA(S.lambda)} uid={`bw-${p.id}`} />
            <IntensityScan d={toA(S.d)} lam={toA(S.lambda)} theta={S.theta} />
            <p className="cell-tip muted">Your answer in the picture: the orange extra path 2d sin θ equals {p.n}λ, so the exiting waves are in phase.</p>
          </>
        ) : (
          <div className={'bragg-lock' + (compact ? ' compact' : '')}>
            <Tex block>{'n\\lambda = 2d\\sin\\theta'}</Tex>
            <span className="muted">n = order (1, 2, …) · λ = X-ray wavelength · d = spacing between planes · θ = angle between the beam and the planes <SlideRef l="L12" s={22} /></span>
            <span className="muted cell-small">The diagram appears when you finish.</span>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- shell ---------------- */
export default function Bragg({ mode: fm, onResult, compact }: WidgetProps) {
  const [mode, setMode] = useMode(fm, 'chem.mode')
  const [view, setView] = useState<'explore' | 'work'>(fm ? 'work' : 'explore')
  const [pid, setPid] = useState<string>(BRAGG_PROBLEMS[0].id)
  const [rand, setRand] = useState<BraggProblem | null>(null)
  const [epoch, setEpoch] = useState(0)
  const prob = (pid === 'random' && rand) || BRAGG_PROBLEMS.find((x) => x.id === pid) || BRAGG_PROBLEMS[0]
  return (
    <Workbench
      title="X-ray diffraction" subtitle={view === 'explore' ? 'Bragg’s law: when do reflected waves add up?' : 'Solve nλ = 2d sin θ step by step'}
      mode={view === 'work' ? mode : undefined} onMode={setMode} compact={compact}
      onReset={view === 'work' ? () => setEpoch((e) => e + 1) : undefined}
      tools={<div className="seg"><button className={view === 'explore' ? 'on' : ''} onClick={() => setView('explore')}>Explore</button><button className={view === 'work' ? 'on' : ''} onClick={() => setView('work')}>Workbench</button></div>}
    >
      {view === 'explore' ? <Explore /> : (
        <>
          <div className="row cell-pick">
            <select value={pid} onChange={(e) => { setPid(e.target.value); setEpoch((x) => x + 1) }} aria-label="Problem">
              <optgroup label="From the slides">{BRAGG_PROBLEMS.filter((x) => x.group === 'slide').map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}</optgroup>
              <optgroup label="Extra practice">{BRAGG_PROBLEMS.filter((x) => x.group === 'extra').map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}</optgroup>
              {rand && <optgroup label="Random"><option value="random">{rand.title}</option></optgroup>}
            </select>
            <button className="btn sm" onClick={() => { setRand(randomBragg()); setPid('random'); setEpoch((e) => e + 1) }}>New random problem</button>
          </div>
          <Fragment key={`${prob.id}-${epoch}-${mode}`}>
            <Work p={prob} mode={mode} onResult={onResult} compact={compact} />
          </Fragment>
        </>
      )}
    </Workbench>
  )
}
