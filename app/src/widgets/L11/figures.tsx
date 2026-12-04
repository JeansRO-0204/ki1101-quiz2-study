// Static diagrams for L11 Materials and the Rangkuman (ids referenced from content/L11.ts `figures`). Drawn like the lecture slides.
import type { ReactNode } from 'react'
import type { FigureDef } from '../../types'

const BLUE = '#007aff'
const RED = '#d70015'
const GREEN = '#248a3d'
const PURPLE = '#5e2a84'
const INK = '#1d1d1f'
const MUTED = '#6e6e73'
const LINE = '#d2d2d7'
const SOFT = '#f2f2f7'
const FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif'

/** Tiny rich text for SVG: `_{..}` → subscript, `^{..}` → superscript (also single-char `_x` / `^x`). */
function Rich({ s }: { s: string }) {
  const out: ReactNode[] = []
  const re = /([_^])(\{([^}]*)\}|(.))/g
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(<tspan key={k++}>{s.slice(last, m.index)}</tspan>)
    const body = m[3] ?? m[4]
    const sub = m[1] === '_'
    out.push(<tspan key={k++} dy={sub ? 4 : -6} fontSize="0.72em">{body}</tspan>)
    out.push(<tspan key={k++} dy={sub ? -4 : 6}>{' '}</tspan>)
    last = re.lastIndex
  }
  if (last < s.length) out.push(<tspan key={k++}>{s.slice(last)}</tspan>)
  return <>{out}</>
}

