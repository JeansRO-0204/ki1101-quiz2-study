// L12 'unit-cell': 3D cubic unit cells (SC, BCC, FCC, NaCl, CsCl, ZnS, CaF2).
// Explore: rotate/zoom, lattice / space-filling / inside-only views, colour by site, counting table.
// Workbench: count sites → atoms per cell → a–r relation → a or r → a in cm → density (slides 5, 14–16, 24–30).
import { Fragment, lazy, Suspense, useMemo, useState } from 'react'
import type { WidgetProps, Mode } from '../../types'
import { Workbench, useMode, Step, Verdict, NumInput, Tex, Md, SlideRef, recordAttempt, type Note } from '../../lib/kit'
import {
  STRUCTS, STRUCT_ORDER, SITES, SITE_FRAC, SITE_FRAC_TXT, SITE_FRAC_TEX, SITE_LABEL, SITE_SHARED, SITE_COLOR, RELS, relOf,
  PROBLEMS, randomProblem, answersOf, siteCounts, zOf, zFromCounts, sinDeg, NA,
  type StructId, type StructDef, type Site, type CellProblem, type CellStep, type RelId,
} from './cellData'
import type { CellDisplay, CellViewProps } from './cellView'
import { useSteps, StepButtons, useReportOnce, Choice, num, near, blank, fmt, fmtTex, type StepResult } from './cellKit'
import './cells.css'

const CellView = lazy(() => import('./cellView'))
function Viewer(p: CellViewProps) {
  return (
    <Suspense fallback={<div className="cell-3d" style={{ height: p.height ?? 300 }}><span className="cell-3d-hint">loading 3D…</span></div>}>
      <CellView {...p} />
    </Suspense>
  )
}

/* ---------------- shared bits ---------------- */
function StructPicker({ value, onChange }: { value: StructId; onChange: (id: StructId) => void }) {
  return (
    <div className="cell-chips" role="tablist" aria-label="Structure">
      {STRUCT_ORDER.map((id) => (
        <button key={id} role="tab" aria-selected={value === id} className={'cell-chip' + (value === id ? ' on' : '')} onClick={() => onChange(id)}>{STRUCTS[id].short}</button>
      ))}
    </div>
  )
}

function DisplayControls({ display, setDisplay, bySite, setBySite, touch, setTouch, struct, allowSite = true }: {
  display: CellDisplay; setDisplay: (d: CellDisplay) => void; bySite: boolean; setBySite: (b: boolean) => void
  touch?: boolean; setTouch?: (b: boolean) => void; struct: StructDef; allowSite?: boolean
}) {
  return (
    <div className="cell-ctl">
      <div className="seg" role="radiogroup" aria-label="Display">
        {([['lattice', 'Lattice'], ['fill', 'Space-filling'], ['cut', 'Inside only']] as [CellDisplay, string][]).map(([id, l]) => (
          <button key={id} className={display === id ? 'on' : ''} onClick={() => setDisplay(id)} title={id === 'cut' ? 'Show only the part of each atom inside the cell: corner ⅛, edge ¼, face ½, body 1' : undefined}>{l}</button>
        ))}
      </div>
      <div className="cell-toggles">
        {allowSite && <label><input type="checkbox" checked={bySite} onChange={(e) => setBySite(e.target.checked)} /> colour by site</label>}
        {struct.touch && setTouch && <label><input type="checkbox" checked={!!touch} onChange={(e) => setTouch(e.target.checked)} /> where atoms touch</label>}
      </div>
    </div>
  )
}

function Legend({ struct, labels, bySite }: { struct: StructDef; labels: string[]; bySite: boolean }) {
  return (
    <div className="cell-legend">
      {bySite
        ? SITES.map((s) => <span key={s}><i style={{ background: SITE_COLOR[s] }} />{SITE_LABEL[s].split(' ')[0].toLowerCase()} ({SITE_FRAC_TXT[s]})</span>)
        : struct.species.map((sp, i) => <span key={i}><i style={{ background: sp.color }} />{labels[i]}</span>)}
    </div>
  )
}

function CountTable({ struct, labels, hl, onHl, bySite }: { struct: StructDef; labels: string[]; hl: Site | null; onHl: (s: Site | null) => void; bySite: boolean }) {
  const counts = struct.species.map((_, i) => siteCounts(struct, i))
  const z = counts.map(zFromCounts)
  return (
    <div className="cell-tablewrap">
      <table className="cell-table">
        <thead>
          <tr><th>Site</th><th className="c">Shared by</th>{struct.species.map((_, i) => <th key={i} className="c">{labels[i]}</th>)}</tr>
        </thead>
        <tbody>
          {SITES.map((s) => (
            <tr key={s} className={hl === s ? 'on' : ''} onClick={() => onHl(hl === s ? null : s)} title="Tap to highlight these atoms">
              <td>{bySite && <i className="cell-dot" style={{ background: SITE_COLOR[s] }} />}{SITE_LABEL[s]}</td>
              <td className="c">{SITE_SHARED[s]} <span className="muted">→ {SITE_FRAC_TXT[s]}</span></td>
              {counts.map((c, i) => <td key={i} className="c">{c[s] ? <>{c[s]} × {SITE_FRAC_TXT[s]} = <b>{c[s] * SITE_FRAC[s]}</b></> : <span className="muted">—</span>}</td>)}
            </tr>
          ))}
          <tr className="tot"><td>Per unit cell</td><td />{z.map((v, i) => <td key={i} className="c"><b>{v}</b></td>)}</tr>
        </tbody>
      </table>
      <div className="cell-tablehint muted">Tap a row to highlight those atoms. Slide 14: corner ⅛, edge ¼, face ½, body 1.</div>
    </div>
  )
}

