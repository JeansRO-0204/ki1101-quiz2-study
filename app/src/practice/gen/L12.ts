// Parameterised question generators for L12 (Drill and Mock).
// Imports only the Generator type: a value import from ../generators would create a cycle, so the small helpers are copied here.
import type { Generator } from '../generators'
import type { LectureId, MCQ, NumericQ } from '../../types'

/* ---------- helpers (copied from generators.ts) ---------- */
const R = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1))
const pick = <T,>(xs: readonly T[]): T => xs[R(0, xs.length - 1)]
function shuffle<T>(xs: readonly T[]): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
let uid = 0
const newId = (g: string) => `gen:${g}:${Date.now().toString(36)}${(uid++).toString(36)}`
const round = (x: number, sig: number) => Number(x.toPrecision(sig))
/** TeX for a number: 4.86 \times 10^{-7} outside [0.01, 10000). */
function tx(x: number, sig = 3): string {
  if (x === 0) return '0'
  const a = Math.abs(x)
  if (a >= 0.01 && a < 10000) return String(Number(x.toPrecision(sig)))
  const e = Math.floor(Math.log10(a))
  const m = Number((x / 10 ** e).toPrecision(sig))
  return `${m} \\times 10^{${e}}`
}
const deg = (d: number) => (d * Math.PI) / 180
/** "−29 °C" with a real minus sign. */
const degC = (t: number) => `${t < 0 ? '−' : ''}${Math.abs(t)} °C`
const L: LectureId = 'L12'
const NA = 6.022e23

type Base = Pick<NumericQ, 'id' | 'lecture' | 'topic' | 'source' | 'stem' | 'explanation' | 'difficulty' | 'hints' | 'work' | 'slides'>
function base(g: Generator, stem: string, explanation: string, difficulty: 1 | 2 | 3, hints: string[], work: string[], slides?: number[]): Base {
  return { id: newId(g.id), lecture: L, topic: g.topic, source: 'generated', stem, explanation, difficulty, hints, work, slides }
}
function mcqShuffled(b: Base, correct: string, wrong: string[]): MCQ {
  const opts = shuffle([correct, ...wrong])
  return { ...b, kind: 'mcq', options: opts, answer: [opts.indexOf(correct)] }
}
function distinct(correct: string, cands: string[], k: number): string[] {
  const out: string[] = []
  for (const c of cands) if (c !== correct && !out.includes(c)) out.push(c)
  return out.slice(0, k)
}

/* ---------- cubic-cell data ---------- */
type Cell = 'SC' | 'BCC' | 'FCC'
const CELL: Record<Cell, { name: string; z: number; line: string; lineTex: string; nr: number; k: number }> = {
  // k = a / r
  SC: { name: 'simple cubic', z: 1, line: 'the edge', lineTex: 'a', nr: 2, k: 2 },
  BCC: { name: 'body-centered cubic', z: 2, line: 'the body diagonal', lineTex: '\\sqrt3\\,a', nr: 4, k: 4 / Math.sqrt(3) },
  FCC: { name: 'face-centered cubic', z: 4, line: 'a face diagonal', lineTex: '\\sqrt2\\,a', nr: 4, k: 2 * Math.SQRT2 },
}
const zWork: Record<Cell, string> = {
  SC: '8\\times\\tfrac18 = 1',
  BCC: '8\\times\\tfrac18 + 1 = 2',
  FCC: '8\\times\\tfrac18 + 6\\times\\tfrac12 = 4',
}
/** Real metals: edge length (pm), molar mass (g/mol), cubic cell. */
const METALS: { el: string; name: string; cell: Cell; a: number; M: number }[] = [
  { el: 'Cu', name: 'copper', cell: 'FCC', a: 361.5, M: 63.55 },
  { el: 'Al', name: 'aluminium', cell: 'FCC', a: 404.9, M: 26.98 },
  { el: 'Ag', name: 'silver', cell: 'FCC', a: 408.6, M: 107.87 },
  { el: 'Au', name: 'gold', cell: 'FCC', a: 407.8, M: 196.97 },
  { el: 'Ni', name: 'nickel', cell: 'FCC', a: 352.4, M: 58.69 },
  { el: 'Pt', name: 'platinum', cell: 'FCC', a: 392.4, M: 195.08 },
  { el: 'Fe', name: 'iron', cell: 'BCC', a: 286.7, M: 55.85 },
  { el: 'Cr', name: 'chromium', cell: 'BCC', a: 288.5, M: 52.0 },
  { el: 'Na', name: 'sodium', cell: 'BCC', a: 429.1, M: 22.99 },
  { el: 'K', name: 'potassium', cell: 'BCC', a: 532.8, M: 39.1 },
  { el: 'W', name: 'tungsten', cell: 'BCC', a: 316.5, M: 183.84 },
  { el: 'Po', name: 'polonium', cell: 'SC', a: 335.9, M: 209.0 },
]

/* =====================================================================
   1. Counting atoms per unit cell → formula / ion count
   ===================================================================== */
type Site = 'corner' | 'face' | 'edge' | 'body'
const SITE: Record<Site, { n: number; f: number; ft: string; where: string }> = {
  corner: { n: 8, f: 1 / 8, ft: '\\tfrac18', where: 'the 8 corners' },
  face: { n: 6, f: 1 / 2, ft: '\\tfrac12', where: 'the 6 face centres' },
  edge: { n: 12, f: 1 / 4, ft: '\\tfrac14', where: 'the 12 edge centres' },
  body: { n: 1, f: 1, ft: '1', where: 'the body centre' },
}
const SITE_SETS: Site[][] = [['corner'], ['corner', 'body'], ['corner', 'face'], ['face'], ['edge'], ['body'], ['edge', 'body'], ['face', 'body']]
const SUB = '₀₁₂₃₄₅₆₇₈₉'
const sub = (n: number) => (n === 1 ? '' : String(n).split('').map((d) => SUB[Number(d)]).join(''))
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
const formula = (x: number, y: number) => { const g = gcd(x, y); return `A${sub(x / g)}B${sub(y / g)}` }
const countOf = (sites: Site[], w: (s: Site) => number = (s) => SITE[s].f) => sites.reduce((t, s) => t + SITE[s].n * w(s), 0)
const countTex = (sites: Site[]) => sites.map((s) => (s === 'body' ? '1' : `${SITE[s].n}\\times${SITE[s].ft}`)).join(' + ')
const whereText = (sites: Site[]) => sites.map((s) => SITE[s].where).join(' and ')