function Defs() {
  return (
    <defs>
      {[['ink', INK], ['muted', MUTED], ['blue', BLUE], ['red', RED], ['green', GREEN]].map(([id, c]) => (
        <marker key={id} id={`l11-ah-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={c} />
        </marker>
      ))}
    </defs>
  )
}

/* ---------------- Boiling points of the hydrides (slide 16) ---------------- */

interface Series { group: string; color: string; pts: [number, number, string][]; expected?: [number, string] }

function HydrideBP() {
  const W = 620
  const H = 460
  const L = 62
  const R = 470
  const T = 24
  const B = 410
  const X = (p: number) => L + 60 + ((p - 2) / 3) * (R - L - 100)
  const Y = (t: number) => T + ((150 - t) / 350) * (B - T)
  // Literature boiling points (°C); the slide graph shows the same lines without a value table.
  const series: Series[] = [
    { group: 'IVA', color: BLUE, pts: [[2, -161.5, 'CH₄'], [3, -111.8, 'SiH₄'], [4, -88.5, 'GeH₄']] },
    { group: 'VA', color: PURPLE, pts: [[2, -33.3, 'NH₃'], [3, -87.7, 'PH₃'], [4, -62.5, 'AsH₃'], [5, -17.1, 'SbH₃']], expected: [-125, '(NH₃?)'] },
    { group: 'VIA', color: GREEN, pts: [[2, 100, 'H₂O'], [3, -60.3, 'H₂S'], [4, -41.3, 'H₂Se'], [5, -2.2, 'H₂Te']], expected: [-80, '(H₂O?)'] },
    { group: 'VIIA', color: RED, pts: [[2, 19.5, 'HF'], [3, -85.1, 'HCl'], [4, -66.8, 'HBr'], [5, -35.4, 'HI']], expected: [-97, '(HF?)'] },
  ]
  const labelOffset: Record<string, [number, number, 'start' | 'end' | 'middle']> = {
    'CH₄': [0, 18, 'middle'], 'SiH₄': [0, 18, 'middle'], 'GeH₄': [0, 18, 'middle'],
    'NH₃': [10, -6, 'start'], 'PH₃': [8, 14, 'start'], 'AsH₃': [8, 14, 'start'], 'SbH₃': [10, 4, 'start'],
    'H₂O': [0, -10, 'middle'], 'H₂S': [6, -16, 'start'], 'H₂Se': [0, -10, 'middle'], 'H₂Te': [10, -4, 'start'],
    'HF': [10, -6, 'start'], 'HCl': [-8, 14, 'end'], 'HBr': [-8, -6, 'end'], 'HI': [10, 8, 'start'],
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={13} fill={INK} role="img">
      <rect x={L} y={T} width={R - L} height={B - T} fill="#eef7fb" stroke={INK} strokeWidth={1.2} />
      {[150, 100, 50, 0, -50, -100, -150, -200].map((t) => (
        <g key={t}>
          <line x1={L} y1={Y(t)} x2={R} y2={Y(t)} stroke={LINE} strokeWidth={0.8} />
          <text x={L - 8} y={Y(t) + 4} textAnchor="end" fontSize={12}>{t > 0 ? `+${t}` : t}</text>
        </g>
      ))}
      {[2, 3, 4, 5].map((p) => (
        <text key={p} x={X(p)} y={B + 18} textAnchor="middle" fontSize={12}>{p}</text>
      ))}
      <text x={(L + R) / 2} y={B + 38} textAnchor="middle" fontSize={12.5}>Period number</text>
      <text transform={`translate(16, ${(T + B) / 2}) rotate(-90)`} textAnchor="middle" fontSize={12.5}>Boiling point (°C)</text>
      {series.map((s) => (
        <g key={s.group}>
          {s.expected && (
            <>
              <line x1={X(2)} y1={Y(s.expected[0])} x2={X(3)} y2={Y(s.pts[1][1])} stroke={s.color} strokeWidth={1.5} strokeDasharray="5 4" opacity={0.45} />
              <circle cx={X(2)} cy={Y(s.expected[0])} r={4.5} fill="#fff" stroke={s.color} strokeWidth={1.6} />
              <text x={X(2) - 9} y={Y(s.expected[0]) + 4} textAnchor="end" fontSize={11} fill={s.color}><Rich s={s.expected[1]} /></text>
            </>
          )}
          <polyline points={s.pts.map(([p, t]) => `${X(p)},${Y(t)}`).join(' ')} fill="none" stroke={s.color} strokeWidth={2.4} />
          {s.pts.map(([p, t, lab]) => {
            const [dx, dy, a] = labelOffset[lab] ?? [8, -6, 'start']
            return (
              <g key={lab}>
                <circle cx={X(p)} cy={Y(t)} r={4.5} fill={s.color} stroke="#fff" strokeWidth={1.4} />
                <text x={X(p) + dx} y={Y(t) + dy} textAnchor={a} fontSize={11.5} fontWeight={600} fill={s.color}><Rich s={lab} /></text>
              </g>
            )
          })}
        </g>
      ))}
      {/* legend */}
      {series.map((s, i) => (
        <g key={s.group} transform={`translate(${R + 16}, ${T + 14 + i * 22})`}>
          <line x1={0} y1={-4} x2={22} y2={-4} stroke={s.color} strokeWidth={2.4} />
          <text x={28} y={0} fontSize={12}>Group {s.group}</text>
        </g>
      ))}
      <g transform={`translate(${R + 16}, ${T + 112})`}>
        <circle cx={11} cy={-4} r={4.5} fill="#fff" stroke={MUTED} strokeWidth={1.6} />
        <text x={28} y={0} fontSize={12}>expected</text>
        <text x={28} y={15} fontSize={12}>without</text>
        <text x={28} y={30} fontSize={12}>H-bonds</text>
      </g>
      <text x={R + 16} y={T + 190} fontSize={11.5} fill={MUTED}>NH₃, H₂O, HF sit</text>
      <text x={R + 16} y={T + 206} fontSize={11.5} fill={MUTED}>far above their</text>
      <text x={R + 16} y={T + 222} fontSize={11.5} fill={MUTED}>group trend</text>
    </svg>
  )
}

/* ---------------- London dispersion: instantaneous → induced dipole (slide 18) ---------------- */

function LondonDipole() {
  const W = 600
  const H = 250
  const Atom = ({ cx, cy, shift, label }: { cx: number; cy: number; shift: number; label?: string }) => (
    <g>
      <ellipse cx={cx + shift * 0.5} cy={cy} rx={46 + Math.abs(shift) * 0.4} ry={40} fill="#c9cdf6" stroke="#8e94e0" strokeWidth={1.2} />
      {shift !== 0 && (
        <ellipse cx={cx - Math.sign(shift) * 22 + shift * 0.5} cy={cy} rx={27} ry={30} fill="#aeb3f0" opacity={0.75} />
      )}
      <circle cx={cx + shift} cy={cy} r={11} fill="#e3007a" />
      <text x={cx + shift} y={cy + 4} textAnchor="middle" fontSize={10} fill="#fff" fontWeight={700}>2+</text>
      {label && <text x={cx} y={cy + 60} textAnchor="middle" fontSize={12} fontWeight={600}>{label}</text>}
    </g>
  )
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={13} fill={INK} role="img">
      <Defs />
      {/* row 1: average picture */}
      <text x={10} y={22} fontSize={12.5} fill={MUTED}>① On average: spherical cloud, no dipole</text>
      <Atom cx={110} cy={80} shift={0} label="He atom 1" />
      <Atom cx={250} cy={80} shift={0} label="He atom 2" />
      {/* arrow */}
      <line x1={318} y1={80} x2={350} y2={80} stroke={MUTED} strokeWidth={1.6} markerEnd="url(#l11-ah-muted)" />
      {/* row 1 right: instantaneous + induced */}
      <text x={360} y={22} fontSize={12.5} fill={MUTED}>② For an instant: electrons shift</text>
      <Atom cx={410} cy={80} shift={14} />
      <Atom cx={535} cy={80} shift={14} />
      <text x={375} y={140} textAnchor="middle" fontSize={14} fill={RED} fontWeight={700}>δ−</text>
      <text x={447} y={140} textAnchor="middle" fontSize={14} fill={BLUE} fontWeight={700}>δ+</text>
      <text x={500} y={140} textAnchor="middle" fontSize={14} fill={RED} fontWeight={700}>δ−</text>
      <text x={572} y={140} textAnchor="middle" fontSize={14} fill={BLUE} fontWeight={700}>δ+</text>
      <line x1={471} y1={80} x2={489} y2={80} stroke={INK} strokeWidth={1.6} strokeDasharray="3 3" />
      <text x={410} y={170} textAnchor="middle" fontSize={11.5}>instantaneous dipole</text>
      <text x={535} y={170} textAnchor="middle" fontSize={11.5}>induced dipole</text>
      {/* summary */}
      <rect x={10} y={194} width={580} height={46} rx={10} fill={SOFT} />
      <text x={22} y={213} fontSize={12.5}>
        <tspan fontWeight={600}>Bigger, more polarizable cloud</tspan> (more e⁻, loosely held) ⇒ bigger dipoles
      </text>
      <text x={22} y={231} fontSize={12.5}>⇒ stronger London forces. Present between ALL molecules; falls off as 1/d⁶.</text>
    </svg>
  )
}

/* ---------------- Decision tree: which IMFs are present? ---------------- */

function Box({ x, y, w, h, title, sub, fill = '#fff', stroke = LINE, color = INK }: { x: number; y: number; w: number; h: number; title: string; sub?: string; fill?: string; stroke?: string; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={stroke} strokeWidth={1.4} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" fontSize={13} fontWeight={600} fill={color}><Rich s={title} /></text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" fontSize={11.5} fill={MUTED}><Rich s={sub} /></text>}
    </g>
  )
}

function ImfDecision() {
  const W = 600
  const H = 410
  const qx = 20
  const qw = 250
  const ax = 330
  const aw = 260
  const rows = [30, 120, 210, 300]
  const bh = 52
  const ans = { fill: '#eaf3ff', stroke: BLUE, color: '#0a4fa8' }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={13} fill={INK} role="img">
      <Defs />
      <Box x={qx} y={rows[0]} w={qw} h={bh} title="Ions involved?" sub="e.g. NaCl in water" fill={SOFT} />
      <Box x={ax} y={rows[0]} w={aw} h={bh} title="ion + polar → ion–dipole" sub="ion + nonpolar → ion–induced dipole" {...ans} />
      <Box x={qx} y={rows[1]} w={qw} h={bh} title="Polar molecule?" sub="VSEPR shape + EN; dipoles cancel?" fill={SOFT} />
      <Box x={ax} y={rows[1]} w={aw} h={bh} title="London only" sub="CH₄, CO₂, CBr₄, Br₂, Ne" {...ans} />
      <Box x={qx} y={rows[2]} w={qw} h={bh} title="H bonded directly to N, O or F?" sub="N–H, O–H or H–F present" fill={SOFT} />
      <Box x={ax} y={rows[2]} w={aw} h={bh} title="H-bond + dipole–dipole + London" sub="H₂O, CH₃OH, NH₃, HF" {...ans} />
      <Box x={qx} y={rows[3]} w={qw} h={bh} title="dipole–dipole + London" sub="HCl, H₂S, CH₃F, acetone" {...ans} />
      {/* yes arrows (right) */}
      {[0, 2].map((i) => (
        <g key={i}>
          <line x1={qx + qw} y1={rows[i] + bh / 2} x2={ax - 2} y2={rows[i] + bh / 2} stroke={GREEN} strokeWidth={1.8} markerEnd="url(#l11-ah-green)" />
          <text x={(qx + qw + ax) / 2} y={rows[i] + bh / 2 - 6} textAnchor="middle" fontSize={12} fill={GREEN} fontWeight={600}>yes</text>
        </g>
      ))}
      <line x1={qx + qw} y1={rows[1] + bh / 2} x2={ax - 2} y2={rows[1] + bh / 2} stroke={RED} strokeWidth={1.8} markerEnd="url(#l11-ah-red)" />
      <text x={(qx + qw + ax) / 2} y={rows[1] + bh / 2 - 6} textAnchor="middle" fontSize={12} fill={RED} fontWeight={600}>no</text>
      {/* down arrows */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <line x1={qx + qw / 2} y1={rows[i] + bh} x2={qx + qw / 2} y2={rows[i + 1] - 2} stroke={i === 1 ? GREEN : RED} strokeWidth={1.8} markerEnd={`url(#l11-ah-${i === 1 ? 'green' : 'red'})`} />
          <text x={qx + qw / 2 + 8} y={(rows[i] + bh + rows[i + 1]) / 2 + 4} fontSize={12} fill={i === 1 ? GREEN : RED} fontWeight={600}>{i === 1 ? 'yes' : 'no'}</text>
        </g>
      ))}
      <text x={ax} y={rows[3] + 20} fontSize={12} fill={MUTED}>London forces are present in</text>
      <text x={ax} y={rows[3] + 36} fontSize={12} fill={MUTED}>EVERY substance: always list them.</text>
      {/* strength ladder */}
      <text x={20} y={382} fontSize={12.5} fontWeight={600}>Strength (s35):</text>
      <text x={118} y={382} fontSize={12.5}>
        <tspan fill={RED} fontWeight={600}>ion–dipole</tspan> &gt; <tspan fill={GREEN} fontWeight={600}>H-bond</tspan> (5–10%) &gt; <tspan fill={PURPLE} fontWeight={600}>dipole–dipole</tspan> (1–5%) &gt; <tspan fill={BLUE} fontWeight={600}>London</tspan>
      </text>
      <text x={20} y={401} fontSize={11.5} fill={MUTED}>% = fraction of a covalent bond (s33). Big size can still let London win (Cl₂ &gt; HCl).</text>
    </svg>
  )
}

/* ---------------- Surface tension: bulk vs surface molecule (slide 41) ---------------- */

function SurfaceTension() {
  const W = 600
  const H = 270
  const top = 70
  const r = 13
  const cols = 9
  const dx = 36
  const x0 = 70
  const mol: [number, number][] = []
  for (let row = 0; row < 5; row++) for (let c = 0; c < cols; c++) mol.push([x0 + c * dx + (row % 2 ? dx / 2 : 0), top + row * 32])
  const surf: [number, number] = [x0 + 2 * dx, top]
  const bulk: [number, number] = [x0 + 6 * dx, top + 2 * 32]
  const arrows = (from: [number, number], dirs: [number, number][], col: string, id: string) =>
    dirs.map(([ux, uy], i) => {
      const len = Math.hypot(ux, uy)
      const ex = from[0] + (ux / len) * 30
      const ey = from[1] + (uy / len) * 30
      return <line key={i} x1={from[0] + (ux / len) * r} y1={from[1] + (uy / len) * r} x2={ex} y2={ey} stroke={col} strokeWidth={2} markerEnd={`url(#l11-ah-${id})`} />
    })
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={13} fill={INK} role="img">
      <Defs />
      <rect x={40} y={top - 18} width={360} height={170} fill="#e6f1ff" stroke="none" />
      <line x1={40} y1={top - 18} x2={400} y2={top - 18} stroke={BLUE} strokeWidth={2} />
      <text x={44} y={top - 26} fontSize={11.5} fill={MUTED}>air</text>
      {mol.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={(x === surf[0] && y === surf[1]) || (x === bulk[0] && y === bulk[1]) ? '#ffd7d7' : '#bcd8ff'} stroke="#7aa9e6" strokeWidth={1} />
      ))}
      {arrows(surf, [[-1, 0], [1, 0], [-1, 1.4], [1, 1.4], [0, 1]], RED, 'red')}
      {arrows(bulk, [[-1, 0], [1, 0], [-1, 1.4], [1, 1.4], [-1, -1.4], [1, -1.4], [0, 1], [0, -1]], GREEN, 'green')}
      <line x1={surf[0]} y1={surf[1] - 22} x2={surf[0]} y2={top - 40} stroke={MUTED} strokeWidth={1} />
      <text x={surf[0]} y={top - 46} textAnchor="middle" fontSize={12} fill={RED} fontWeight={600}>surface molecule</text>
      <text x={bulk[0]} y={top + 160} textAnchor="middle" fontSize={12} fill={GREEN} fontWeight={600}>bulk molecule</text>
      <g transform="translate(420, 60)">
        <text fontSize={12.5} fontWeight={600} fill={GREEN}>Bulk:</text>
        <text y={18} fontSize={12}>pulled equally in all</text>
        <text y={34} fontSize={12}>directions, net force 0</text>
        <text y={66} fontSize={12.5} fontWeight={600} fill={RED}>Surface:</text>
        <text y={84} fontSize={12}>pulled only down and</text>
        <text y={100} fontSize={12}>sideways ⇒ fewer</text>
        <text y={116} fontSize={12}>attractions, higher PE</text>
        <text y={148} fontSize={12}>⇒ liquid minimizes</text>
        <text y={164} fontSize={12}>its surface area</text>
      </g>
      <text x={40} y={H - 14} fontSize={12} fill={MUTED}>Surface tension = energy to enlarge the surface by unit area; it rises as IMFs rise.</text>
    </svg>
  )
}