/* ---------------- Explore ---------------- */
function Explore({ compact }: { compact?: boolean }) {
  const [sid, setSid] = useState<StructId>('fcc')
  const [display, setDisplay] = useState<CellDisplay>('fill')
  const [bySite, setBySite] = useState(false)
  const [hl, setHl] = useState<Site | null>(null)
  const [touch, setTouch] = useState(false)
  const st = STRUCTS[sid]
  const labels = st.species.map((s) => s.label)
  const z = st.species.map((_, i) => zOf(st, i))
  const rel = st.relation ? relOf(st.relation) : null
  return (
    <>
      <StructPicker value={sid} onChange={(id) => { setSid(id); setHl(null) }} />
      <div className="cell-grid">
        <div>
          <Viewer struct={st} display={display} bySite={bySite} highlight={hl} showTouch={touch} height={compact ? 250 : 320} />
          <DisplayControls display={display} setDisplay={setDisplay} bySite={bySite} setBySite={setBySite} touch={touch} setTouch={setTouch} struct={st} />
          <Legend struct={st} labels={labels} bySite={bySite} />
        </div>
        <div>
          <div className="cell-card">
            <div className="cell-card-title">{st.name} {st.slides.map((s) => <SlideRef key={s} l="L12" s={s} />)}</div>
            <Md>{st.blurb}</Md>
            {rel && (
              <dl className="cell-dl">
                <dt>Atoms per cell</dt><dd><b>{z[0]}</b></dd>
                <dt>Atoms touch</dt><dd>{st.touchName}</dd>
                <dt>Edge vs radius</dt><dd><Tex>{rel.tex}</Tex></dd>
                <dt>Neighbours</dt><dd>{st.cn} <span className="muted">(coordination number; general knowledge, not on the slides)</span></dd>
              </dl>
            )}
            {st.kind === 'ionic' && (
              <dl className="cell-dl">
                <dt>Ions per cell</dt><dd>{z.map((v, i) => `${v} ${labels[i]}`).join(' + ')}</dd>
                <dt>Ratio</dt><dd>{z.join(' : ')} → <b>{st.fu}</b> formula unit{st.fu === 1 ? '' : 's'} of {st.formula!.replace('2', '₂')} per cell</dd>
              </dl>
            )}
          </div>
          <CountTable struct={st} labels={labels} hl={hl} onHl={setHl} bySite={bySite} />
          {display !== 'cut' && <p className="cell-tip muted">Try <b>Inside only</b>: each corner atom shrinks to an ⅛ wedge, each face atom to a half, which is exactly why they count ⅛ and ½.</p>}
        </div>
      </div>
    </>
  )
}

/* ---------------- Workbench ---------------- */
const STEP_TITLE = (k: CellStep, p: CellProblem, st: StructDef): string => {
  const what = st.kind === 'ionic' ? 'ions' : 'atoms'
  switch (k) {
    case 'count': return `Count the ${what} sitting on each kind of site`
    case 'z': return st.kind === 'ionic' ? 'Ions of each kind per unit cell (apply the sharing fractions)' : 'Atoms per unit cell, Z (apply the sharing fractions)'
    case 'fu': return 'Formula units per unit cell'
    case 'relation': return 'Where do the atoms touch? Pick the a–r relation'
    case 'solve': return p.find === 'a' ? `Calculate the edge length a (${p.unit})` : `Calculate the atomic radius r (${p.unit}${p.alsoPm ? ' and pm' : ''})`
    case 'bragg': return 'Edge length a from the diffraction data (nλ = 2d sin θ)'
    case 'cm': return 'Convert a to centimetres'
    case 'density': return 'Density ρ = (Z · M) / (N_A · a³)'
  }
}
const article = (s: Site) => (s === 'edge' ? 'an edge' : `a ${s}`)
const GEOM: Record<Site, string> = {
  corner: 'a cube has 8 corners', edge: 'a cube has 12 edges', face: 'a cube has 6 faces',
  body: '“body” means completely inside the cube, touching no face',
}

interface Ans {
  counts: Record<string, string>; z: string[]; fu: string; rel: RelId | ''; solve: string; solvePm: string
  bragg: string; cm: string; mass: string; vol: string; rho: string
}
const EMPTY: Ans = { counts: {}, z: [], fu: '', rel: '', solve: '', solvePm: '', bragg: '', cm: '', mass: '', vol: '', rho: '' }