const IONIC: { f: string; ions: { ion: string; sites: string; tex: string; n: number }[]; note: string }[] = [
  { f: 'NaCl', note: 'rock salt, slides 13 and 15', ions: [
    { ion: 'Cl⁻', sites: 'the 8 corners and the 6 face centres', tex: '8\\times\\tfrac18 + 6\\times\\tfrac12 = 4', n: 4 },
    { ion: 'Na⁺', sites: 'the 12 edge centres and the body centre', tex: '12\\times\\tfrac14 + 1 = 4', n: 4 },
  ] },
  { f: 'CsCl', note: 'slide 16', ions: [
    { ion: 'Cs⁺', sites: 'the 8 corners', tex: '8\\times\\tfrac18 = 1', n: 1 },
    { ion: 'Cl⁻', sites: 'the body centre', tex: '1', n: 1 },
  ] },
  { f: 'ZnS', note: 'slide 16', ions: [
    { ion: 'S²⁻', sites: 'the 8 corners and the 6 face centres', tex: '8\\times\\tfrac18 + 6\\times\\tfrac12 = 4', n: 4 },
    { ion: 'Zn²⁺', sites: 'four positions fully inside the cell', tex: '4\\times1 = 4', n: 4 },
  ] },
  { f: 'CaF₂', note: 'slide 16', ions: [
    { ion: 'Ca²⁺', sites: 'the 8 corners and the 6 face centres', tex: '8\\times\\tfrac18 + 6\\times\\tfrac12 = 4', n: 4 },
    { ion: 'F⁻', sites: 'eight positions fully inside the cell', tex: '8\\times1 = 8', n: 8 },
  ] },
]

const gCount: Generator = {
  id: 'l12-cell-count', title: 'Atoms per unit cell & formula', lecture: L, topic: 'Counting atoms per unit cell', kind: 'mixed',
  make() {
    const hints = [
      'Use the sharing rules (slide 14): body 1, face ½, edge ¼, corner ⅛.',
      'A cube has 8 corners, 12 edges, 6 faces and 1 body centre. Multiply each count by its share and add.',
    ]
    if (Math.random() < 0.35) {
      const s = pick(IONIC), ion = pick(s.ions)
      return {
        ...base(gCount,
          `In the ${s.f} unit cell, ${ion.ion} ions sit at ${ion.sites}. How many ${ion.ion} ions belong to **one** unit cell?`,
          `${ion.ion} per cell: $${ion.tex}$. The full cell of ${s.f} contains ${s.ions.map((i) => `${i.n} ${i.ion}`).join(' and ')} (${s.note}), which matches the formula ${s.f}.`,
          1, hints,
          [`Share per site: corner ⅛, face ½, edge ¼, inside 1.`, `$N = ${ion.tex}$.`, `Check: ${s.ions.map((i) => `${i.n} ${i.ion}`).join(' : ')} reproduces ${s.f}.`],
          [14, 15, 16]),
        kind: 'numeric', answer: ion.n, tol: { abs: 0 },
      }
    }
    const A = pick(SITE_SETS)
    const B = pick(SITE_SETS.filter((s) => s.every((x) => !A.includes(x))))
    const x = countOf(A), y = countOf(B)
    const right = formula(x, y)
    const raw = (s: Site[]) => s.reduce((t, k) => t + SITE[k].n, 0)
    const halfEdge = (s: Site[]) => countOf(s, (k) => (k === 'edge' ? 0.5 : k === 'face' ? 1 : SITE[k].f))
    const toInt = (a: number, b: number) => { const m = [1, 2, 4, 8].find((k) => Number.isInteger(a * k) && Number.isInteger(b * k)) ?? 8; return formula(a * m, b * m) }
    const wrong = distinct(right, [
      `A${sub(raw(A))}B${sub(raw(B))}`,
      toInt(halfEdge(A), halfEdge(B)),
      formula(y, x),
      'AB', 'AB₂', 'A₂B', 'AB₃', 'A₃B', 'A₂B₃',
    ], 3)
    return mcqShuffled(
      base(gCount,
        `A cubic unit cell has atom **A** at ${whereText(A)} and atom **B** at ${whereText(B)}. What is the empirical formula?`,
        `A: $${countTex(A)} = ${x}$. B: $${countTex(B)} = ${y}$. Ratio ${x} : ${y} → **${right}**. Counting every visible atom as whole gives $\\mathrm{A_{${raw(A)}}B_{${raw(B)}}}$, which ignores that surface atoms are shared with neighbouring cells.`,
        2, [...hints, 'Reduce the A : B ratio to the smallest whole numbers.'],
        [`A: $${countTex(A)} = ${x}$.`, `B: $${countTex(B)} = ${y}$.`, `A : B = ${x} : ${y} → ${right}.`],
        [14]),
      right, wrong)
  },
}

/* =====================================================================
   2. Cell geometry: radius ↔ edge, density, atoms per cell from density
   ===================================================================== */
