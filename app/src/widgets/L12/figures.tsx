// Static diagrams for L12 Materials and the Rangkuman (ids referenced from content/L12.ts `figures`). Redrawn from the lecture slides:
// cubic cells (s5, s8, s9), site sharing + NaCl tally (s14, s15), Bragg geometry (s21, s22), heating curve (s41),
// water phase diagram (s48, s49, s53) and CO₂ phase diagram (s51).
import type { ReactNode } from 'react'
import type { FigureDef } from '../../types'

const BLUE = '#007aff'
const RED = '#d70015'
const GREEN = '#248a3d'
const ORANGE = '#c75000'
const PURPLE = '#8944ab'
const INK = '#1d1d1f'
const MUTED = '#6e6e73'
const LINE = '#d2d2d7'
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
      {[['ink', INK], ['muted', MUTED], ['red', RED], ['blue', BLUE], ['green', GREEN]].map(([id, c]) => (
        <marker key={id} id={`l12-ah-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={c} />
        </marker>
      ))}
    </defs>
  )
}

/* ---------------- oblique cube projection ---------------- */

type V3 = [number, number, number]
interface Proj { ox: number; oy: number; s: number; dx: number; dy: number }
const P = (p: Proj, [x, y, z]: V3): [number, number] => [p.ox + x * p.s + z * p.dx, p.oy - y * p.s + z * p.dy]

const CORNERS: V3[] = [
  [0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0],
  [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1],
]
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
]
/** the back-bottom-left corner (index 4) is hidden in this view */
const hidden = ([a, b]: [number, number]) => a === 4 || b === 4

function CubeFrame({ p }: { p: Proj }) {
  return (
    <g>
      {EDGES.map((e, i) => {
        const [x1, y1] = P(p, CORNERS[e[0]])
        const [x2, y2] = P(p, CORNERS[e[1]])
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={hidden(e) ? MUTED : INK} strokeWidth={hidden(e) ? 1 : 1.6} strokeDasharray={hidden(e) ? '4 3' : undefined} />
      })}
    </g>
  )
}

function Atoms({ p, pts, r, fill }: { p: Proj; pts: V3[]; r: number; fill: string }) {
  // draw back atoms first, a little faded
  const sorted = [...pts].sort((a, b) => b[2] - a[2])
  return (
    <g>
      {sorted.map((v, i) => {
        const [x, y] = P(p, v)
        return <circle key={i} cx={x} cy={y} r={r} fill={fill} fillOpacity={v[2] > 0.75 ? 0.5 : 1} stroke="#fff" strokeWidth={1} />
      })}
    </g>
  )
}

const FACES: V3[] = [
  [0.5, 0.5, 0], [0.5, 0.5, 1], [0, 0.5, 0.5], [1, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 1, 0.5],
]

/* ---------------- 1. SC / BCC / FCC ---------------- */

function CubicCells() {
  const W = 600
  const H = 250
  const panels = [
    { name: 'Simple cubic', rel: 'a = 2r', count: '8 × ⅛ = 1 atom', touch: 'atoms touch along an edge', extra: [] as V3[], line: [[0, 0, 0], [1, 0, 0]] as [V3, V3] },
    { name: 'Body-centered (BCC)', rel: '√3 a = 4r → a = 4r/√3', count: '8 × ⅛ + 1 = 2 atoms', touch: 'touch along the body diagonal', extra: [[0.5, 0.5, 0.5]] as V3[], line: [[0, 0, 0], [1, 1, 1]] as [V3, V3] },
    { name: 'Face-centered (FCC)', rel: '√2 a = 4r → a = 2√2 r', count: '8 × ⅛ + 6 × ½ = 4 atoms', touch: 'touch along a face diagonal', extra: FACES, line: [[0, 0, 0], [1, 1, 0]] as [V3, V3] },
  ]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={12.5} fill={INK} role="img">
      {panels.map((pn, i) => {
        const p: Proj = { ox: i * 200 + 36, oy: 162, s: 96, dx: 36, dy: -26 }
        const [x1, y1] = P(p, pn.line[0])
        const [x2, y2] = P(p, pn.line[1])
        return (
          <g key={i}>
            <text x={i * 200 + 100} y={20} textAnchor="middle" fontWeight={600} fontSize={13.5}>{pn.name}</text>
            <CubeFrame p={p} />
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={RED} strokeWidth={2.4} strokeOpacity={0.85} />
            <Atoms p={p} pts={CORNERS} r={8} fill={BLUE} />
            {pn.extra.length > 0 && <Atoms p={p} pts={pn.extra} r={8} fill={i === 1 ? GREEN : ORANGE} />}
            <text x={i * 200 + 100} y={190} textAnchor="middle" fill={RED} fontWeight={600}>{pn.rel}</text>
            <text x={i * 200 + 100} y={209} textAnchor="middle">{pn.count}</text>
            <text x={i * 200 + 100} y={227} textAnchor="middle" fill={MUTED} fontSize={11.5}>{pn.touch}</text>
          </g>
        )
      })}
      {[200, 400].map((x) => <line key={x} x1={x} y1={8} x2={x} y2={H - 8} stroke={LINE} />)}
    </svg>
  )
}

/* ---------------- 2. sites in a cell + NaCl tally ---------------- */

function SiteSharing() {
  const W = 600
  const H = 260
  const p: Proj = { ox: 30, oy: 222, s: 150, dx: 58, dy: -40 }
  const sites: { v: V3; c: string; name: string; frac: string; shared: string }[] = [
    { v: [0.5, 0.5, 0.5], c: GREEN, name: 'Body', frac: '1', shared: 'in 1 cell' },
    { v: [1, 0.5, 0.5], c: ORANGE, name: 'Face', frac: '½', shared: 'shared by 2 cells' },
    { v: [0.5, 0, 0], c: PURPLE, name: 'Edge', frac: '¼', shared: 'shared by 4 cells' },
    { v: [1, 1, 0], c: BLUE, name: 'Corner', frac: '⅛', shared: 'shared by 8 cells' },
  ]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={13} fill={INK} role="img">
      <CubeFrame p={p} />
      {sites.map((s, i) => {
        const [x, y] = P(p, s.v)
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={11} fill={s.c} stroke="#fff" strokeWidth={1.2} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#fff">{s.name[0]}</text>
          </g>
        )
      })}
      {/* legend table */}
      <g transform="translate(272, 30)">
        <text x={0} y={0} fontWeight={600} fill={MUTED} fontSize={12}>Site</text>
        <text x={92} y={0} fontWeight={600} fill={MUTED} fontSize={12}>counts as</text>
        <text x={170} y={0} fontWeight={600} fill={MUTED} fontSize={12}>because it is…</text>
        {sites.map((s, i) => (
          <g key={i} transform={`translate(0, ${24 + i * 24})`}>
            <circle cx={7} cy={-4} r={7} fill={s.c} />
            <text x={20} y={0}>{s.name}</text>
            <text x={112} y={0} fontWeight={700} textAnchor="middle">{s.frac}</text>
            <text x={170} y={0} fill={MUTED}>{s.shared}</text>
          </g>
        ))}
        <line x1={0} y1={128} x2={320} y2={128} stroke={LINE} />
        <text x={0} y={152} fontWeight={600}>NaCl (slide 15): Cl⁻ is FCC, Na⁺ fills the gaps</text>
        <text x={0} y={176}>
          <tspan fill={GREEN} fontWeight={600}>Cl⁻</tspan>: 8 corners × ⅛ + 6 faces × ½ = 1 + 3 = <tspan fontWeight={700}>4</tspan>
        </text>
        <text x={0} y={198}>
          <tspan fill={BLUE} fontWeight={600}>Na⁺</tspan>: 12 edges × ¼ + 1 body = 3 + 1 = <tspan fontWeight={700}>4</tspan>
        </text>
        <text x={0} y={220} fill={MUTED} fontSize={12}>→ 4 formula units of NaCl per unit cell (1 : 1)</text>
      </g>
    </svg>
  )
}

/* ---------------- 3. Bragg geometry ---------------- */

function Bragg() {
  const W = 640
  const H = 300
  const th = (28 * Math.PI) / 180
  const c = Math.cos(th)
  const s = Math.sin(th)
  const X = 300
  const planes = [150, 210, 270]
  const d = planes[1] - planes[0]
  const L = 200
  const inc = (y: number): [number, number, number, number] => [X - L * c, y - L * s, X, y]
  const out = (y: number): [number, number, number, number] => [X, y, X + L * c, y - L * s]
  // feet of the perpendiculars from the top hit point onto the lower ray: extra path = 2 d sinθ
  const qIn: [number, number] = [X - d * s * c, planes[1] - d * s * s]
  const qOut: [number, number] = [X + d * s * c, planes[1] - d * s * s]
  const arc = (y: number, side: -1 | 1) => {
    const r = 30
    return `M ${X + side * r} ${y} A ${r} ${r} 0 0 ${side < 0 ? 1 : 0} ${X + side * r * c} ${y - r * s}`
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={13} fill={INK} role="img">
      <Defs />
      {planes.map((y, i) => (
        <g key={y} opacity={i === 2 ? 0.45 : 1}>
          <line x1={60} y1={y} x2={560} y2={y} stroke={MUTED} strokeDasharray="5 5" />
          {Array.from({ length: 11 }, (_, k) => <circle key={k} cx={60 + k * 50} cy={y} r={4} fill={MUTED} />)}
        </g>
      ))}
      <line x1={X} y1={110} x2={X} y2={285} stroke={LINE} strokeDasharray="3 4" />
      {[planes[0], planes[1]].map((y) => {
        const a = inc(y)
        const b = out(y)
        return (
          <g key={y}>
            <line x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} stroke={BLUE} strokeWidth={2} markerEnd="url(#l12-ah-blue)" />
            <line x1={b[0]} y1={b[1]} x2={b[2]} y2={b[3]} stroke={BLUE} strokeWidth={2} markerEnd="url(#l12-ah-blue)" />
            <path d={arc(y, -1)} fill="none" stroke={INK} strokeWidth={1.2} />
            <path d={arc(y, 1)} fill="none" stroke={INK} strokeWidth={1.2} />
            <text x={X - 44} y={y - 6} fontSize={12} fontStyle="italic">θ</text>
            <text x={X + 38} y={y - 6} fontSize={12} fontStyle="italic">θ</text>
          </g>
        )
      })}
      {/* perpendiculars and the extra path */}
      <line x1={X} y1={planes[0]} x2={qIn[0]} y2={qIn[1]} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={X} y1={planes[0]} x2={qOut[0]} y2={qOut[1]} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={qIn[0]} y1={qIn[1]} x2={X} y2={planes[1]} stroke={RED} strokeWidth={4} strokeLinecap="round" />
      <line x1={X} y1={planes[1]} x2={qOut[0]} y2={qOut[1]} stroke={RED} strokeWidth={4} strokeLinecap="round" />
      <text x={qIn[0] - 8} y={qIn[1] + 24} textAnchor="end" fill={RED} fontSize={12}>d sin θ</text>
      <text x={qOut[0] + 8} y={qOut[1] + 24} fill={RED} fontSize={12}>d sin θ</text>
      {/* d marker */}
      <line x1={575} y1={planes[0]} x2={575} y2={planes[1]} stroke={INK} strokeWidth={1.2} markerStart="url(#l12-ah-ink)" markerEnd="url(#l12-ah-ink)" />
      <text x={582} y={(planes[0] + planes[1]) / 2 + 5} fontStyle="italic" fontWeight={600}>d</text>
      {/* labels */}
      <text x={X - L * c - 8} y={planes[0] - L * s + 26} textAnchor="end" fill={BLUE} fontSize={12}>incoming</text>
      <text x={X - L * c - 8} y={planes[0] - L * s + 41} textAnchor="end" fill={BLUE} fontSize={12}>X-rays (λ)</text>
      <text x={X + L * c + 8} y={planes[0] - L * s + 26} fill={BLUE} fontSize={12}>reflected beams,</text>
      <text x={X + L * c + 8} y={planes[0] - L * s + 41} fill={BLUE} fontSize={12}>in phase at certain θ</text>
      <text x={X} y={24} textAnchor="middle" fontWeight={700} fontSize={15}>nλ = 2d sin θ</text>
      <text x={X} y={44} textAnchor="middle" fill={MUTED} fontSize={12}>ray 2 travels 2d sin θ further (red)</text>
      <text x={X} y={60} textAnchor="middle" fill={MUTED} fontSize={12}>in phase when 2d sin θ = λ, 2λ, 3λ …</text>
      <text x={600} y={296} textAnchor="end" fill={MUTED} fontSize={11.5}>θ is measured from the plane of atoms, not from the vertical</text>
    </svg>
  )
}

/* ---------------- 4. heating curve with q per segment ---------------- */

function HeatingCurve() {
  const W = 600
  const H = 300
  const O = { x: 60, y: 262 }
  const pts: [number, number][] = [[62, 236], [130, 186], [214, 186], [304, 112], [470, 112], [560, 46]]
  const segs = [
    { q: 'q = m c_{solid} ΔT', name: 'solid warms', x: 70, y: 150, anchor: 'start' as const, col: RED },
    { q: 'q = n ΔH_{fus}', name: 'melting (s ⇌ l) at m.p.', x: 172, y: 206, anchor: 'middle' as const, col: BLUE },
    { q: 'q = m c_{liquid} ΔT', name: 'liquid warms', x: 268, y: 172, anchor: 'start' as const, col: RED },
    { q: 'q = n ΔH_{vap}', name: 'boiling (l ⇌ g) at b.p.', x: 387, y: 132, anchor: 'middle' as const, col: BLUE },
    { q: 'q = m c_{gas} ΔT', name: 'gas warms', x: 592, y: 128, anchor: 'end' as const, col: RED },
  ]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={12.5} fill={INK} role="img">
      <Defs />
      <line x1={O.x} y1={O.y} x2={O.x} y2={24} stroke={MUTED} strokeWidth={1.2} markerEnd="url(#l12-ah-muted)" />
      <line x1={O.x} y1={O.y} x2={585} y2={O.y} stroke={MUTED} strokeWidth={1.2} markerEnd="url(#l12-ah-muted)" />
      <text x={20} y={150} transform="rotate(-90 20 150)" textAnchor="middle" fill={MUTED}>Temperature</text>
      <text x={320} y={290} textAnchor="middle" fill={MUTED}>Heat added (at a constant rate) →</text>
      {/* m.p. and b.p. guides */}
      <line x1={O.x} y1={186} x2={130} y2={186} stroke={LINE} strokeDasharray="4 4" />
      <line x1={O.x} y1={112} x2={304} y2={112} stroke={LINE} strokeDasharray="4 4" />
      <text x={O.x - 6} y={190} textAnchor="end" fontSize={11.5}>m.p.</text>
      <text x={O.x - 6} y={116} textAnchor="end" fontSize={11.5}>b.p.</text>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={RED} strokeWidth={3} strokeLinejoin="round" />
      {segs.map((sg, i) => (
        <g key={i}>
          <text x={sg.x} y={sg.y} textAnchor={sg.anchor} fill={sg.col} fontWeight={600}><Rich s={sg.q} /></text>
          <text x={sg.x} y={sg.y + 15} textAnchor={sg.anchor} fill={MUTED} fontSize={11.5}>{sg.name}</text>
        </g>
      ))}
      <text x={400} y={40} textAnchor="middle" fontSize={11.5} fill={MUTED}>flat = phase change (T constant)</text>
      <text x={400} y={56} textAnchor="middle" fontSize={11.5} fill={MUTED}>sloped = one phase changing T</text>
    </svg>
  )
}

/* ---------------- 5. water phase diagram ---------------- */

function PhaseWater() {
  const W = 600
  const H = 320
  const Ox = 70
  const Oy = 270
  const B: [number, number] = [210, 190]
  const A: [number, number] = [72, 252]
  const C: [number, number] = [178, 24]
  const D: [number, number] = [540, 40]
  // curves as functions so the tick positions sit exactly on them
  const abY = (x: number) => A[1] - (A[1] - B[1]) * Math.pow((x - A[0]) / (B[0] - A[0]), 1.8)
  const bdY = (x: number) => B[1] - (B[1] - D[1]) * Math.pow((x - B[0]) / (D[0] - B[0]), 1.6)
  const bdX = (y: number) => B[0] + (D[0] - B[0]) * Math.pow((B[1] - y) / (B[1] - D[1]), 1 / 1.6)
  const bcX = (y: number) => B[0] + ((C[0] - B[0]) * (B[1] - y)) / (B[1] - C[1])
  const path = (f: (x: number) => number, x1: number, x2: number) =>
    Array.from({ length: 41 }, (_, i) => {
      const x = x1 + ((x2 - x1) * i) / 40
      return `${i ? 'L' : 'M'} ${x.toFixed(1)} ${f(x).toFixed(1)}`
    }).join(' ')
  const y760 = 96
  const y330 = 150
  const xE = bdX(y760)
  const x78 = bdX(y330)
  const x0 = bcX(y760)
  const xF = 148
  const yF = abY(xF)
  const xMelt = bcX(y760)
  const solid = `M ${Ox} 16 L ${C[0]} 16 L ${C[0]} ${C[1]} L ${B[0]} ${B[1]} ${path(abY, B[0], A[0]).replace(/^M/, 'L')} L ${Ox} ${A[1]} Z`
  const liquid = `M ${C[0]} 16 L ${D[0]} 16 L ${D[0]} ${D[1]} ${path(bdY, D[0], B[0]).replace(/^M/, 'L')} L ${C[0]} ${C[1]} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={12} fill={INK} role="img">
      <Defs />
      <path d={solid} fill={BLUE} fillOpacity={0.16} />
      <path d={liquid} fill={BLUE} fillOpacity={0.07} />
      {/* guides */}
      {[[y760, '760', xE], [y330, '330', x78], [B[1], '4.58', B[0]], [yF, '2.15', xF]].map(([y, t, xe]) => (
        <g key={t as string}>
          <line x1={Ox} y1={y as number} x2={xe as number} y2={y as number} stroke={MUTED} strokeOpacity={0.6} strokeDasharray="4 4" />
          <text x={Ox - 6} y={(y as number) + 4} textAnchor="end" fontSize={11}>{t}</text>
        </g>
      ))}
      {[[xF, '−10', 'middle', yF], [x0, '0', 'end', y760], [B[0], '0.01', 'start', B[1]], [x78, '78', 'middle', y330], [xE, '100', 'middle', y760]].map(([x, t, an, ye]) => (
        <g key={t as string}>
          <line x1={x as number} y1={Oy} x2={x as number} y2={ye as number} stroke={MUTED} strokeOpacity={0.6} strokeDasharray="4 4" />
          <text x={(x as number) + (an === 'end' ? 3 : an === 'start' ? -3 : 0)} y={Oy + 16} textAnchor={an as 'middle'} fontSize={11}>{t}</text>
        </g>
      ))}
      {/* axes */}
      <line x1={Ox} y1={Oy} x2={Ox} y2={12} stroke={MUTED} strokeWidth={1.2} markerEnd="url(#l12-ah-muted)" />
      <line x1={Ox} y1={Oy} x2={585} y2={Oy} stroke={MUTED} strokeWidth={1.2} markerEnd="url(#l12-ah-muted)" />
      <text x={18} y={140} transform="rotate(-90 18 140)" textAnchor="middle" fill={MUTED}>Pressure (torr)</text>
      <text x={330} y={308} textAnchor="middle" fill={MUTED}>Temperature (°C) · not to scale</text>
      {/* curves */}
      <path d={path(abY, A[0], B[0])} fill="none" stroke={RED} strokeWidth={2.4} />
      <path d={path(bdY, B[0], D[0])} fill="none" stroke={RED} strokeWidth={2.4} />
      <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={RED} strokeWidth={2.4} />
      {/* region labels */}
      <text x={118} y={60} fontWeight={600} fontSize={14}>Solid</text>
      <text x={300} y={60} fontWeight={600} fontSize={14}>Liquid</text>
      <text x={262} y={240} fontWeight={600} fontSize={14}>Gas</text>
      {/* points */}
      {([
        [A, 'A', 6, -8, INK],
        [B, 'B', 8, 16, INK],
        [C, 'C', -14, 10, INK],
        [D, 'D', 8, 4, INK],
        [[xE, y760], 'E', 8, 16, RED],
        [[xF, yF], 'F', -4, -9, RED],
        [[xMelt, y760], '', 0, 0, INK],
      ] as [[number, number], string, number, number, string][]).map(([pt, l, dx, dy, col], i) => (
        <g key={i}>
          <circle cx={pt[0]} cy={pt[1]} r={4.5} fill={col} />
          {l && <text x={pt[0] + dx} y={pt[1] + dy} fontWeight={700} fill={col} fontSize={13}>{l}</text>}
        </g>
      ))}
      {/* legend */}
      <g transform="translate(350, 208)" fontSize={11.5}>
        <text x={0} y={0}><tspan fontWeight={700}>B</tspan> triple point 0.01 °C, 4.58 torr</text>
        <text x={0} y={15}><tspan fontWeight={700}>E</tspan> normal b.p. 100 °C, 760 torr</text>
        <text x={0} y={30}><tspan fontWeight={700}>F</tspan> ice: −10 °C, 2.15 torr</text>
      </g>
      <text x={C[0] + 10} y={C[1] + 40} fontSize={11} fill={RED}>BC leans left</text>
    </svg>
  )
}

/* ---------------- 6. CO₂ phase diagram ---------------- */

function PhaseCO2() {
  const W = 620
  const H = 310
  const Ox = 70
  const Oy = 262
  const T: [number, number] = [250, 176] // triple point −57 °C, 5.2 atm
  const A: [number, number] = [74, 258]
  const Cp: [number, number] = [520, 50] // critical point (general knowledge)
  const top: [number, number] = [296, 16]
  const svY = (x: number) => A[1] - (A[1] - T[1]) * Math.pow((x - A[0]) / (T[0] - A[0]), 1.7)
  const lvY = (x: number) => T[1] - (T[1] - Cp[1]) * Math.pow((x - T[0]) / (Cp[0] - T[0]), 1.5)
  const path = (f: (x: number) => number, x1: number, x2: number) =>
    Array.from({ length: 41 }, (_, i) => {
      const x = x1 + ((x2 - x1) * i) / 40
      return `${i ? 'L' : 'M'} ${x.toFixed(1)} ${f(x).toFixed(1)}`
    }).join(' ')
  // where the 1 atm line meets the sublimation curve
  const y1 = 236
  let x78 = A[0]
  while (svY(x78) > y1 && x78 < T[0]) x78 += 0.5
  const solid = `M ${Ox} 16 L ${top[0]} ${top[1]} L ${T[0]} ${T[1]} ${path(svY, T[0], A[0]).replace(/^M/, 'L')} L ${Ox} ${A[1]} Z`
  const liquid = `M ${top[0]} ${top[1]} L ${Cp[0]} 16 L ${Cp[0]} ${Cp[1]} ${path(lvY, Cp[0], T[0]).replace(/^M/, 'L')} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} fontFamily={FONT} fontSize={12} fill={INK} role="img">
      <Defs />
      <path d={solid} fill={GREEN} fillOpacity={0.18} />
      <path d={liquid} fill={GREEN} fillOpacity={0.08} />
      {[[y1, '1', x78], [T[1], '5.2', T[0]], [Cp[1], '73*', Cp[0]]].map(([y, t, xe]) => (
        <g key={t as string}>
          <line x1={Ox} y1={y as number} x2={xe as number} y2={y as number} stroke={MUTED} strokeOpacity={0.6} strokeDasharray="4 4" />
          <text x={Ox - 6} y={(y as number) + 4} textAnchor="end" fontSize={11}>{t}</text>
        </g>
      ))}
      {[[x78, '−78', y1], [T[0], '−57', T[1]], [Cp[0], '31*', Cp[1]]].map(([x, t, ye]) => (
        <g key={t as string}>
          <line x1={x as number} y1={Oy} x2={x as number} y2={ye as number} stroke={MUTED} strokeOpacity={0.6} strokeDasharray="4 4" />
          <text x={x as number} y={Oy + 16} textAnchor="middle" fontSize={11}>{t}</text>
        </g>
      ))}
      <line x1={Ox} y1={Oy} x2={Ox} y2={12} stroke={MUTED} strokeWidth={1.2} markerEnd="url(#l12-ah-muted)" />
      <line x1={Ox} y1={Oy} x2={585} y2={Oy} stroke={MUTED} strokeWidth={1.2} markerEnd="url(#l12-ah-muted)" />
      <text x={18} y={140} transform="rotate(-90 18 140)" textAnchor="middle" fill={MUTED}>Pressure (atm)</text>
      <text x={330} y={298} textAnchor="middle" fill={MUTED}>Temperature (°C) · not to scale · * general knowledge</text>
      <path d={path(svY, A[0], T[0])} fill="none" stroke={RED} strokeWidth={2.4} />
      <path d={path(lvY, T[0], Cp[0])} fill="none" stroke={RED} strokeWidth={2.4} />
      <line x1={T[0]} y1={T[1]} x2={top[0]} y2={top[1]} stroke={RED} strokeWidth={2.4} />
      <text x={130} y={70} fontWeight={600} fontSize={14}>Solid</text>
      <text x={360} y={70} fontWeight={600} fontSize={14}>Liquid</text>
      <text x={460} y={160} fontWeight={600} fontSize={14}>Gas</text>
      <text x={612} y={28} fontSize={11} fill={MUTED} textAnchor="end">supercritical fluid</text>
      <circle cx={T[0]} cy={T[1]} r={4.5} fill={INK} />
      <text x={T[0] + 8} y={T[1] + 16} fontSize={11.5} fontWeight={600}>triple point</text>
      <circle cx={Cp[0]} cy={Cp[1]} r={4.5} fill={INK} />
      <text x={Cp[0] + 8} y={Cp[1] + 20} fontSize={11.5} fontWeight={600}>critical point</text>
      {/* 1 atm: solid goes straight to gas */}
      <circle cx={x78} cy={y1} r={4.5} fill={RED} />
      <line x1={x78 - 40} y1={y1 - 14} x2={x78 + 46} y2={y1 - 14} stroke={RED} strokeWidth={1.6} markerEnd="url(#l12-ah-red)" />
      <text x={x78 + 54} y={y1 - 10} fontSize={11.5} fill={RED}>at 1 atm: solid → gas (sublimes at −78 °C)</text>
      <text x={top[0] + 6} y={top[1] + 30} fontSize={11} fill={RED}>s–l line leans right</text>
    </svg>
  )
}

export const FIGURES: Record<string, FigureDef> = {
  'l12-cubic-cells': {
    title: 'The three cubic unit cells (slides 5, 8, 9)',
    caption:
      'Red line = the direction along which atoms **touch**. Use it to link edge length $a$ to radius $r$: edge ($a=2r$), body diagonal ($\\sqrt3\\,a=4r$) or face diagonal ($\\sqrt2\\,a=4r$). Faded atoms are at the back.',
    C: CubicCells,
  },
  'l12-site-sharing': {
    title: 'Counting atoms: how much of each site belongs to one cell (slides 14–15)',
    caption: 'A corner atom is shared by 8 cells, an edge atom by 4, a face atom by 2; a body atom belongs to one cell only. Add up (number of sites × fraction) for each kind of particle.',
    C: SiteSharing,
  },
  'l12-bragg': {
    title: 'Bragg reflection from two layers of atoms (slides 21–22)',
    caption:
      'The ray reflected by the lower layer travels an extra $2d\\sin\\theta$ (red). The reflected beams are in phase (a bright spot) only when that extra path is a whole number of wavelengths: $n\\lambda=2d\\sin\\theta$.',
    C: Bragg,
  },
  'l12-heating-curve': {
    title: 'Heating curve and the heat for each segment (slide 41)',
    caption:
      'Sloped segments: $q=m\\,c\\,\\Delta T$ (one phase warming). Flat segments: $q=n\\,\\Delta H$ (phase change at constant T). The boiling plateau is longer than the melting plateau because $\\Delta H_{vap} > \\Delta H_{fus}$. A cooling curve (slide 42) is the same run backwards, with a supercooling dip below the freezing point.',
    C: HeatingCurve,
  },
  'l12-phase-water': {
    title: 'Phase diagram of water (slides 48, 49, 53)',
    caption:
      'AB = vapor pressure of ice, BD = vapor pressure of liquid water, BC = melting line, B = triple point, D = critical point. BC leans **left** (negative slope): squeezing ice at constant T can melt it. Read a state by finding the point (T, P): 89 °C and 760 torr lies between 0 and 100 °C on the 760 line, so it is **liquid** (slide 53).',
    C: PhaseWater,
  },
  'l12-phase-co2': {
    title: 'Phase diagram of CO₂ (slide 51)',
    caption:
      'Triple point −57 °C, 5.2 atm (slide 51). The solid–liquid line leans **right** (the "more typical" case). Because the triple point is above 1 atm, liquid CO₂ cannot exist at 1 atm: dry ice sublimes at −78 °C. Critical point ≈ 31 °C, 73 atm is general knowledge, not on the slides.',
    C: PhaseCO2,
  },
}