/* ---------------- KE distribution at two temperatures (slides 55–57) ---------------- */

function KEDistribution() {
  const W = 600
  const H = 316
  const L = 50
  const R = 560
  const T = 30
  const B = 240
  const Emax = 9
  const kT1 = 1
  const kT2 = 1.9
  const Ees = 4.2
  const f = (E: number, kT: number) => (2 / Math.sqrt(Math.PI)) * Math.pow(kT, -1.5) * Math.sqrt(E) * Math.exp(-E / kT)
  const fmax = f(kT1 / 2, kT1)
  const X = (E: number) => L + (E / Emax) * (R - L)
  const Y = (v: number) => B - (v / (fmax * 1.12)) * (B - T)
  const N = 160
  const curve = (kT: number) => Array.from({ length: N + 1 }, (_, i) => (i / N) * Emax).map((E) => `${X(E)},${Y(f(E, kT))}`).join(' ')
  const tail = (kT: number) => {
    const pts = Array.from({ length: 81 }, (_, i) => Ees + (i / 80) * (Emax - Ees)).map((E) => `${X(E)},${Y(f(E, kT))}`)
    return `M${X(Ees)},${B} L${pts.join(' L')} L${X(Emax)},${B} Z`
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={13} fill={INK} role="img">
      <Defs />
      <path d={tail(kT2)} fill={RED} opacity={0.28} />
      <path d={tail(kT1)} fill={BLUE} opacity={0.45} />
      <polyline points={curve(kT1)} fill="none" stroke={BLUE} strokeWidth={2.6} />
      <polyline points={curve(kT2)} fill="none" stroke={RED} strokeWidth={2.6} />
      <line x1={L} y1={B} x2={R + 10} y2={B} stroke={INK} strokeWidth={1.4} markerEnd="url(#l11-ah-ink)" />
      <line x1={L} y1={B} x2={L} y2={T - 12} stroke={INK} strokeWidth={1.4} markerEnd="url(#l11-ah-ink)" />
      <text x={R} y={B + 20} textAnchor="end" fontSize={12.5}>Kinetic energy</text>
      <text transform={`translate(${L - 14}, ${(T + B) / 2}) rotate(-90)`} textAnchor="middle" fontSize={12}>Fraction of molecules</text>
      {/* average KE at T1 */}
      <line x1={X(1.5 * kT1)} y1={B} x2={X(1.5 * kT1)} y2={Y(f(1.5 * kT1, kT1))} stroke={BLUE} strokeWidth={1.2} strokeDasharray="4 3" />
      <text x={X(1.5 * kT1)} y={B + 16} textAnchor="middle" fontSize={11} fill={BLUE}>avg KE (T₁)</text>
      {/* escape KE */}
      <line x1={X(Ees)} y1={B} x2={X(Ees)} y2={T + 10} stroke={INK} strokeWidth={1.4} strokeDasharray="6 4" />
      <text x={X(Ees) + 6} y={T + 20} fontSize={12} fontWeight={600}>minimum escape KE</text>
      <text x={X(Ees) + 6} y={T + 36} fontSize={11.5} fill={MUTED}>(set by the IMFs)</text>
      <text x={X(0.55)} y={Y(fmax) - 6} fontSize={12.5} fontWeight={600} fill={BLUE}>T₁</text>
      <text x={X(2.7)} y={Y(f(2.7, kT2)) - 8} fontSize={12.5} fontWeight={600} fill={RED}>T₂ &gt; T₁</text>
      <text x={X(5.0)} y={Y(f(5.6, kT2)) - 10} fontSize={11.5} fill={RED}>shaded area = fraction that can escape</text>
      <text x={L} y={H - 30} fontSize={12} fill={MUTED}>Higher T ⇒ bigger tail above the escape KE ⇒ faster evaporation.</text>
      <text x={L} y={H - 12} fontSize={12} fill={MUTED}>Stronger IMFs move the escape line right ⇒ smaller tail ⇒ slower.</text>
    </svg>
  )
}