const gGeom: Generator = {
  id: 'l12-cell-geometry', title: 'Unit cell: edge ↔ radius, density', lecture: L, topic: 'Atomic radius & density from unit cells', kind: 'numeric',
  make() {
    const v = R(0, 3)
    if (v <= 1) {
      const cell = pick(['SC', 'BCC', 'FCC'] as const), C = CELL[cell]
      const geoHints = [
        `In ${C.name}, along which line do the atoms touch? Write its length in terms of $a$.`,
        'Count how many radii lie along that line (a whole atom in the middle counts 2r, each end atom r).',
      ]
      if (v === 0) {
        const r = R(110, 200), a = C.k * r
        return {
          ...base(gGeom,
            `A metal crystallizes in a **${C.name}** lattice. Its atomic radius is **${r} pm**. Calculate the unit-cell edge length $a$ in pm.`,
            `In ${C.name} the atoms touch along ${C.line}: $${C.lineTex} = ${C.nr}r = ${C.nr * r}$ pm, so $a = ${tx(a, 4)}$ pm.${cell === 'SC' ? '' : ' Using $a = 2r$ would treat it as simple cubic.'}`,
            1, geoHints,
            [`Touching line: ${C.line}, $${C.lineTex} = ${C.nr}r$.`, `$${C.nr}r = ${C.nr}(${r}) = ${C.nr * r}$ pm.`, `$a = ${tx(a, 4)}$ pm.`],
            [5, 29, 30]),
          kind: 'numeric', answer: a, unit: 'pm', tol: { rel: 0.01 },
          steps: cell === 'SC' ? undefined : [{ prompt: `Length of ${C.line} (= ${C.nr}r) in pm`, answer: C.nr * r, unit: 'pm', tol: { rel: 0.005 } }],
        }
      }
      const aA = round(R(280, 560) / 100, 3), r = aA / C.k
      return {
        ...base(gGeom,
          `X-ray diffraction shows that a metal has a **${C.name}** unit cell with edge length **${aA} Å**. Calculate the atomic radius in **pm**.`,
          `Atoms touch along ${C.line}: $${C.lineTex} = ${C.nr}r$. ${cell === 'SC' ? `$r = a/2 = ${tx(aA / 2, 4)}$ Å` : `$${C.lineTex} = ${tx(cell === 'BCC' ? Math.sqrt(3) * aA : Math.SQRT2 * aA, 4)}$ Å, so $r = ${tx(r, 4)}$ Å`} $= ${tx(r * 100, 4)}$ pm (1 Å = 100 pm).`,
          2, [...geoHints, '1 Å = 100 pm.'],
          [`Touching line: ${C.line} $= ${C.lineTex}$.`, `$r = ${tx(r, 4)}$ Å.`, `$r = ${tx(r * 100, 4)}$ pm.`],
          [24, 25, 26]),
        kind: 'numeric', answer: r * 100, unit: 'pm', tol: { rel: 0.01 },
        steps: [{ prompt: 'Radius in Å', answer: r, unit: 'Å', tol: { rel: 0.01 } }],
      }
    }
    const m = pick(METALS), C = CELL[m.cell]
    const aCm = m.a * 1e-10, V = aCm ** 3, mass = (C.z * m.M) / NA, rho = mass / V
    if (v === 2) {
      return {
        ...base(gGeom,
          `${m.name[0].toUpperCase() + m.name.slice(1)} (${m.el}, $M = ${m.M}$ g/mol) has a **${C.name}** unit cell with $a = ${m.a}$ pm. Calculate its density in g/cm³.`,
          `$\\rho = \\dfrac{ZM}{N_A a^3}$ (general knowledge). For ${C.name}, $Z = ${zWork[m.cell]}$. Mass of one cell $= \\dfrac{${C.z}(${m.M})}{6.022\\times10^{23}} = ${tx(mass)}$ g. $a = ${tx(aCm, 4)}$ cm, $a^3 = ${tx(V)}$ cm³. $\\rho = ${tx(rho)}$ g/cm³.`,
          3,
          ['Density = mass of one cell ÷ volume of one cell.', `How many atoms does a ${C.name} cell hold?`, 'Convert pm to cm (×10⁻¹⁰) before cubing.'],
          [`$Z = ${zWork[m.cell]}$.`, `Mass of cell $= ${C.z}(${m.M})/(6.022\\times10^{23}) = ${tx(mass)}$ g.`, `$a = ${tx(aCm, 4)}$ cm; $a^3 = ${tx(V)}$ cm³.`, `$\\rho = ${tx(mass)}/${tx(V)} = ${tx(rho)}$ g/cm³.`],
          [24, 28]),
        kind: 'numeric', answer: rho, unit: 'g/cm³', tol: { rel: 0.02 },
        steps: [
          { prompt: 'Atoms per unit cell Z', answer: C.z, tol: { abs: 0 } },
          { prompt: 'Volume of one cell in cm³', answer: V, unit: 'cm³', tol: { rel: 0.02 } },
        ],
      }
    }
    const rhoGiven = round(rho, 3), Z = (rhoGiven * NA * V) / m.M
    return {
      ...base(gGeom,
        `${m.name[0].toUpperCase() + m.name.slice(1)} ($M = ${m.M}$ g/mol) has a cubic unit cell with $a = ${m.a}$ pm and a density of ${rhoGiven} g/cm³. How many atoms are in one unit cell? (Then: SC, BCC or FCC?)`,
        `Rearrange $\\rho = \\dfrac{ZM}{N_A a^3}$: $Z = \\dfrac{\\rho N_A a^3}{M} = \\dfrac{${rhoGiven}(6.022\\times10^{23})(${tx(V)})}{${m.M}} = ${tx(Z)} \\approx ${C.z}$, so the cell is **${C.name}** (SC 1, BCC 2, FCC 4).`,
        3,
        ['Rearrange the density formula for Z.', '$a$ in cm: 1 pm = 10⁻¹⁰ cm.'],
        [`$a^3 = (${tx(aCm, 4)})^3 = ${tx(V)}$ cm³.`, `$Z = \\rho N_A a^3/M = ${tx(Z)} \\approx ${C.z}$.`, `${C.z} atoms per cell → ${C.name}.`],
        [5, 14]),
      kind: 'numeric', answer: C.z, tol: { abs: 0.2 },
      steps: [{ prompt: 'Volume of one cell in cm³', answer: V, unit: 'cm³', tol: { rel: 0.02 } }],
    }
  },
}

/* =====================================================================
   3. Bragg equation nλ = 2d sin θ
   ===================================================================== */