function Work({ p, mode, onResult, compact }: { p: CellProblem; mode: Mode; onResult?: WidgetProps['onResult']; compact?: boolean }) {
  const A = useMemo(() => answersOf(p), [p])
  const st = A.struct
  const L = A.labels
  const [ans, setAns] = useState<Ans>(EMPTY)
  const [display, setDisplay] = useState<CellDisplay>('lattice')
  const [bySite, setBySite] = useState(false)
  const set = <K extends keyof Ans>(k: K) => (v: Ans[K]) => setAns((x) => ({ ...x, [k]: v }))
  const cnt = (s: number, site: Site) => { const raw = ans.counts[`${s}-${site}`] ?? ''; return blank(raw) ? 0 : num(raw) }
  const learn = mode === 'learn'
  const right = st.relation ? relOf(st.relation) : null
  const unitCm = p.unit === 'pm' ? '10^{-10}' : '10^{-8}'
  const totalIons = A.z.reduce((s, v) => s + v, 0)

  const evalStep = (i: number): StepResult => {
    const k = p.steps[i]
    const notes: Note[] = []
    const hint = (msg: string) => { if (learn) notes.push({ level: 'hint', msg }) }

    if (k === 'count') {
      const errs: string[] = []
      st.species.forEach((_, s) => SITES.forEach((site) => {
        const v = cnt(s, site), want = A.counts[s][site]
        if (v === want) return
        if (!Number.isFinite(v)) { errs.push(`**${L[s]}, ${site}:** enter a whole number (leave blank or 0 if none).`); return }
        if (want > 0 && site !== 'body' && near(v, want * SITE_FRAC[site], 0.001)) {
          errs.push(`**${L[s]}, ${site}:** you entered the *share* (${v}). Here count the whole ${L[s]} centres that sit on ${site}s; the ${SITE_FRAC_TXT[site]} sharing is the next step.`)
        } else if (want === 0) {
          errs.push(`**${L[s]}, ${site}:** no ${L[s]} sits ${site === 'body' ? 'completely inside the cell' : `on ${article(site)}`} in this structure.`)
        } else {
          errs.push(`**${L[s]}, ${site}:** not ${v}. Remember ${GEOM[site]}; count the ${L[s]} centres there.`)
        }
      }))
      if (!errs.length) {
        const parts = st.species.map((_, s) => `${L[s]}: ` + SITES.filter((x) => A.counts[s][x]).map((x) => `${A.counts[s][x]} ${x}`).join(', '))
        return { ok: true, notes: [{ level: 'ok', msg: parts.join(' · ') }] }
      }
      errs.slice(0, 3).forEach((m) => notes.push({ level: 'err', msg: m }))
      if (errs.length > 3) notes.push({ level: 'warn', msg: `…and ${errs.length - 3} more cell${errs.length - 3 > 1 ? 's' : ''} to fix.` })
      hint('Turn on **colour by site** in the 3D view (orange corner, purple edge, blue face, green body) and tap the rows of the Explore table to compare.')
      return { ok: false, notes }
    }

    if (k === 'z') {
      let ok = true
      st.species.forEach((_, s) => {
        const raw = ans.z[s] ?? ''
        const v = num(raw), want = A.z[s], c = A.counts[s]
        if (blank(raw)) { ok = false; notes.push({ level: 'err', msg: `Enter the number of ${L[s]} per cell.` }); return }
        if (near(v, want, 0.001)) return
        ok = false
        const whole = SITES.reduce((x, y) => x + c[y], 0)
        const miss = SITES.find((y) => c[y] && near(v, want - c[y] * SITE_FRAC[y], 0.001))
        const asWhole = SITES.find((y) => c[y] && y !== 'body' && near(v, want - c[y] * SITE_FRAC[y] + c[y], 0.001))
        if (v === whole && whole !== want) notes.push({ level: 'err', msg: `**${L[s]}:** ${whole} counts every atom as whole. A corner atom is shared by 8 cells (counts ⅛), an edge atom by 4 (¼), a face atom by 2 (½); only body atoms count 1 (slide 14).` })
        else if (miss) notes.push({ level: 'err', msg: `**${L[s]}:** you left out the ${miss} ${L[s]} (${c[miss]} × ${SITE_FRAC_TXT[miss]}).` })
        else if (asWhole) notes.push({ level: 'err', msg: `**${L[s]}:** you counted the ${asWhole} ${L[s]} as whole atoms. ${asWhole[0].toUpperCase() + asWhole.slice(1)} atoms are shared by ${SITE_SHARED[asWhole]} cells, so each counts ${SITE_FRAC_TXT[asWhole]}.` })
        else notes.push({ level: 'err', msg: `**${L[s]}:** not ${raw}. Multiply each count by its share and add.` })
        hint(`$Z = n_\\text{corner}\\cdot\\tfrac18 + n_\\text{edge}\\cdot\\tfrac14 + n_\\text{face}\\cdot\\tfrac12 + n_\\text{body}\\cdot 1$`)
      })
      if (ok) {
        const lines = st.species.map((_, s) => {
          const c = A.counts[s]
          return `${L[s]}: $${SITES.filter((y) => c[y]).map((y) => `${c[y]}\\cdot${SITE_FRAC_TEX[y]}`).join(' + ')} = ${A.z[s]}$`
        })
        return { ok: true, notes: [{ level: 'ok', msg: lines.join(' · ') }] }
      }
      return { ok: false, notes }
    }

    if (k === 'fu') {
      const v = num(ans.fu), want = st.fu!
      if (blank(ans.fu)) return { ok: false, notes: [{ level: 'err', msg: 'Enter the number of formula units per cell.' }] }
      if (v === want) return { ok: true, notes: [{ level: 'ok', msg: `${A.z.map((z, s) => `${z} ${L[s]}`).join(' + ')} → ratio ${A.z.join(':')} → **${want}** formula unit${want > 1 ? 's' : ''} per cell.` }] }
      if (v === totalIons) notes.push({ level: 'err', msg: `${totalIons} is the total number of ions. One formula unit contains ${st.id === 'caf2' ? 'one Ca²⁺ and two F⁻' : `one ${L[0]} and one ${L[1]}`}, so count formula units, not ions.` })
      else if (st.id === 'caf2' && v === 8) notes.push({ level: 'err', msg: 'There are 8 F⁻, but each CaF₂ unit contains **two** F⁻ (and one Ca²⁺).' })
      else notes.push({ level: 'err', msg: `Not ${ans.fu}. Formula units = number of cations ÷ cations per formula unit.` })
      hint(`Use your step-${p.steps.indexOf('z') + 1} counts and the formula ${st.formula!.replace('2', '₂')}.`)
      return { ok: false, notes }
    }

    if (k === 'relation') {
      if (!ans.rel) return { ok: false, notes: [{ level: 'err', msg: 'Pick a relation.' }] }
      if (ans.rel === st.relation) return { ok: true, notes: [{ level: 'ok', msg: `In ${st.short} atoms touch **${st.touchName}**${st.id === 'sc' ? ': one radius from each corner atom, $a = 2r$' : st.id === 'bcc' ? ': $a\\sqrt3 = r + 2r + r = 4r$' : ': $a\\sqrt2 = 4r \\Rightarrow a = 2\\sqrt2\\,r$'} (slide 5).` }] }
      const chosen = relOf(ans.rel)
      if (chosen.lattice) {
        const o = STRUCTS[chosen.lattice]
        notes.push({ level: 'err', msg: `$${chosen.tex}$ is the **${o.short}** relation (atoms touch ${o.touchName}). This cell is ${st.short}.` })
      } else if (ans.rel === 'a4r') {
        notes.push({ level: 'err', msg: st.id === 'sc' ? 'Along an edge there are only two radii (one from each corner atom), not four.' : 'Four radii do not fit along a cube edge here: the line with 4r is a diagonal, not the edge.' })
      } else {
        notes.push({ level: 'err', msg: 'Write the line where atoms touch in terms of a (face diagonal $= a\\sqrt2$, body diagonal $= a\\sqrt3$), set it equal to the radii along it, then solve for a.' })
      }
      hint(`Turn on **where atoms touch** in the 3D view: the red line is ${st.touchName}.`)
      return { ok: false, notes }
    }

    if (k === 'solve') {
      const want = p.find === 'a' ? A.a! : A.r!
      const v = num(ans.solve)
      let ok = true
      if (blank(ans.solve)) return { ok: false, notes: [{ level: 'err', msg: `Enter ${p.find} in ${p.unit}.` }] }
      if (!near(v, want, 0.01)) {
        ok = false
        const given = p.find === 'a' ? p.r! : p.a!
        const alt = RELS.find((r) => r.id !== st.relation && near(v, p.find === 'a' ? given * r.aOverR : given / r.aOverR, 0.01))
        if (p.slidePrinted && near(v, p.slidePrinted.value, 0.01)) notes.push({ level: 'err', msg: p.slidePrinted.why })
        else if (alt) notes.push({ level: 'err', msg: `That is what $${alt.tex}$ gives. For ${st.short} use $${right!.tex}$.` })
        else if (near(v, want * 100, 0.01) || near(v, want / 100, 0.01)) notes.push({ level: 'err', msg: `Right digits, wrong unit: give it in **${p.unit}** (1 Å = 100 pm).` })
        else if (p.find === 'a' && near(v, given, 0.01)) notes.push({ level: 'err', msg: 'That is r itself. Use the relation to get a.' })
        else notes.push({ level: 'err', msg: `Not ${ans.solve} ${p.unit}. Rearrange $${right!.tex}$ for ${p.find} and substitute ${p.find === 'a' ? `r = ${p.r} ${p.unit}` : `a = ${p.a} ${p.unit}`}.` })
        hint(p.find === 'a' ? `$a = ${right!.coef}\\,r$ with r = ${p.r} ${p.unit}` : `$r = \\dfrac{a}{${right!.coef}}$ with a = ${p.a} ${p.unit}`)
      }
      if (p.alsoPm) {
        const vp = num(ans.solvePm)
        if (blank(ans.solvePm)) { ok = false; notes.push({ level: 'err', msg: 'Also give r in pm.' }) }
        else if (!near(vp, want * 100, 0.01)) {
          ok = false
          notes.push({ level: 'err', msg: near(vp, want, 0.01) ? 'The pm box still has the Å value. 1 Å = 10⁻¹⁰ m and 1 pm = 10⁻¹² m, so 1 Å = 100 pm.' : 'pm value: convert with 1 Å = 100 pm (slide 25).' })
        }
      }
      if (ok) {
        const msg = p.find === 'a'
          ? `$a = ${right!.coef}\\times ${p.r} = ${fmtTex(want)}$ ${p.unit}.`
          : `$r = \\dfrac{a}{${right!.coef}} = \\dfrac{${p.a}}{${fmt(right!.aOverR, 4)}} = ${fmtTex(want)}$ ${p.unit}${p.alsoPm ? ` $= ${fmtTex(want * 100)}$ pm` : ''}.`
        const extra = p.slidePrinted ? ` (${p.slidePrinted.why})` : ''
        return { ok: true, notes: [{ level: 'ok', msg: msg + extra }] }
      }
      return { ok: false, notes }
    }

    if (k === 'bragg') {
      const b = p.bragg!, want = A.a!
      const v = num(ans.bragg)
      if (blank(ans.bragg)) return { ok: false, notes: [{ level: 'err', msg: 'Enter a in pm.' }] }
      if (near(v, want, 0.01)) return { ok: true, notes: [{ level: 'ok', msg: `$d = \\dfrac{n\\lambda}{2\\sin\\theta} = \\dfrac{${b.n}(${b.lambda})}{2\\sin ${b.theta}^\\circ} = ${fmtTex(want)}$ pm. The diffracting layers are the faces of the unit cell, so **a = d**.` }] }
      const rad = (b.n * b.lambda) / (2 * Math.sin(b.theta))
      if (near(v, rad, 0.01)) notes.push({ level: 'err', msg: `Your calculator is in **radians**: sin(${b.theta} rad) ≠ sin(${b.theta}°). Switch to DEG.` })
      else if (near(v, want * 2, 0.01)) notes.push({ level: 'err', msg: 'You dropped the factor 2: $n\\lambda = 2d\\sin\\theta$.' })
      else if (near(v, (b.n * b.lambda) / (2 * Math.cos((b.theta * Math.PI) / 180)), 0.01)) notes.push({ level: 'err', msg: 'Bragg uses **sin** θ, not cos θ.' })
      else if (near(v, 2 * b.n * b.lambda * sinDeg(b.theta), 0.01) || near(v, (2 * sinDeg(b.theta)) / (b.n * b.lambda), 0.01)) notes.push({ level: 'err', msg: 'Rearranged the wrong way: $d = n\\lambda / (2\\sin\\theta)$.' })
      else notes.push({ level: 'err', msg: `Not ${ans.bragg} pm. Solve $n\\lambda = 2d\\sin\\theta$ for d.` })
      hint(`$\\sin ${b.theta}^\\circ = ${sinDeg(b.theta).toFixed(4)}$`)
      return { ok: false, notes }
    }

    if (k === 'cm') {
      const want = A.aCm!, a = A.a!
      const v = num(ans.cm)
      if (blank(ans.cm)) return { ok: false, notes: [{ level: 'err', msg: 'Enter a in cm (e.g. 4.95e-8).' }] }
      if (near(v, want, 0.01)) return { ok: true, notes: [{ level: 'ok', msg: `$a = ${fmtTex(a)}\\text{ ${p.unit}} \\times ${unitCm}\\ \\tfrac{\\text{cm}}{\\text{${p.unit}}} = ${fmtTex(want)}$ cm.` }] }
      if (near(v, want / 100, 0.01)) notes.push({ level: 'err', msg: `That is in **metres**. Density is in g/cm³, so use cm: 1 ${p.unit} = $${unitCm}$ cm.` })
      else if (p.unit === 'pm' && near(v, a * 1e-8, 0.01)) notes.push({ level: 'err', msg: 'That factor is for Å. 1 pm = 10⁻¹² m = **10⁻¹⁰ cm**.' })
      else if (p.unit === 'Å' && near(v, a * 1e-10, 0.01)) notes.push({ level: 'err', msg: 'That is the pm factor. 1 Å = 10⁻¹⁰ m = **10⁻⁸ cm**.' })
      else notes.push({ level: 'err', msg: `Not ${ans.cm}. 1 ${p.unit} = $${unitCm}$ cm.` })
      hint(`1 m = 100 cm, and 1 ${p.unit} = ${p.unit === 'pm' ? '10⁻¹²' : '10⁻¹⁰'} m.`)
      return { ok: false, notes }
    }

    // density
    const M = p.M!, mass = A.mass!, vol = A.vol!, rho = A.rho!, zr = A.zRho, aCm = A.aCm!
    const vm = num(ans.mass), vv = num(ans.vol), vr = num(ans.rho)
    let ok = true
    const okM = near(vm, mass), okV = near(vv, vol), okR = near(vr, rho)
    if (blank(ans.mass) || blank(ans.vol) || blank(ans.rho)) { ok = false; notes.push({ level: 'err', msg: 'Fill in all three: mass of one cell, its volume, and ρ.' }) }
    if (!blank(ans.mass) && !okM) {
      ok = false
      if (near(vm, M / NA)) notes.push({ level: 'err', msg: `Mass: that is one ${st.kind === 'ionic' ? 'formula unit' : 'atom'}. The cell holds **Z = ${zr}**, so multiply by Z.` })
      else if (near(vm, zr * M)) notes.push({ level: 'err', msg: 'Mass: divide by Avogadro’s number, $N_A = 6.022\\times10^{23}$ mol⁻¹, to go from g/mol to g per cell.' })
      else if (st.kind === 'ionic' && near(vm, (totalIons * M) / NA)) notes.push({ level: 'err', msg: `Mass: M = ${M} g/mol is per **formula unit**, so use ${zr} formula units, not ${totalIons} ions.` })
      else notes.push({ level: 'err', msg: `Mass of one cell $= \\dfrac{Z\\cdot M}{N_A}$ with Z = ${zr}, M = ${M} g/mol.` })
    }
    if (!blank(ans.vol) && !okV) {
      ok = false
      if (near(vv, aCm)) notes.push({ level: 'err', msg: 'Volume: you forgot to cube a. $V = a^3$.' })
      else if (near(vv, aCm ** 2)) notes.push({ level: 'err', msg: 'Volume: that is a², not a³.' })
      else if (near(vv, vol * 1e-6)) notes.push({ level: 'err', msg: 'Volume: that is in m³. Use a in cm to get cm³.' })
      else if (near(vv, A.a! ** 3)) notes.push({ level: 'err', msg: `Volume: convert a to cm before cubing (you cubed the ${p.unit} value).` })
      else notes.push({ level: 'err', msg: `Volume $= a^3$ with a = ${fmt(aCm)} cm.` })
    }
    if (!blank(ans.rho) && !okR) {
      ok = false
      if (!okM || !okV) {
        if (near(vr, vm / vv)) notes.push({ level: 'warn', msg: 'ρ = m/V is right for *your* mass and volume; fix those first.' })
        else notes.push({ level: 'err', msg: 'ρ = (mass of one cell) ÷ (volume of one cell).' })
      } else if (near(vr, vol / mass)) notes.push({ level: 'err', msg: 'Upside down: ρ = m / V.' })
      else if (near(vr, rho * 1e6) || near(vr, rho * 1e-6)) notes.push({ level: 'err', msg: 'Off by 10⁶: mixing m³ and cm³.' })
      else notes.push({ level: 'err', msg: `ρ = m/V = ${fmt(vm)} g ÷ ${fmt(vv)} cm³.` })
    }
    if (ok) return {
      ok: true, notes: [{
        level: 'ok', msg: `$\\rho = \\dfrac{${zr}\\times ${M}}{(6.022\\times10^{23})(${fmtTex(aCm)})^3} = \\dfrac{${fmtTex(mass)}\\text{ g}}{${fmtTex(vol)}\\text{ cm}^3} = ${fmtTex(rho)}$ g/cm³`,
      }],
    }
    if (learn) notes.push({ level: 'hint', msg: `$\\rho = \\dfrac{Z\\cdot M}{N_A\\cdot a^3}$, Z = ${zr}, a in cm.` })
    return { ok: false, notes }
  }

  const reveal = (i: number): string => {
    const k = p.steps[i]
    const fill = (patch: Partial<Ans>) => setAns((x) => ({ ...x, ...patch }))
    if (k === 'count') {
      const c: Record<string, string> = {}
      st.species.forEach((_, s) => SITES.forEach((site) => { c[`${s}-${site}`] = String(A.counts[s][site]) }))
      fill({ counts: c })
      return 'Answer: ' + st.species.map((_, s) => `${L[s]}: ` + SITES.map((x) => `${A.counts[s][x]} ${x}`).join(', ')).join(' · ')
    }
    if (k === 'z') { fill({ z: A.z.map(String) }); return `Answer: ${A.z.map((z, s) => `${z} ${L[s]}`).join(', ')} per cell (corner ⅛, edge ¼, face ½, body 1).` }
    if (k === 'fu') { fill({ fu: String(st.fu) }); return `Answer: ${st.fu} formula unit${st.fu === 1 ? '' : 's'} per cell.` }
    if (k === 'relation') { fill({ rel: st.relation! }); return `Answer: $${right!.tex}$, atoms touch ${st.touchName}.` }
    if (k === 'solve') {
      const want = p.find === 'a' ? A.a! : A.r!
      fill({ solve: fmt(want), solvePm: p.alsoPm ? fmt(want * 100) : '' })
      return `Answer: ${p.find} = ${fmt(want)} ${p.unit}${p.alsoPm ? ` = ${fmt(want * 100)} pm` : ''}.${p.slidePrinted ? ' ' + p.slidePrinted.why : ''}`
    }
    if (k === 'bragg') { fill({ bragg: fmt(A.a!, 4) }); return `Answer: d = nλ/(2 sin θ) = ${fmt(A.a!)} pm = a.` }
    if (k === 'cm') { fill({ cm: fmt(A.aCm!, 4).replace(' × 10^', 'e') }); return `Answer: a = ${fmt(A.aCm!)} cm.` }
    fill({ mass: fmt(A.mass!, 4).replace(' × 10^', 'e'), vol: fmt(A.vol!, 4).replace(' × 10^', 'e'), rho: fmt(A.rho!, 3) })
    return `Answer: m = ${fmt(A.mass!)} g, V = ${fmt(A.vol!)} cm³, ρ = ${fmt(A.rho!)} g/cm³.`
  }

  const n = p.steps.length
  const st8 = useSteps(mode, n, evalStep, reveal)
  const finalLine = (() => {
    const bits: string[] = []
    if (p.steps.includes('z')) bits.push(A.z.map((z, s) => `${z} ${L[s]}`).join(' + ') + ' per cell')
    if (p.steps.includes('solve')) bits.push(p.find === 'a' ? `a = ${fmt(A.a!)} ${p.unit}` : `r = ${fmt(A.r!)} ${p.unit}${p.alsoPm ? ` (${fmt(A.r! * 100)} pm)` : ''}`)
    if (p.steps.includes('bragg')) bits.push(`a = ${fmt(A.a!)} pm`)
    if (p.steps.includes('density')) bits.push(`ρ = ${fmt(A.rho!)} g/cm³`)
    return bits.join(' · ')
  })()
  useReportOnce(st8.finished, onResult, () => {
    const correct = st8.wrong === 0, score = Math.max(0, 1 - st8.wrong / n)
    recordAttempt({ id: 'unit-cell', lecture: 'L12', topic: 'Unit cells', correct, score })
    return { correct, score, summary: correct ? `${p.title}: ${finalLine}` : `${p.title}: ${st8.firstErr.current || 'some steps wrong'} (${finalLine})` }
  })

  const fz = st8.frozen
  const stepBody = (k: CellStep, i: number) => {
    const state = st8.state(i)
    switch (k) {
      case 'count': return (
        <div className="cell-tablewrap">
          <table className="cell-table cell-in">
            <thead><tr><th>Site</th>{st.species.map((_, s) => <th key={s} className="c">{L[s]}</th>)}</tr></thead>
            <tbody>{SITES.map((site) => (
              <tr key={site}>
                <td>{SITE_LABEL[site]}</td>
                {st.species.map((_, s) => (
                  <td key={s} className="c">
                    <NumInput value={ans.counts[`${s}-${site}`] ?? ''} onChange={(v) => setAns((x) => ({ ...x, counts: { ...x.counts, [`${s}-${site}`]: v } }))} placeholder="0" width={56} state={state} disabled={fz(i)} />
                  </td>
                ))}
              </tr>
            ))}</tbody>
          </table>
          <div className="cell-tablehint muted">Number of {st.kind === 'ionic' ? 'ions' : 'atoms'} whose centre is on that kind of site (whole atoms, not fractions).</div>
        </div>
      )
      case 'z': return (
        <div className="cell-fields">
          {st.species.map((_, s) => (
            <label key={s}><span>{L[s]} per cell</span>
              <NumInput value={ans.z[s] ?? ''} onChange={(v) => setAns((x) => { const z = [...x.z]; z[s] = v; return { ...x, z } })} placeholder="e.g. 2" width={80} state={state} disabled={fz(i)} />
            </label>
          ))}
        </div>
      )
      case 'fu': return (
        <div className="cell-fields"><label><span>{st.formula!.replace('2', '₂')} units per cell</span><NumInput value={ans.fu} onChange={set('fu')} placeholder="e.g. 4" width={80} state={state} disabled={fz(i)} /></label></div>
      )
      case 'relation': return (
        <Choice options={RELS.map((r) => ({ id: r.id, label: <Tex>{r.tex}</Tex> }))} value={ans.rel} onChange={set('rel')} disabled={fz(i)} state={state} />
      )
      case 'solve': return (
        <div className="cell-fields">
          <label><span>{p.find} =</span><NumInput value={ans.solve} onChange={set('solve')} unit={p.unit} placeholder="e.g. 128" width={110} state={state} disabled={fz(i)} /></label>
          {p.alsoPm && <label><span>r =</span><NumInput value={ans.solvePm} onChange={set('solvePm')} unit="pm" placeholder="e.g. 128" width={110} state={state} disabled={fz(i)} /></label>}
        </div>
      )
      case 'bragg': return (
        <div className="cell-fields"><label><span>a = d =</span><NumInput value={ans.bragg} onChange={set('bragg')} unit="pm" placeholder="e.g. 600" width={110} state={state} disabled={fz(i)} /></label></div>
      )
      case 'cm': return (
        <div className="cell-fields"><label><span>a =</span><NumInput value={ans.cm} onChange={set('cm')} unit="cm" placeholder="e.g. 4.95e-8" width={130} state={state} disabled={fz(i)} /></label></div>
      )
      case 'density': return (
        <div className="cell-fields">
          <label><span>mass of 1 cell</span><NumInput value={ans.mass} onChange={set('mass')} unit="g" placeholder="e.g. 4.2e-22" width={130} state={state} disabled={fz(i)} /></label>
          <label><span>V = a³</span><NumInput value={ans.vol} onChange={set('vol')} unit="cm³" placeholder="e.g. 4.7e-23" width={130} state={state} disabled={fz(i)} /></label>
          <label><span>ρ</span><NumInput value={ans.rho} onChange={set('rho')} unit="g/cm³" placeholder="e.g. 8.9" width={130} state={state} disabled={fz(i)} /></label>
          {learn && <div className="muted cell-small">N_A = 6.022 × 10²³ mol⁻¹ · type powers as 4.2e-22</div>}
        </div>
      )
    }
  }

  return (
    <div className="cell-grid">
      <div>
        <div className="cell-card cell-stem">
          <Md>{p.stem}</Md>
          {(p.slides?.length || p.note) && (
            <div className="cell-stem-foot">
              {p.slides?.map((s) => <SlideRef key={s} l="L12" s={s} />)}
              {p.note && <span className="muted">{p.note}</span>}
            </div>
          )}
        </div>
        <Viewer struct={st} display={display} bySite={learn && bySite} height={compact ? 220 : 280} />
        <DisplayControls display={display} setDisplay={setDisplay} bySite={bySite} setBySite={setBySite} struct={st} allowSite={learn} />
        <Legend struct={st} labels={L} bySite={learn && bySite} />
      </div>
      <div>
        {p.steps.map((k, i) => (
          <Step key={k} n={i + 1} title={STEP_TITLE(k, p, st)} status={st8.status(i)} notes={st8.notes(i)}>
            {stepBody(k, i)}
            <StepButtons st={st8} i={i} mode={mode} />
          </Step>
        ))}
        {mode === 'test' && !st8.submitted && <button className="btn primary" onClick={st8.checkAll}>Check all</button>}
        {st8.finished && (
          <Verdict correct={st8.wrong === 0 ? true : 'partial'} title={st8.wrong === 0 ? 'All steps correct' : `Finished: ${st8.wrong} step${st8.wrong > 1 ? 's' : ''} needed another go`}>
            <span>{finalLine}</span>
            {p.slidePrinted && <span className="cell-small"> {p.slidePrinted.why.replace(/\*\*/g, '')}</span>}
          </Verdict>
        )}
      </div>
    </div>
  )
}