export const FIGURES: Record<string, FigureDef> = {
  'l11-hbond-bp': {
    title: 'Boiling points of the Group IVA–VIIA hydrides (redrawn from slide 16)',
    caption:
      'Within each group bp normally rises with molar mass (London forces). Group IVA follows the trend all the way. NH₃, H₂O and HF are far above the trend because of hydrogen bonding; the hollow dots are the values expected without it, read from the slide. Plotted values are standard literature boiling points (the slide shows the graph only).',
    C: HydrideBP,
  },
  'l11-london': {
    title: 'London dispersion: an instantaneous dipole induces another (slide 18)',
    caption: 'Two He atoms. A momentary shift of the electron cloud in atom 1 makes a temporary dipole, which polarizes atom 2. The δ+ end of one attracts the δ− end of the next.',
    C: LondonDipole,
  },
  'l11-imf-decision': {
    title: 'Which intermolecular forces are present?',
    caption: 'Ask the questions top to bottom. Every answer box includes London forces. Strength order and percentages from slides 33–35.',
    C: ImfDecision,
  },
  'l11-surface-tension': {
    title: 'Why surface tension exists (slides 41–43)',
    caption: 'A molecule in the bulk is attracted in every direction; one at the surface only downward and sideways, so the liquid pulls its surface in and behaves like a skin.',
    C: SurfaceTension,
  },
  'l11-ke-distribution': {
    title: 'Kinetic-energy distribution and evaporation (slides 55–57)',
    caption:
      'Only molecules to the right of the escape line can leave the liquid. Raising the temperature (T₁ → T₂) flattens and widens the curve, so the shaded tail grows (s56). A liquid with weaker IMFs has its escape line further left and evaporates faster (s57). Curves are schematic.',
    C: KEDistribution,
  },
}