const SOURCES = [
  { lam: 154, unit: 'pm', label: 'Cu Kα X-rays (λ = 154 pm)' },
  { lam: 71.1, unit: 'pm', label: 'Mo Kα X-rays (λ = 71.1 pm)' },
  { lam: 1.315, unit: 'Å', label: 'X-rays (λ = 1.315 Å)' },
  { lam: 1.54, unit: 'Å', label: 'X-rays (λ = 1.54 Å)' },
]
const ORD = ['', 'first', 'second', 'third']
const gBragg: Generator = {
  id: 'l12-bragg', title: 'Bragg equation nλ = 2d sin θ', lecture: L, topic: 'X-ray diffraction & Bragg equation', kind: 'numeric',
  make() {
    const v = R(0, 2), n = pick([1, 1, 1, 2, 2, 3]), src = pick(SOURCES), u = src.unit, uT = u === 'Å' ? '\\text{\\AA}' : '\\text{pm}'
    const th = R(80, 600) / 10
    const s = Math.sin(deg(th))
    if (v === 0) {
      const d = (n * src.lam) / (2 * s), dRad = (n * src.lam) / (2 * Math.sin(th))
      return {
        ...base(gBragg,
          `Using ${src.label}, the **${ORD[n]}-order** ($n = ${n}$) Bragg reflection from a crystal appears at $\\theta = ${th}°$. Calculate the interplanar spacing $d$ in ${u}.`,
          `$$d = \\frac{n\\lambda}{2\\sin\\theta} = \\frac{${n}(${src.lam})}{2\\sin ${th}°} = \\frac{${tx(n * src.lam, 4)}}{2(${tx(s, 4)})} = ${tx(d)}\\ ${uT}$$ Calculator in **degrees**: in radians you would get ${tx(Math.abs(dRad))} ${u}, the same slip as slide 23.`,
          2,
          ['Rearrange $n\\lambda = 2d\\sin\\theta$ for $d$.', 'Calculator in degree mode; keep the factor 2.'],
          [`$d = n\\lambda/(2\\sin\\theta)$.`, `$\\sin ${th}° = ${tx(s, 4)}$.`, `$d = ${tx(n * src.lam, 4)}/${tx(2 * s, 4)} = ${tx(d)}$ ${u}.`],
          [22, 23]),
        kind: 'numeric', answer: d, unit: u, tol: { rel: 0.015 },
      }
    }
    const d = round((n * src.lam) / (2 * s), 3)
    if (v === 1) {
      const lam = (2 * d * s) / n
      return {
        ...base(gBragg,
          `Planes in a crystal are **${d} ${u}** apart. The **${ORD[n]}-order** ($n = ${n}$) reflection appears at $\\theta = ${th}°$. What is the X-ray wavelength in ${u}?`,
          `$$\\lambda = \\frac{2d\\sin\\theta}{n} = \\frac{2(${d})(${tx(s, 4)})}{${n}} = ${tx(lam)}\\ ${uT}$$`,
          2,
          ['Solve the Bragg equation for λ.', `Don't forget to divide by the order n = ${n}.`],
          [`$\\lambda = 2d\\sin\\theta/n$.`, `$\\sin ${th}° = ${tx(s, 4)}$.`, `$\\lambda = 2(${d})(${tx(s, 4)})/${n} = ${tx(lam)}$ ${u}.`],
          [22]),
        kind: 'numeric', answer: lam, unit: u, tol: { rel: 0.015 },
      }
    }
    const sinT = (n * src.lam) / (2 * d), theta = (Math.asin(Math.min(1, sinT)) * 180) / Math.PI
    return {
      ...base(gBragg,
        `${src.label[0].toUpperCase() + src.label.slice(1)} are diffracted by planes **${d} ${u}** apart. At what angle $\\theta$ (degrees) does the **${ORD[n]}-order** ($n = ${n}$) reflection appear?`,
        `$$\\sin\\theta = \\frac{n\\lambda}{2d} = \\frac{${n}(${src.lam})}{2(${d})} = ${tx(sinT, 4)} \\Rightarrow \\theta = \\sin^{-1}(${tx(sinT, 4)}) = ${tx(theta, 3)}°$$ Higher orders from the same planes appear at larger angles.`,
        3,
        ['Rearrange for $\\sin\\theta$, then use inverse sine (degree mode).', 'λ and d must be in the same unit.'],
        [`$\\sin\\theta = n\\lambda/(2d) = ${tx(sinT, 4)}$.`, `$\\theta = ${tx(theta, 3)}°$.`],
        [22]),
      kind: 'numeric', answer: theta, unit: '°', tol: { abs: 0.3 },
      steps: [{ prompt: 'sin θ', answer: sinT, tol: { abs: 0.003 } }],
    }
  },
}

/* =====================================================================
   4. Heating curve of water: q = mcΔT + nΔH per segment
   ===================================================================== */
const W = { cIce: 2.108, cWater: 4.184, cSteam: 2.01, Hfus: 6010, Hvap: 40700, M: 18.02 }
const gHeat: Generator = {
  id: 'l12-heating-curve', title: 'Heat along a heating curve (water)', lecture: L, topic: 'Heating curves & phase-change energies', kind: 'numeric',
  make() {
    const sc = R(0, 4), m = R(5, 50)
    const n = m / W.M
    // [startT, startPhase, endT, endPhase]
    let T1: number, T2: number, startIce: boolean, endSteam: boolean
    if (sc === 0) { T1 = -R(5, 40); startIce = true; T2 = R(10, 90); endSteam = false }
    else if (sc === 1) { T1 = 0; startIce = true; T2 = R(10, 90); endSteam = false }
    else if (sc === 2) { T1 = R(10, 60); startIce = false; T2 = R(105, 140); endSteam = true }
    else if (sc === 3) { T1 = -R(5, 30); startIce = true; T2 = R(105, 130); endSteam = true }
    else { T1 = R(15, 80); startIce = false; T2 = 100; endSteam = true }
    const seg: { label: string; tex: string; q: number }[] = []
    if (startIce && T1 < 0) seg.push({ label: `Warm the ice ${degC(T1)} → 0 °C`, tex: `q = mc_{ice}\\Delta T = (${m})(${W.cIce})(${-T1})`, q: m * W.cIce * -T1 })
    if (startIce) seg.push({ label: 'Melt the ice at 0 °C', tex: `q = n\\Delta H_{fus} = (${tx(n, 4)})(6010)`, q: n * W.Hfus })
    const wFrom = startIce ? 0 : T1, wTo = endSteam ? 100 : T2
    if (wTo > wFrom) seg.push({ label: `Warm the water ${wFrom} → ${wTo} °C`, tex: `q = mc_{water}\\Delta T = (${m})(${W.cWater})(${wTo - wFrom})`, q: m * W.cWater * (wTo - wFrom) })
    if (endSteam) seg.push({ label: 'Boil the water at 100 °C', tex: `q = n\\Delta H_{vap} = (${tx(n, 4)})(40700)`, q: n * W.Hvap })
    if (endSteam && T2 > 100) seg.push({ label: `Warm the steam 100 → ${T2} °C`, tex: `q = mc_{steam}\\Delta T = (${m})(${W.cSteam})(${T2 - 100})`, q: m * W.cSteam * (T2 - 100) })
    const total = seg.reduce((t, s) => t + s.q, 0) / 1000
    // Largest single step (not always the melting plateau: warming 50 g of water by 90 °C beats melting it).
    const big = seg.reduce((a, s) => (s.q > a.q ? s : a), seg[0])
    const startTxt = startIce ? `ice at ${degC(T1)}` : `liquid water at ${degC(T1)}`
    const endTxt = endSteam ? (T2 > 100 ? `steam at ${T2} °C` : 'steam at 100 °C') : `liquid water at ${T2} °C`
    const heatsUsed = seg.some((s) => s.tex.includes('c_{ice}'))
    const data = [
      heatsUsed ? `$c_{ice} = ${W.cIce}$ (slide 43)` : '',
      seg.some((s) => s.tex.includes('c_{water}')) ? `$c_{water} = ${W.cWater}$` : '',
      seg.some((s) => s.tex.includes('c_{steam}')) ? `$c_{steam} = ${W.cSteam}$` : '',
    ].filter(Boolean).join(', ')
    const dH = [startIce ? '$\\Delta H_{fus} = 6.010$ kJ/mol' : '', endSteam ? '$\\Delta H_{vap} = 40.7$ kJ/mol' : ''].filter(Boolean).join(', ')
    return {
      ...base(gHeat,
        `How much heat (in **kJ**) is needed to convert **${m}.0 g** of ${startTxt} to ${endTxt}? Specific heat (J g⁻¹ K⁻¹): ${data}. ${dH}, $M(\\text{H}_2\\text{O}) = 18.02$ g/mol.`,
        `Split the heating curve into segments (sloped: $q = mc\\Delta T$; flat: $q = n\\Delta H$), with $n = ${m}/18.02 = ${tx(n, 4)}$ mol:\n\n${seg.map((s, i) => `${i + 1}. ${s.label}: $${s.tex} = ${tx(s.q, 4)}$ J`).join('\n')}\n\nTotal $= ${tx(total * 1000, 4)}$ J $=$ **${tx(total, 3)} kJ**.${endSteam ? ' The boiling plateau dominates: ΔH_vap is much larger than the other steps.' : ` The largest single step here is: ${big.label.charAt(0).toLowerCase() + big.label.slice(1)}.`} (Only c(ice) and ΔH_fus come from the slides; c(water), c(steam) and ΔH_vap are general-knowledge values.)`,
        sc === 1 || sc === 4 ? 2 : 3,
        ['Sketch the heating curve from the start to the end temperature. Which sloped and which flat segments do you pass?', 'Sloped segment: $q = mc\\Delta T$ with that phase\'s c. Plateau: $q = n\\Delta H$ with n in mol.', 'Convert ΔH from kJ/mol to J/mol before adding, then convert the total to kJ.'],
        [...seg.map((s) => `${s.label}: $${s.tex} = ${tx(s.q, 4)}$ J.`), `Total $= ${tx(total, 3)}$ kJ.`],
        [41, 43, 44]),
      kind: 'numeric', answer: total, unit: 'kJ', tol: { rel: 0.02 },
      steps: seg.map((s) => ({ prompt: `${s.label} (J)`, answer: s.q, unit: 'J', tol: { rel: 0.02 } })),
    }
  },
}