/* ---------------- shell ---------------- */
const GROUPS: { id: CellProblem['group']; label: string }[] = [
  { id: 'slide', label: 'From the slides' },
  { id: 'count', label: 'Count the atoms (slides 14–16)' },
  { id: 'extra', label: 'Extra practice (molar masses and radii: general knowledge)' },
]

export default function UnitCell({ mode: fm, onResult, compact }: WidgetProps) {
  const [mode, setMode] = useMode(fm, 'chem.mode')
  const [view, setView] = useState<'explore' | 'work'>(fm ? 'work' : 'explore')
  const [pid, setPid] = useState<string>(PROBLEMS[0].id)
  const [rand, setRand] = useState<CellProblem | null>(null)
  const [epoch, setEpoch] = useState(0)
  const prob = (pid === 'random' && rand) || PROBLEMS.find((x) => x.id === pid) || PROBLEMS[0]
  const newRandom = () => { setRand(randomProblem()); setPid('random'); setEpoch((e) => e + 1) }
  return (
    <Workbench
      title="Cubic unit cells" subtitle={view === 'explore' ? 'Rotate the cell, count atoms per site' : 'Count → Z → a ↔ r → density, checked step by step'}
      mode={view === 'work' ? mode : undefined} onMode={setMode} compact={compact}
      onReset={view === 'work' ? () => setEpoch((e) => e + 1) : undefined}
      tools={<div className="seg"><button className={view === 'explore' ? 'on' : ''} onClick={() => setView('explore')}>Explore</button><button className={view === 'work' ? 'on' : ''} onClick={() => setView('work')}>Workbench</button></div>}
    >
      {view === 'explore' ? <Explore compact={compact} /> : (
        <>
          <div className="row cell-pick">
            <select value={pid} onChange={(e) => { setPid(e.target.value); setEpoch((x) => x + 1) }} aria-label="Problem">
              {GROUPS.map((g) => (
                <optgroup key={g.id} label={g.label}>
                  {PROBLEMS.filter((x) => x.group === g.id).map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
                </optgroup>
              ))}
              {rand && <optgroup label="Random"><option value="random">{rand.title}</option></optgroup>}
            </select>
            <button className="btn sm" onClick={newRandom}>New random metal</button>
          </div>
          <Fragment key={`${prob.id}-${epoch}-${mode}`}>
            <Work p={prob} mode={mode} onResult={onResult} compact={compact} />
          </Fragment>
        </>
      )}
    </Workbench>
  )
}