/* =====================================================================
   5. State from a phase diagram (water, CO₂)
   ===================================================================== */
const STATES = ['Solid', 'Liquid', 'Gas', 'Supercritical fluid', 'Solid, liquid and gas in equilibrium']
type Case = { sub: string; T: number; P: string; ans: number; why: string; gk?: boolean }
function phaseCase(): Case {
  const k = R(0, 9)
  switch (k) {
    case 0: return { sub: 'water', T: -R(5, 40), P: '760 torr', ans: 0, why: 'At 760 torr water melts at 0 °C (line BC), so below 0 °C it is **solid**.' }
    case 1: return { sub: 'water', T: R(5, 95), P: '760 torr', ans: 1, why: 'At 760 torr water is liquid between 0 °C (BC) and 100 °C (point E on BD): **liquid**.' }
    case 2: return { sub: 'water', T: R(105, 200), P: '760 torr', ans: 2, why: 'Above the normal b.p. (100 °C, point E) at 760 torr: **gas**.' }
    case 3: return { sub: 'water', T: R(5, 70), P: '330 torr', ans: 1, why: 'At 330 torr water boils at 78 °C (slide 48 graph). Between 0 and 78 °C it is **liquid**.' }
    case 4: return { sub: 'water', T: R(85, 150), P: '330 torr', ans: 2, why: 'At 330 torr water boils at 78 °C, so above 78 °C it is **gas**.' }
    case 5: return { sub: 'water', T: R(-5, 60), P: '1.0 torr', ans: 2, why: '1.0 torr is below the triple-point pressure (4.58 torr) and below the vapor pressure of ice at −10 °C (2.15 torr, point F). The point lies under curves AB/BD: **gas** (ice would sublime).' }
    case 6: return { sub: 'water', T: 0.01, P: '4.58 torr', ans: 4, why: 'This is point B, the **triple point** of water: solid, liquid and gas in equilibrium.' }
    case 7: return { sub: 'CO₂', T: -R(90, 120), P: '1 atm', ans: 0, why: 'At 1 atm CO₂ sublimes at −78 °C; below that it is **solid** (dry ice).' }
    case 8: return { sub: 'CO₂', T: R(-60, 25), P: '1 atm', ans: 2, why: 'At 1 atm (below the 5.2 atm triple point) liquid CO₂ cannot exist; above −78 °C it is **gas**.' }
    default: return pick<Case>([
      { sub: 'CO₂', T: R(35, 60), P: `${R(80, 150)} atm`, ans: 3, gk: true, why: 'Above the critical point of CO₂ (about 31 °C, 73 atm, general knowledge): **supercritical fluid**.' },
      { sub: 'water', T: R(400, 500), P: `${R(250, 320)} atm`, ans: 3, gk: true, why: 'Above the critical point of water (about 374 °C, 218 atm, general knowledge): **supercritical fluid**.' },
      { sub: 'CO₂', T: -57, P: '5.2 atm', ans: 4, why: 'This is the **triple point** of CO₂ (slide 51): all three phases in equilibrium.' },
    ])
  }
}
const gPhase: Generator = {
  id: 'l12-phase-state', title: 'State from a phase diagram', lecture: L, topic: 'Phase diagrams & supercritical fluids', kind: 'mcq',
  make() {
    const c = phaseCase()
    const water = c.sub === 'water'
    const ref = water
      ? 'Water (slides 48–49): triple point B = 0.01 °C, 4.58 torr; normal m.p. 0 °C and normal b.p. 100 °C at 760 torr; b.p. 78 °C at 330 torr; ice vapor pressure 2.15 torr at −10 °C.'
      : 'CO₂ (slide 51): triple point −57 °C, 5.2 atm; sublimes at −78 °C at 1 atm; solid–liquid line slants right.'
    const b = base(gPhase,
      `Using the phase diagram of **${c.sub}**, what is present at **${degC(c.T)} and ${c.P}**?\n\n${ref}`,
      `${c.why}${c.gk ? ' (The critical-point values are general knowledge; the slides do not label them.)' : ''}`,
      c.ans >= 3 ? 2 : 1,
      ['Locate the point: temperature on the x axis, pressure on the y axis.', 'Compare with the boundary points you know at that pressure (melting, boiling or sublimation temperature).'],
      [`Point: (${degC(c.T)}, ${c.P}).`, c.why],
      water ? [48, 49, 53] : [51, 52])
    return { ...b, kind: 'mcq', options: STATES, answer: [c.ans] }
  },
}

/* =====================================================================
   6. Packing efficiency = V(spheres in the cell) / V(cube)
   Not on the slides, but asked in the UAS (and the paper gives V = 4/3 πr³).
   Two-particle solids have no shortcut %: count each particle, find a from the touching line, divide.
   ===================================================================== */
type Lat = {
  f: string; type: string
  /** what sits where, in the UAS's wording */
  where: string; whereId: string
  nM: number; nX: number; countTex: string
  /** a from the radii, and the line along which the particles touch */
  a: (rM: number, rX: number) => number; aTex: string; touch: string
  rM: number; rX: number; M: string; X: string
}
const rock = (f: string, M: string, X: string, rM: number, rX: number): Lat => ({
  f, type: 'rock-salt (NaCl) type', M, X, rM, rX, nM: 4, nX: 4,
  where: `${X} ions sit on every corner and every face centre; ${M} ions sit on every edge midpoint and at the body centre`,
  whereId: `ion ${X} di semua titik sudut dan pusat muka; ion ${M} di semua tengah rusuk dan pusat badan`,
  countTex: `${X}: 8\\times\\tfrac18 + 6\\times\\tfrac12 = 4;\\quad ${M}: 12\\times\\tfrac14 + 1 = 4`,
  a: (m, x) => 2 * (m + x), aTex: 'a = 2(r_M + r_X)', touch: 'along an edge (corner X – edge-midpoint M – corner X)',
})
const csc = (f: string, M: string, X: string, rM: number, rX: number): Lat => ({
  f, type: 'CsCl type', M, X, rM, rX, nM: 1, nX: 1,
  where: `${X} ions sit on every corner; one ${M} ion sits at the body centre`,
  whereId: `ion ${X} di semua titik sudut; satu ion ${M} di pusat badan`,
  countTex: `${X}: 8\\times\\tfrac18 = 1;\\quad ${M}: 1`,
  a: (m, x) => (2 * (m + x)) / Math.sqrt(3), aTex: '\\sqrt3\\,a = 2(r_M + r_X)', touch: 'along the body diagonal (corner – centre – corner)',
})
const fluor = (f: string, M: string, X: string, rM: number, rX: number): Lat => ({
  f, type: 'fluorite (CaF₂) type', M, X, rM, rX, nM: 4, nX: 8,
  where: `${M} ions sit on every corner and face centre; one ${X} ion sits at the centre of each of the 8 small cubes (⅛ of the cell)`,
  whereId: `ion ${M} di semua titik sudut dan pusat muka; satu ion ${X} di pusat tiap 8 kubus kecil (⅛ sel)`,
  countTex: `${M}: 8\\times\\tfrac18 + 6\\times\\tfrac12 = 4;\\quad ${X}: 8\\times 1 = 8`,
  a: (m, x) => (4 * (m + x)) / Math.sqrt(3), aTex: '\\tfrac{\\sqrt3}{4}a = r_M + r_X', touch: 'along a quarter of the body diagonal (corner M – X in the small cube)',
})
const reo3 = (f: string, M: string, X: string, rM: number, rX: number): Lat => ({
  f, type: 'anti-ReO₃ type (like UAS 2025 session 2)', M, X, rM, rX, nM: 3, nX: 1,
  where: `${X} ions sit on every corner; ${M} ions sit on every edge midpoint`,
  whereId: `ion ${X} di semua titik sudut; ion ${M} di semua tengah rusuk`,
  countTex: `${X}: 8\\times\\tfrac18 = 1;\\quad ${M}: 12\\times\\tfrac14 = 3`,
  a: (m, x) => 2 * (m + x), aTex: 'a = 2(r_M + r_X)', touch: 'along an edge (corner X – edge-midpoint M – corner X)',
})
/** Ionic radii in pm (general knowledge, Shannon-type values for the coordination in each lattice). */
const LATS: Lat[] = [
  rock('NaCl', 'Na⁺', 'Cl⁻', 102, 181), rock('KCl', 'K⁺', 'Cl⁻', 138, 181), rock('MgO', 'Mg²⁺', 'O²⁻', 72, 140),
  rock('LiF', 'Li⁺', 'F⁻', 76, 133), rock('CaO', 'Ca²⁺', 'O²⁻', 100, 140), rock('KBr', 'K⁺', 'Br⁻', 138, 196),
  csc('CsCl', 'Cs⁺', 'Cl⁻', 174, 181), csc('CsBr', 'Cs⁺', 'Br⁻', 174, 196), csc('CsI', 'Cs⁺', 'I⁻', 174, 220),
  fluor('CaF₂', 'Ca²⁺', 'F⁻', 112, 131), fluor('SrF₂', 'Sr²⁺', 'F⁻', 126, 131), fluor('BaF₂', 'Ba²⁺', 'F⁻', 142, 131),
  reo3('Cu₃N', 'Cu⁺', 'N³⁻', 77, 146),
]
const PACK_PCT: Record<Cell, number> = { SC: 52.4, BCC: 68.0, FCC: 74.0 }
const sphere = (r: number) => (4 / 3) * Math.PI * r ** 3
const gPack: Generator = {
  id: 'l12-packing', title: 'Packing efficiency (one or two kinds of particle)', lecture: L, topic: 'Close packing of spheres', kind: 'numeric',
  make() {
    const PACK_HINT = 'Packing efficiency $= \\dfrac{\\text{volume of all spheres in one cell}}{\\text{volume of the cube}} \\times 100\\%$, with $V = \\tfrac43\\pi r^3$ for each sphere.'
    if (R(0, 3) === 0) {
      // one kind of atom: metal cell
      const m = pick(METALS), C = CELL[m.cell], r = m.a / C.k, Vs = C.z * sphere(r), Vc = m.a ** 3, pct = (100 * Vs) / Vc
      return {
        ...base(gPack,
          `${m.name[0].toUpperCase() + m.name.slice(1)} crystallises in a **${C.name}** cell with atomic radius $r = ${tx(r, 4)}$ pm. What percentage of the cell volume is filled by atoms (packing efficiency)?`,
          `Atoms per cell: $Z = ${zWork[m.cell]}$. The atoms touch along ${C.line}: $${C.lineTex} = ${C.nr}r$, so $a = ${tx(C.k, 4)}r = ${tx(m.a, 4)}$ pm. Spheres: $${C.z}\\times\\tfrac43\\pi(${tx(r, 4)})^3 = ${tx(Vs, 4)}$ pm³; cube: $a^3 = ${tx(Vc, 4)}$ pm³. Packing $= ${tx(pct, 3)}\\%$ (the familiar ${PACK_PCT[m.cell]}% for ${m.cell}; it doesn't depend on r). Packing efficiency is general knowledge, not on the slides, but it was asked in the UAS.`,
          2,
          [PACK_HINT, `How many atoms does a ${C.name} cell hold, and along which line do they touch?`],
          [`$Z = ${zWork[m.cell]}$.`, `$${C.lineTex} = ${C.nr}r \\Rightarrow a = ${tx(m.a, 4)}$ pm.`, `$V_{spheres} = ${tx(Vs, 4)}$ pm³, $V_{cube} = ${tx(Vc, 4)}$ pm³.`, `Packing $= ${tx(pct, 3)}\\%$.`],
          [5, 14]),
        kind: 'numeric', answer: pct, unit: '%', tol: { abs: 1 },
        steps: [{ prompt: 'Atoms per unit cell Z', answer: C.z, tol: { abs: 0 } }, { prompt: 'Edge length a (pm)', answer: m.a, unit: 'pm', tol: { rel: 0.01 } }],
      }
    }
    // two kinds of particle: no shortcut, V(spheres)/V(cube)
    const t = pick(LATS), a = t.a(t.rM, t.rX)
    const VM = t.nM * sphere(t.rM), VX = t.nX * sphere(t.rX), Vc = a ** 3, pct = (100 * (VM + VX)) / Vc
    return {
      ...base(gPack,
        `A cubic ionic solid (${t.f}) has this cell: ${t.where}. Radii: $r(\\text{${t.M}}) = ${t.rM}$ pm, $r(\\text{${t.X}}) = ${t.rX}$ pm, and the cation and anion touch ${t.touch}. Calculate the **packing efficiency** (% of the cell volume filled by ions).`,
        `This is the ${t.type}. With two different particles there is no ready-made percentage: count each, find $a$, then divide volumes.\n\n1. Count: $${t.countTex}$, i.e. ${t.f}.\n2. Edge: the ions touch ${t.touch}, so $${t.aTex}$ → $a = ${tx(a, 4)}$ pm.\n3. Spheres: $${t.nM}\\times\\tfrac43\\pi(${t.rM})^3 + ${t.nX}\\times\\tfrac43\\pi(${t.rX})^3 = ${tx(VM, 4)} + ${tx(VX, 4)} = ${tx(VM + VX, 4)}$ pm³.\n4. Cube: $a^3 = ${tx(Vc, 4)}$ pm³.\n5. Packing $= ${tx(VM + VX, 4)}/${tx(Vc, 4)} = ${tx(pct, 3)}\\%$.\n\nThe kisi-kisi warns that the UAS solid has two different particles, so the slide-style shortcut won't work: always do $\\Sigma V_{sphere}/V_{cube}$. (Packing efficiency and the radii are general knowledge, not from the slides.)`,
        3,
        [PACK_HINT, 'Count each kind of ion with the corner ⅛, edge ¼, face ½, body 1 rule.', `Find $a$ from the line where the ions touch: ${t.touch}.`],
        [`Count: $${t.countTex}$.`, `$${t.aTex}$ → $a = ${tx(a, 4)}$ pm.`, `$V_{spheres} = ${tx(VM + VX, 4)}$ pm³.`, `$V_{cube} = ${tx(Vc, 4)}$ pm³.`, `Packing $= ${tx(pct, 3)}\\%$.`],
        [10, 13, 14]),
      kind: 'numeric', answer: pct, unit: '%', tol: { abs: 1 },
      steps: [
        { prompt: `Number of ${t.M} per cell`, answer: t.nM, tol: { abs: 0 } },
        { prompt: `Number of ${t.X} per cell`, answer: t.nX, tol: { abs: 0 } },
        { prompt: 'Edge length a (pm)', answer: a, unit: 'pm', tol: { rel: 0.01 } },
      ],
    }
  },
}

/* =====================================================================
   7. Clausius–Clapeyron: ln(P₂/P₁) = (ΔH_vap/R)(1/T₁ − 1/T₂)
   Not on the slides, but given on the UAS formula sheet and asked every session.
   ===================================================================== */
const LIQ: { name: string; f: string; Hvap: number; bp: number }[] = [
  { name: 'water', f: 'H₂O', Hvap: 40.7, bp: 100.0 },
  { name: 'ethanol', f: 'C₂H₅OH', Hvap: 38.6, bp: 78.4 },
  { name: 'propane', f: 'C₃H₈', Hvap: 19.1, bp: -42.1 },
  { name: 'benzene', f: 'C₆H₆', Hvap: 30.8, bp: 80.1 },
  { name: 'methanol', f: 'CH₃OH', Hvap: 35.3, bp: 64.7 },
  { name: 'acetone', f: 'CH₃COCH₃', Hvap: 29.1, bp: 56.1 },
  { name: 'diethyl ether', f: '(C₂H₅)₂O', Hvap: 26.5, bp: 34.6 },
]
const RJ = 8.314
const CC = '\\ln\\dfrac{P_2}{P_1} = \\dfrac{\\Delta H_{vap}}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)'
const gCC: Generator = {
  id: 'l12-clausius', title: 'Clausius–Clapeyron: b.p. ↔ vapor pressure', lecture: L, topic: 'Vapor pressure of solids & boiling point', kind: 'numeric',
  make() {
    const l = pick(LIQ), T1 = l.bp + 273.15, H = l.Hvap * 1000
    const data = `$\\Delta H_{vap} = ${l.Hvap}$ kJ/mol, normal boiling point ${degC(l.bp)}, $R = 8.314$ J mol⁻¹ K⁻¹`
    const gk = ' (Clausius–Clapeyron is not on the slides; the UAS prints it on the formula sheet. ΔH_vap values are general knowledge.)'
    const v = R(0, 2)
    if (v === 0) {
      // boiling point at another pressure
      const P2 = pick([0.1, 0.2, 0.3, 0.5, 2, 3, 5]), lnR = Math.log(P2), invT2 = 1 / T1 - (RJ * lnR) / H, T2 = 1 / invT2, t2 = T2 - 273.15
      return {
        ...base(gCC,
          `${l.name[0].toUpperCase() + l.name.slice(1)} (${l.f}): ${data}. Assuming ΔH_vap doesn't change with temperature, find the boiling point (in °C) when the external pressure is **${P2} atm**.`,
          `At the normal boiling point the vapor pressure is $P_1 = 1$ atm at $T_1 = ${tx(T1, 5)}$ K. Boiling at ${P2} atm means $P_2 = ${P2}$ atm.\n$$${CC}$$\n$\\ln(${P2}/1) = ${tx(lnR, 4)}$. Solve for $1/T_2$: $\\dfrac{1}{T_2} = \\dfrac{1}{T_1} - \\dfrac{R\\ln(P_2/P_1)}{\\Delta H_{vap}} = ${tx(1 / T1, 4)} - \\dfrac{8.314(${tx(lnR, 4)})}{${H}} = ${tx(invT2, 4)}$ K⁻¹, so $T_2 = ${tx(T2, 4)}$ K $= ${tx(t2, 3)}$ °C. ${P2 < 1 ? 'Lower pressure → lower boiling point.' : 'Higher pressure → higher boiling point.'} Watch the sign: the UAS 2025 answer key got it backwards.${gk}`,
          3,
          ['At the normal boiling point the vapor pressure equals 1 atm. That is your $(P_1, T_1)$.', 'Use kelvin, and ΔH in J/mol so it matches R = 8.314.', `Sanity check: ${P2 < 1 ? 'less' : 'more'} pressure means the liquid boils at a ${P2 < 1 ? 'lower' : 'higher'} temperature.`],
          [`$P_1 = 1$ atm, $T_1 = ${tx(T1, 5)}$ K; $P_2 = ${P2}$ atm.`, `$\\ln(P_2/P_1) = ${tx(lnR, 4)}$.`, `$1/T_2 = ${tx(invT2, 4)}$ K⁻¹.`, `$T_2 = ${tx(T2, 4)}$ K $= ${tx(t2, 3)}$ °C.`]),
        kind: 'numeric', answer: t2, unit: '°C', tol: { abs: 1 },
        steps: [
          { prompt: 'T₁ in kelvin', answer: T1, unit: 'K', tol: { abs: 0.6 } },
          { prompt: 'ln(P₂/P₁)', answer: lnR, tol: { abs: 0.01 } },
          { prompt: 'T₂ in kelvin', answer: T2, unit: 'K', tol: { abs: 1 } },
        ],
      }
    }
    if (v === 1) {
      // vapor pressure at another temperature
      const t2 = Math.round(l.bp + pick([-40, -30, -20, -10, 10, 20])), T2 = t2 + 273.15
      const lnR = (H / RJ) * (1 / T1 - 1 / T2), P2 = Math.exp(lnR)
      return {
        ...base(gCC,
          `${l.name[0].toUpperCase() + l.name.slice(1)} (${l.f}): ${data}. Estimate its vapor pressure (in atm) at **${degC(t2)}**.`,
          `Known point: $P_1 = 1$ atm at $T_1 = ${tx(T1, 5)}$ K (normal b.p.). Wanted: $P_2$ at $T_2 = ${tx(T2, 5)}$ K.\n$$${CC}$$\n$\\ln\\dfrac{P_2}{1} = \\dfrac{${H}}{8.314}\\left(${tx(1 / T1, 4)} - ${tx(1 / T2, 4)}\\right) = ${tx(lnR, 4)}$, so $P_2 = e^{${tx(lnR, 4)}} = ${tx(P2, 3)}$ atm. ${t2 < l.bp ? 'Below the normal b.p. the vapor pressure is under 1 atm.' : 'Above the normal b.p. the vapor pressure exceeds 1 atm.'}${gk}`,
          2,
          ['The normal boiling point is where the vapor pressure is exactly 1 atm.', 'Convert both temperatures to kelvin and ΔH to J/mol, then take e^(…) at the end.'],
          [`$T_1 = ${tx(T1, 5)}$ K, $T_2 = ${tx(T2, 5)}$ K.`, `$\\ln(P_2/1) = ${tx(lnR, 4)}$.`, `$P_2 = ${tx(P2, 3)}$ atm.`]),
        kind: 'numeric', answer: P2, unit: 'atm', tol: { rel: 0.03 },
        steps: [{ prompt: 'ln(P₂/P₁)', answer: lnR, tol: { abs: 0.02 } }],
      }
    }
    // ΔH_vap from two points
    const t2 = Math.round(l.bp - pick([20, 30, 40])), T2 = t2 + 273.15, P2 = round(Math.exp((H / RJ) * (1 / T1 - 1 / T2)), 3)
    const lnR = Math.log(P2), Hc = (RJ * lnR) / (1 / T1 - 1 / T2) / 1000
    return {
      ...base(gCC,
        `The vapor pressure of ${l.name} (${l.f}) is **1.00 atm at ${degC(l.bp)}** and **${P2} atm at ${degC(t2)}**. Calculate $\\Delta H_{vap}$ in kJ/mol ($R = 8.314$ J mol⁻¹ K⁻¹).`,
        `Take $P_1 = 1.00$ atm, $T_1 = ${tx(T1, 5)}$ K and $P_2 = ${P2}$ atm, $T_2 = ${tx(T2, 5)}$ K.\n$$\\Delta H_{vap} = \\frac{R\\ln(P_2/P_1)}{1/T_1 - 1/T_2} = \\frac{8.314(${tx(lnR, 4)})}{${tx(1 / T1 - 1 / T2, 4)}} = ${tx(Hc * 1000, 4)}\\ \\text{J/mol} = ${tx(Hc, 3)}\\ \\text{kJ/mol}$$${gk}`,
        3,
        ['Rearrange Clausius–Clapeyron for ΔH_vap.', 'Both ln(P₂/P₁) and (1/T₁ − 1/T₂) are negative here, so ΔH comes out positive.'],
        [`$\\ln(P_2/P_1) = ${tx(lnR, 4)}$.`, `$1/T_1 - 1/T_2 = ${tx(1 / T1 - 1 / T2, 4)}$ K⁻¹.`, `$\\Delta H_{vap} = ${tx(Hc, 3)}$ kJ/mol.`]),
      kind: 'numeric', answer: Hc, unit: 'kJ/mol', tol: { rel: 0.03 },
      steps: [{ prompt: 'ln(P₂/P₁)', answer: lnR, tol: { abs: 0.01 } }],
    }
  },
}

export const generators: Generator[] = [gCount, gGeom, gBragg, gHeat, gPhase, gPack, gCC]
