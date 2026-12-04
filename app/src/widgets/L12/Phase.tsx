// L12 'phase': phase diagrams (water, CO₂; L12 s47–s53) and heating/cooling curves with q = m·c·ΔT / n·ΔH (s41–s44).
import { useId, useMemo, useRef, useState, type PointerEvent as RPE } from 'react'
import type { Mode, WidgetProps } from '../../types'
import { Feedback, NumInput, SlideRef, Step, Tex, Verdict, Workbench, parseNum, recordAttempt, useMode, type Note, type StepStatus } from '../../lib/kit'
import './phase.css'

/* ===================== ENGINE START (phase diagram) ===================== */
type Pt = [number, number]
type Bulk = 's' | 'l' | 'g' | 'sc'
type St = Bulk | 'sl' | 'lg' | 'sg' | 'tp' | 'cp'
type SubId = 'h2o' | 'co2'

/** Monotone cubic (Fritsch–Carlson) interpolant through (xs, ys); linear beyond the ends. */
function monotone(xs: number[], ys: number[]) {
  const n = xs.length, d: number[] = [], m: number[] = new Array(n).fill(0)
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]))
  m[0] = d[0]; m[n - 1] = d[n - 2]
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue }
    const a = m[i] / d[i], b = m[i + 1] / d[i], h = a * a + b * b
    if (h > 9) { const t = 3 / Math.sqrt(h); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i] }
  }
  return (x: number) => {
    if (x <= xs[0]) return ys[0] + m[0] * (x - xs[0])
    if (x >= xs[n - 1]) return ys[n - 1] + m[n - 1] * (x - xs[n - 1])
    let i = 0
    while (x > xs[i + 1]) i++
    const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1]
  }
}
/** Piecewise-linear map through anchors [physical, schematic] (sorted). Index 0 → 1 maps phys → schematic. */
function pwl(map: Pt[], x: number, from: 0 | 1 = 0) {
  const to = from === 0 ? 1 : 0
  let i = 0
  while (i < map.length - 2 && x > map[i + 1][from]) i++
  const a = map[i], b = map[i + 1]
  return a[to] + ((x - a[from]) / (b[from] - a[from])) * (b[to] - a[to])
}

interface Sub {
  id: SubId; name: string; pUnit: 'torr' | 'atm'
  /** axis anchors: [physical, schematic 0..1]; the diagram is schematic (not to scale), like the slides */
  T: Pt[]; P: Pt[]
  /** boundary curves as physical (T °C, P) points */
  subl: Pt[]; vap: Pt[]; meltTop: Pt
  tp: Pt; cp: Pt
  ticksT: number[]; ticksP: number[]
}
const SUBS: Record<SubId, Sub> = {
  h2o: {
    id: 'h2o', name: 'Water', pUnit: 'torr',
    T: [[-40, 0], [-20, 0.10], [-10, 0.17], [0, 0.27], [0.01, 0.30], [78, 0.55], [100, 0.66], [374, 0.92], [420, 1]],
    P: [[0, 0], [2.15, 0.12], [4.58, 0.24], [330, 0.44], [760, 0.60], [165680, 0.92], [190000, 1]],
    // A…B: vapor pressure of ice (−10 °C, 2.15 torr = F, s48); B…D: vapor pressure of liquid (78 °C 330 torr, 100 °C 760 torr = E)
    subl: [[-40, 0.1], [-20, 0.78], [-10, 2.15], [0.01, 4.58]],
    vap: [[0.01, 4.58], [78, 330], [100, 760], [374, 165680]],
    // BC passes through the normal melting point (0 °C, 760 torr) and leans left
    meltTop: [-2.2, 190000],
    tp: [0.01, 4.58], cp: [374, 165680],
    ticksT: [-10, 0, 0.01, 78, 100, 374], ticksP: [2.15, 4.58, 330, 760, 165680],
  },
  co2: {
    id: 'co2', name: 'CO₂', pUnit: 'atm',
    T: [[-100, 0], [-78, 0.14], [-57, 0.40], [-40, 0.56], [31, 0.86], [60, 1]],
    P: [[0, 0], [1, 0.06], [5.2, 0.27], [10, 0.40], [73, 0.86], [100, 1]],
    subl: [[-100, 0.13], [-78, 1], [-57, 5.2]],
    vap: [[-57, 5.2], [-40, 10], [0, 34.9], [31, 73]],
    meltTop: [-55, 100],
    tp: [-57, 5.2], cp: [31, 73],
    ticksT: [-78, -57, 31], ticksP: [1, 5.2, 10, 73],
  },
}

interface Eng {
  sub: Sub
  u: (T: number) => number; v: (P: number) => number; T: (u: number) => number; P: (v: number) => number
  sublF: (u: number) => number; vapF: (u: number) => number; meltU: (v: number) => number
  tp: Pt; cp: Pt; meltTopUV: Pt
  sublPts: Pt[]; vapPts: Pt[]
  bulk: (u: number, v: number) => Bulk
  classify: (u: number, v: number) => St
}
function segDist(p: Pt, a: Pt, b: Pt) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy
  const t = L === 0 ? 0 : Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L))
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)
}
const polyDist = (p: Pt, pts: Pt[]) => pts.slice(1).reduce((m, b, i) => Math.min(m, segDist(p, pts[i], b)), Infinity)

function build(s: Sub): Eng {
  const u = (T: number) => pwl(s.T, T), v = (P: number) => pwl(s.P, P)
  const T = (x: number) => pwl(s.T, x, 1), P = (y: number) => pwl(s.P, y, 1)
  const toUV = (p: Pt): Pt => [u(p[0]), v(p[1])]
  const su = s.subl.map(toUV), va = s.vap.map(toUV)
  const sublF = monotone(su.map((p) => p[0]), su.map((p) => p[1]))
  const vapF = monotone(va.map((p) => p[0]), va.map((p) => p[1]))
  const tp = toUV(s.tp), cp = toUV(s.cp), mt = toUV(s.meltTop)
  const meltU = (y: number) => tp[0] + ((y - tp[1]) / (mt[1] - tp[1])) * (mt[0] - tp[0])
  const N = 120
  const sublPts: Pt[] = Array.from({ length: N + 1 }, (_, i) => { const x = su[0][0] + (i / N) * (tp[0] - su[0][0]); return [x, sublF(x)] })
  const vapPts: Pt[] = Array.from({ length: N + 1 }, (_, i) => { const x = tp[0] + (i / N) * (cp[0] - tp[0]); return [x, vapF(x)] })
  const meltPts: Pt[] = [tp, [meltU(1), 1]]
  const bulk = (x: number, y: number): Bulk => {
    if (y < tp[1]) return x < tp[0] && y > sublF(x) ? 's' : 'g'
    if (x < meltU(y)) return 's'
    if (x >= cp[0]) return y >= cp[1] ? 'sc' : 'g'
    if (x <= tp[0]) return 'l'
    return y > vapF(x) ? 'l' : 'g'
  }
  const classify = (x: number, y: number): St => {
    const p: Pt = [x, y]
    if (Math.hypot(x - tp[0], y - tp[1]) < 0.022) return 'tp'
    if (Math.hypot(x - cp[0], y - cp[1]) < 0.022) return 'cp'
    const tol = 0.012
    if (polyDist(p, meltPts) < tol) return 'sl'
    if (polyDist(p, vapPts) < tol) return 'lg'
    if (polyDist(p, sublPts) < tol) return 'sg'
    return bulk(x, y)
  }
  return { sub: s, u, v, T, P, sublF, vapF, meltU, tp, cp, meltTopUV: [meltU(1), 1], sublPts, vapPts, bulk, classify }
}
const ENG: Record<SubId, Eng> = { h2o: build(SUBS.h2o), co2: build(SUBS.co2) }

const TRANS: Record<string, string> = { sl: 'melting', ls: 'freezing', lg: 'vaporization (boiling)', gl: 'condensation', sg: 'sublimation', gs: 'deposition', gsc: 'gas → supercritical fluid (no sharp transition)', lsc: 'liquid → supercritical fluid (no sharp transition)', scg: 'supercritical fluid → gas (no sharp transition)', scl: 'supercritical fluid → liquid (no sharp transition)' }
/** Transitions met along a straight path in (T, P), in order. */
function pathTransitions(e: Eng, a: Pt, b: Pt): string[] {
  const A: Pt = [e.u(a[0]), e.v(a[1])], B: Pt = [e.u(b[0]), e.v(b[1])]
  const out: string[] = []
  let prev = e.bulk(A[0], A[1])
  for (let i = 1; i <= 400; i++) {
    const t = i / 400, cur = e.bulk(A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1]))
    if (cur !== prev) { out.push(TRANS[prev + cur] ?? `${prev}→${cur}`); prev = cur }
  }
  return out
}

/* ---------- quiz bank ---------- */
interface PtQ { kind: 'pt'; id: string; sub: SubId; T: number; P: number; ans: St; slide?: number; why: string; hint: string; traps?: Partial<Record<St, string>> }
interface PathQ { kind: 'path'; id: string; sub: SubId; from: Pt; to: Pt; text: string; opts: string[]; ans: string[]; slide?: number; why: string; hint: string }
type QItem = PtQ | PathQ

const NORM_BP = 'At 760 torr water boils at 100 °C (point E, s48)'
const PT_QS: PtQ[] = [
  { kind: 'pt', id: 'w89', sub: 'h2o', T: 89, P: 760, ans: 'l', slide: 53,
    why: `${NORM_BP}. 89 °C is below the normal boiling point, so at 760 torr the point lies **above** curve BD: liquid (s53, answer B).`,
    hint: 'Go along the 760 torr line. Where does it cross the liquid–vapor curve BD?',
    traps: { g: '89 °C is hot, but gas needs T above the boiling point at this pressure. At 760 torr that is 100 °C.', lg: 'Liquid ⇌ gas equilibrium at 760 torr happens only at 100 °C, exactly on BD.' } },
  { kind: 'pt', id: 'wm10hi', sub: 'h2o', T: -10, P: 760, ans: 's',
    why: 'Left of the melting line BC (which crosses 760 torr at 0 °C) and above AB: ice.',
    hint: 'At 760 torr water melts at 0 °C. Is −10 °C above or below that?',
    traps: { l: 'At 1 atm water freezes at 0 °C; −10 °C is colder, so it is left of BC: solid.' } },
  { kind: 'pt', id: 'wm10lo', sub: 'h2o', T: -10, P: 1, ans: 'g',
    why: 'At −10 °C the vapor pressure of ice is 2.15 torr (point F, s48). At only 1 torr the point is **below** curve AB, so ice sublimes: gas.',
    hint: 'Compare 1 torr with the vapor pressure of ice at −10 °C (point F).',
    traps: { s: 'Below the sublimation curve AB the pressure is lower than the vapor pressure of ice: the stable phase is vapor. Cold is not enough for solid.' } },
  { kind: 'pt', id: 'wB', sub: 'h2o', T: 0.01, P: 4.58, ans: 'tp', slide: 48,
    why: 'B = 0.01 °C, 4.58 torr is the **triple point**: solid, liquid and gas all in equilibrium (s48, s49).',
    hint: 'Look at the values labelled on s48: B, E and F.' },
  { kind: 'pt', id: 'wE', sub: 'h2o', T: 100, P: 760, ans: 'lg', slide: 48,
    why: 'E = 100 °C, 760 torr lies on BD, the vapor-pressure curve of liquid water: liquid ⇌ vapor (normal boiling point, s38, s48).',
    hint: 'A point that sits exactly on a line is a two-phase equilibrium. Which line passes through (100 °C, 760 torr)?',
    traps: { g: 'Exactly at 100 °C and 760 torr both phases coexist: it is on the boiling line, not inside the gas region.', l: 'Exactly at 100 °C and 760 torr both phases coexist: it is on the boiling line, not inside the liquid region.' } },
  { kind: 'pt', id: 'wF', sub: 'h2o', T: -10, P: 2.15, ans: 'sg', slide: 48,
    why: 'F = −10 °C, 2.15 torr lies on AB, the vapor-pressure curve of ice: solid ⇌ vapor (s48, s49).',
    hint: 'Which line goes through F on s48?' },
  { kind: 'pt', id: 'w0', sub: 'h2o', T: 0, P: 760, ans: 'sl',
    why: 'The melting line BC crosses 760 torr at 0 °C: the normal melting point, where ice ⇌ water (s48 grid).',
    hint: 'This point is on a line. Which one crosses 760 torr near 0 °C?' },
  { kind: 'pt', id: 'w150', sub: 'h2o', T: 150, P: 760, ans: 'g',
    why: 'Above the normal boiling point (100 °C) at 760 torr: below/right of BD, so gas. As T ↑ at constant P, gas becomes most likely (s48).',
    hint: `${NORM_BP}. Is 150 °C above or below that?` },
  { kind: 'pt', id: 'w78', sub: 'h2o', T: 78, P: 330, ans: 'lg', slide: 48,
    why: 'BD passes through (78 °C, 330 torr): the vapor pressure of water at 78 °C is 330 torr, so this point is liquid ⇌ vapor. In other words, water boils at 78 °C when the pressure is 330 torr.',
    hint: 'Follow the dashed 330 torr and 78 °C grid lines on s48: where do they meet?' },
  { kind: 'pt', id: 'wsc', sub: 'h2o', T: 400, P: 174800, ans: 'sc',
    why: 'Above both T_c and P_c (D ≈ 374 °C, 218 atm: general data, D has no values on the slides): supercritical fluid (s49, s52).',
    hint: 'Compare with the critical point D. Above T_c a gas can no longer be condensed (s47).',
    traps: { g: 'Above both T_c and P_c it is called a supercritical fluid, with density near that of the liquid (s52).', l: 'Above T_c, liquid no longer exists (s49).' } },
  { kind: 'pt', id: 'c78', sub: 'co2', T: -78, P: 1, ans: 'sg', slide: 51,
    why: 'At 1 atm CO₂ sits on the sublimation curve at −78 °C: solid ⇌ gas. Dry ice sublimes and never melts at 1 atm (s51).',
    hint: 'The triple point of CO₂ is at 5.2 atm, above 1 atm. So which line does the 1 atm line cross?',
    traps: { sl: '1 atm is below the triple point (5.2 atm), so the 1 atm line never meets the solid–liquid line.', lg: '1 atm is below the triple point (5.2 atm): liquid CO₂ cannot exist at 1 atm.' } },
  { kind: 'pt', id: 'c25', sub: 'co2', T: 25, P: 1, ans: 'g',
    why: 'Room temperature and 1 atm: far right of the sublimation curve: gas.',
    hint: 'At 1 atm CO₂ is solid only below −78 °C.' },
  { kind: 'pt', id: 'cm60', sub: 'co2', T: -60, P: 10, ans: 's',
    why: 'At 10 atm the solid–liquid line is at about −57 °C (it slants right, s51). −60 °C is left of it: solid.',
    hint: 'Find the solid–liquid line at 10 atm. Is −60 °C left or right of it?',
    traps: { l: 'The s–l line is near −57 °C; −60 °C is colder, so you are still in the solid region.' } },
  { kind: 'pt', id: 'cm50', sub: 'co2', T: -50, P: 10, ans: 'l',
    why: 'Above the triple-point pressure (5.2 atm), right of the solid–liquid line and above the vapor-pressure curve: liquid CO₂. Liquid CO₂ needs P > 5.2 atm.',
    hint: 'Is 10 atm above the triple point pressure? Then check which side of the s–l line −50 °C lies on.',
    traps: { g: 'At −50 °C the vapor-pressure curve is still below 10 atm, so the point lies above it: liquid.', s: 'The solid–liquid line is at about −57 °C; −50 °C is to its right.' } },
  { kind: 'pt', id: 'ctp', sub: 'co2', T: -57, P: 5.2, ans: 'tp', slide: 51,
    why: 'The triple point of CO₂ is at −57 °C, 5.2 atm (s51): all three phases in equilibrium.',
    hint: 'This is the point where the three lines meet on s51.' },
  { kind: 'pt', id: 'csc', sub: 'co2', T: 40, P: 80, ans: 'sc',
    why: 'Above T_c ≈ 31 °C and P_c ≈ 73 atm (general data, not on the slides): supercritical CO₂, an excellent solvent (s52).',
    hint: 'Compare with the critical point of CO₂.' },
  { kind: 'pt', id: 'cm70', sub: 'co2', T: -70, P: 1, ans: 'g',
    why: 'At 1 atm CO₂ sublimes at −78 °C. −70 °C is warmer, so the point is below the sublimation curve: gas.',
    hint: 'At 1 atm, where is the sublimation temperature?',
    traps: { s: 'Dry ice is solid only below −78 °C at 1 atm. −70 °C is above that.' } },
]

const P_OPTS = {
  ml: 'melting',
  mlb: 'melting, then vaporization (boiling)',
  sub: 'sublimation',
  dep: 'deposition',
  cond: 'condensation',
  cf: 'condensation, then freezing',
  frz: 'freezing',
  boil: 'vaporization (boiling)',
  none: 'no sharp phase change (becomes a supercritical fluid)',
}
const PATH_QS: PathQ[] = [
  { kind: 'path', id: 'p-w1atm', sub: 'h2o', from: [-20, 760], to: [150, 760], text: 'Water at 760 torr is heated from −20 °C to 150 °C (constant P).',
    opts: [P_OPTS.mlb, P_OPTS.sub, P_OPTS.ml, P_OPTS.boil], ans: ['melting', 'vaporization (boiling)'],
    why: 'The 760 torr line crosses BC at 0 °C (melting) and BD at 100 °C (boiling), exactly the heating curve of s41.',
    hint: 'Follow the 760 torr line left to right: which two lines does it cross?' },
  { kind: 'path', id: 'p-wneck', sub: 'h2o', from: [-1, 760], to: [-1, 152000], text: 'Ice at −1 °C and 1 atm is squeezed to 200 atm at constant T.', slide: 50,
    opts: [P_OPTS.ml, P_OPTS.frz, P_OPTS.sub, P_OPTS.none], ans: ['melting'],
    why: 'Water\'s solid–liquid line BC slants **left** (negative slope). Going straight up at −1 °C crosses it, so **ice melts under pressure**, because liquid water is denser than ice. That is the ice-necklace case (s50).',
    hint: 'Draw a vertical line at −1 °C. Which way does BC lean?' },
  { kind: 'path', id: 'p-wlowP', sub: 'h2o', from: [-20, 2], to: [50, 2], text: 'Ice at 2 torr (below the triple point) is warmed from −20 °C to 50 °C.',
    opts: [P_OPTS.sub, P_OPTS.mlb, P_OPTS.ml, P_OPTS.dep], ans: ['sublimation'],
    why: 'Below the triple-point pressure (4.58 torr) there is no liquid region: the horizontal line crosses only AB, so ice sublimes directly to vapor.',
    hint: 'Compare 2 torr with the triple point B (4.58 torr).' },
  { kind: 'path', id: 'p-wdecP', sub: 'h2o', from: [50, 760], to: [50, 2], text: 'Liquid water at 50 °C; the pressure is lowered from 760 torr to 2 torr at constant T.',
    opts: [P_OPTS.boil, P_OPTS.frz, P_OPTS.sub, P_OPTS.cond], ans: ['vaporization (boiling)'],
    why: 'Going straight down at 50 °C crosses BD: once P falls below the vapor pressure at 50 °C the water boils. Lower P lowers the boiling point (s38).',
    hint: 'Lowering P at constant T moves the point straight down. Which line is below a liquid at 50 °C?' },
  { kind: 'path', id: 'p-wcool', sub: 'h2o', from: [150, 760], to: [-20, 760], text: 'Steam at 760 torr is cooled from 150 °C to −20 °C.',
    opts: [P_OPTS.cf, P_OPTS.dep, P_OPTS.mlb, P_OPTS.cond], ans: ['condensation', 'freezing'],
    why: 'Right to left along 760 torr: BD at 100 °C (condensation), then BC at 0 °C (freezing). That is the cooling curve of s42.',
    hint: 'Same line as the heating curve, but travelled the other way.' },
  { kind: 'path', id: 'p-wsc', sub: 'h2o', from: [400, 760], to: [400, 174800], text: 'Water vapor at 400 °C is compressed from 1 atm to 230 atm at constant T.',
    opts: [P_OPTS.none, P_OPTS.cond, P_OPTS.frz, P_OPTS.boil], ans: ['gas → supercritical fluid (no sharp transition)'],
    why: 'Above T_c (≈ 374 °C, general data) no line is crossed: a gas above T_c can no longer be condensed (s47). Above P_c it is a supercritical fluid.',
    hint: 'Is 400 °C left or right of the critical point D?' },
  { kind: 'path', id: 'p-cdry', sub: 'co2', from: [-100, 1], to: [25, 1], text: 'Solid CO₂ (dry ice) at 1 atm is warmed from −100 °C to 25 °C.', slide: 51,
    opts: [P_OPTS.sub, P_OPTS.mlb, P_OPTS.ml, P_OPTS.dep], ans: ['sublimation'],
    why: 'The triple point of CO₂ is at 5.2 atm, above 1 atm, so the 1 atm line crosses only the sublimation curve (at −78 °C): dry ice sublimes (s51).',
    hint: 'Compare 1 atm with the triple point pressure of CO₂.' },
  { kind: 'path', id: 'p-c10', sub: 'co2', from: [-70, 10], to: [25, 10], text: 'Solid CO₂ at 10 atm is warmed from −70 °C to 25 °C.',
    opts: [P_OPTS.mlb, P_OPTS.sub, P_OPTS.ml, P_OPTS.cf], ans: ['melting', 'vaporization (boiling)'],
    why: '10 atm is above the triple point (5.2 atm), so the line crosses the solid–liquid line (≈ −57 °C) and then the vapor-pressure curve: melt, then boil.',
    hint: 'Above 5.2 atm a liquid region exists. How many lines does the 10 atm line cross?' },
  { kind: 'path', id: 'p-c0', sub: 'co2', from: [0, 1], to: [0, 50], text: 'CO₂ gas at 0 °C is compressed from 1 atm to 50 atm.',
    opts: [P_OPTS.cond, P_OPTS.dep, P_OPTS.none, P_OPTS.frz], ans: ['condensation'],
    why: '0 °C is below T_c (≈ 31 °C), so compressing crosses the vapor-pressure curve: the gas condenses to liquid. (The vapor pressure of CO₂ at 0 °C, ≈ 35 atm, is general data.)',
    hint: 'Below T_c a gas can be liquefied by pressure (s47). Which line is crossed going up?' },
  { kind: 'path', id: 'p-cm60', sub: 'co2', from: [-60, 1], to: [-60, 10], text: 'CO₂ gas at −60 °C is compressed from 1 atm to 10 atm.',
    opts: [P_OPTS.dep, P_OPTS.cond, P_OPTS.cf, P_OPTS.sub], ans: ['deposition'],
    why: '−60 °C is left of the triple point (−57 °C), so a vertical line crosses the sublimation curve: gas → solid directly (deposition). As P ↑ at constant T, the solid becomes most likely (s48).',
    hint: 'Is −60 °C left or right of the triple point? So which line does the vertical path cross?' },
]
/* ===================== ENGINE END ===================== */

const ST_NAME: Record<St, string> = { s: 'Solid', l: 'Liquid', g: 'Gas', sc: 'Supercritical fluid', sl: 'Solid ⇌ liquid', lg: 'Liquid ⇌ gas', sg: 'Solid ⇌ gas', tp: 'Triple point', cp: 'Critical point' }
const CHOICES: St[] = ['s', 'l', 'g', 'sc', 'sl', 'lg', 'sg', 'tp']

function describe(id: SubId, st: St): string {
  const w = id === 'h2o'
  switch (st) {
    case 's': return w ? '**Solid (ice).** Left of the melting line BC and above AB, the vapor-pressure curve of ice (s49).' : '**Solid (dry ice).** Left of the solid–liquid line and above the sublimation curve. As P ↑ at constant T the solid becomes most likely (s48).'
    case 'l': return w ? '**Liquid water.** Between the melting line BC and BD, the vapor-pressure curve of the liquid (s49).' : '**Liquid CO₂.** Exists only above the triple-point pressure, 5.2 atm (s51).'
    case 'g': return '**Gas.** Below the vapor-pressure and sublimation curves: as T ↑ at constant P, gas becomes most likely (higher energy, s48).'
    case 'sc': return `**Supercritical fluid.** Above T_c and P_c: liquid and gas are no longer distinct; density near the liquid's, an excellent solvent (s52).${w ? ' Water: T_c ≈ 374 °C, P_c ≈ 218 atm (general data).' : ' CO₂: T_c ≈ 31 °C, P_c ≈ 73 atm (general data).'}`
    case 'sl': return w ? '**On BC: solid ⇌ liquid.** For water this line leans **left** (negative slope): raising P melts ice, because liquid water is denser (ice necklace, s50).' : '**On the solid–liquid line.** For CO₂ it slants **right** (s51), the usual case: raising P favours the denser solid.'
    case 'lg': return w ? '**On BD: liquid ⇌ vapor.** The vapor-pressure curve; it crosses 760 torr at the normal boiling point, 100 °C (E, s48).' : '**On the vapor-pressure curve: liquid ⇌ gas.** It only starts at 5.2 atm, so CO₂ has no normal boiling point.'
    case 'sg': return w ? '**On AB: solid ⇌ vapor** (vapor-pressure curve of ice). F = −10 °C, 2.15 torr is on it (s48).' : '**On the sublimation curve: solid ⇌ gas.** It crosses 1 atm at −78 °C: dry ice sublimes (s51).'
    case 'tp': return w ? '**Triple point B** (0.01 °C, 4.58 torr): solid, liquid and gas all in equilibrium (s48).' : '**Triple point** (−57 °C, 5.2 atm, s51). It is above 1 atm, so liquid CO₂ cannot exist at 1 atm.'
    case 'cp': return w ? '**Critical point D.** Above T_c a gas can no longer be condensed (s47). The values 374 °C, 218 atm are general data (not on the slides).' : '**Critical point.** Above T_c ≈ 31 °C (P_c ≈ 73 atm; general data) CO₂ gas cannot be liquefied (s47).'
  }
}

function fmtT(T: number) { return Math.abs(T) < 1 && Math.abs(T) > 0.001 ? T.toFixed(2) : T.toFixed(0) }
function fmtP(id: SubId, P: number) {
  if (id === 'co2') return P < 10 ? `${P.toFixed(1)} atm` : `${P.toFixed(0)} atm`
  if (P < 10) return `${P.toFixed(2)} torr`
  if (P < 7600) return `${P.toFixed(0)} torr`
  return `${(P / 760).toFixed(0)} atm`
}
const fmtPq = (id: SubId, P: number) => (id === 'h2o' && P >= 7600 ? `${Math.round(P / 760)} atm` : `${P} ${id === 'h2o' ? 'torr' : 'atm'}`)

function rng(seed: number) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
function shuffle<T>(a: T[], r: () => number) { return a.map((x) => ({ x, k: r() })).sort((p, q) => p.k - q.k).map((p) => p.x) }

/* ===================== phase diagram SVG ===================== */
const VW = 420, VH = 330, PX = 50, PY = 12, PW = 356, PH = 272
const X = (u: number) => PX + u * PW, Y = (v: number) => PY + PH - v * PH
const path = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' ')

function Diagram({ e, probe, onProbe, labels, quiz, probeOn }: {
  e: Eng; probe: Pt; onProbe: (p: Pt) => void; labels: boolean; probeOn: boolean
  quiz?: { pt?: Pt; from?: Pt; to?: Pt }
}) {
  const ref = useRef<SVGSVGElement>(null)
  const drag = useRef(false)
  const mid = useId().replace(/:/g, '')
  const s = e.sub
  const pick = (ev: RPE<SVGSVGElement>) => {
    const r = ref.current!.getBoundingClientRect()
    const x = ((ev.clientX - r.left) / r.width) * VW, y = ((ev.clientY - r.top) / r.height) * VH
    onProbe([Math.max(0, Math.min(1, (x - PX) / PW)), Math.max(0, Math.min(1, (PY + PH - y) / PH))])
  }
  const sub0 = e.sublPts[0]
  const solid = `M${X(0)} ${Y(1)} L${X(0)} ${Y(sub0[1])} ${path(e.sublPts).replace('M', 'L')} L${X(e.meltTopUV[0])} ${Y(1)} Z`
  const liquid = `M${X(e.tp[0])} ${Y(e.tp[1])} L${X(e.meltTopUV[0])} ${Y(1)} L${X(e.cp[0])} ${Y(1)} L${X(e.cp[0])} ${Y(e.cp[1])} ${path([...e.vapPts].reverse()).replace('M', 'L')} Z`
  const sc = `M${X(e.cp[0])} ${Y(e.cp[1])} L${X(e.cp[0])} ${Y(1)} L${X(1)} ${Y(1)} L${X(1)} ${Y(e.cp[1])} Z`
  const one = s.id === 'h2o' ? 760 : 1
  const st = e.classify(probe[0], probe[1])
  const qa = quiz?.from && quiz.to ? [[e.u(quiz.from[0]), e.v(quiz.from[1])], [e.u(quiz.to[0]), e.v(quiz.to[1])]] as Pt[] : null
  return (
    <svg ref={ref} viewBox={`0 0 ${VW} ${VH}`} className="ph-svg" role="img" aria-label={`${s.name} phase diagram`}
      onPointerDown={(ev) => { if (!probeOn) return; drag.current = true; ev.currentTarget.setPointerCapture(ev.pointerId); pick(ev) }}
      onPointerMove={(ev) => { if (drag.current) pick(ev) }}
      onPointerUp={() => { drag.current = false }} onPointerCancel={() => { drag.current = false }}>
      <defs>
        <marker id={`ph-arr-${mid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#ff9500" /></marker>
        <clipPath id={`ph-clip-${mid}`}><rect x={PX} y={PY} width={PW} height={PH} /></clipPath>
      </defs>
      <g clipPath={`url(#ph-clip-${mid})`}>
        <rect x={PX} y={PY} width={PW} height={PH} className="ph-gas" />
        <path d={solid} className="ph-solid" />
        <path d={liquid} className="ph-liquid" />
        <path d={sc} className="ph-sc" />
        {/* 1 atm line */}
        <line x1={X(0)} x2={X(1)} y1={Y(e.v(one))} y2={Y(e.v(one))} className="ph-atm" />
        {/* grid ticks */}
        {s.ticksT.map((t) => <line key={'t' + t} x1={X(e.u(t))} x2={X(e.u(t))} y1={Y(0)} y2={Y(1)} className="ph-grid" />)}
        {s.ticksP.map((p) => <line key={'p' + p} x1={X(0)} x2={X(1)} y1={Y(e.v(p))} y2={Y(e.v(p))} className="ph-grid" />)}
        <path d={path(e.sublPts)} className="ph-line" />
        <path d={path(e.vapPts)} className="ph-line" />
        <path d={path([e.tp, e.meltTopUV])} className="ph-line" />
        <line x1={X(e.cp[0])} x2={X(e.cp[0])} y1={Y(e.cp[1])} y2={Y(1)} className="ph-scb" />
        <line x1={X(e.cp[0])} x2={X(1)} y1={Y(e.cp[1])} y2={Y(e.cp[1])} className="ph-scb" />
        {labels && <g className="ph-reg">
          <text x={X(s.id === 'h2o' ? 0.1 : 0.17)} y={Y(0.72)}>Solid</text>
          <text x={X(s.id === 'h2o' ? 0.43 : 0.6)} y={Y(s.id === 'h2o' ? 0.78 : 0.74)}>Liquid</text>
          <text x={X(0.62)} y={Y(0.16)}>Gas</text>
          <text x={X(1) - 3} y={Y(0.97)} textAnchor="end" className="sm">Super-</text>
          <text x={X(1) - 3} y={Y(0.97) + 11} textAnchor="end" className="sm">critical</text>
        </g>}
        {labels && <g className="ph-marks">
          <circle cx={X(e.tp[0])} cy={Y(e.tp[1])} r={4} /><text x={X(e.tp[0]) + 6} y={Y(e.tp[1]) + 13}>{s.id === 'h2o' ? 'B · triple pt' : 'triple pt'}</text>
          <circle cx={X(e.cp[0])} cy={Y(e.cp[1])} r={4} /><text x={X(e.cp[0]) - 6} y={Y(e.cp[1]) + 14} textAnchor="end">{s.id === 'h2o' ? 'D · critical pt' : 'critical pt'}</text>
          {s.id === 'h2o' ? <>
            <circle cx={X(e.u(100))} cy={Y(e.v(760))} r={3.2} className="m2" /><text x={X(e.u(100)) + 5} y={Y(e.v(760)) + 12}>E · n.b.p.</text>
            <circle cx={X(e.u(0))} cy={Y(e.v(760))} r={3.2} className="m2" /><text x={X(e.u(0)) + 5} y={Y(e.v(760)) - 5}>n.m.p.</text>
            <circle cx={X(e.u(-10))} cy={Y(e.v(2.15))} r={3.2} className="m2" /><text x={X(e.u(-10)) - 4} y={Y(e.v(2.15)) - 6} textAnchor="end">F</text>
            <text x={X(0.005)} y={Y(e.sublPts[0][1]) - 4}>A</text>
            <text x={X(e.meltTopUV[0]) - 10} y={Y(0.985)}>C</text>
          </> : <>
            <circle cx={X(e.u(-78))} cy={Y(e.v(1))} r={3.2} className="m2" /><text x={X(e.u(-78)) + 5} y={Y(e.v(1)) - 5}>sublimes, 1 atm</text>
          </>}
        </g>}
        {qa && <line x1={X(qa[0][0])} y1={Y(qa[0][1])} x2={X(qa[1][0])} y2={Y(qa[1][1])} className="ph-path" markerEnd={`url(#ph-arr-${mid})`} />}
        {qa && <circle cx={X(qa[0][0])} cy={Y(qa[0][1])} r={4.5} className="ph-qpt" />}
        {quiz?.pt && <g><circle cx={X(e.u(quiz.pt[0]))} cy={Y(e.v(quiz.pt[1]))} r={9} className="ph-qring" /><circle cx={X(e.u(quiz.pt[0]))} cy={Y(e.v(quiz.pt[1]))} r={4.5} className="ph-qpt" /></g>}
        {probeOn && <g className={'ph-probe ' + st}>
          <line x1={X(probe[0])} x2={X(probe[0])} y1={Y(0)} y2={Y(probe[1])} className="ph-guide" />
          <line x1={X(0)} x2={X(probe[0])} y1={Y(probe[1])} y2={Y(probe[1])} className="ph-guide" />
          <circle cx={X(probe[0])} cy={Y(probe[1])} r={8} />
        </g>}
      </g>
      <rect x={PX} y={PY} width={PW} height={PH} className="ph-frame" />
      {s.ticksT.map((t) => <text key={'tl' + t} x={X(e.u(t))} y={Y(0) + 13 + (s.id === 'h2o' && t === 0.01 ? 10 : 0)} textAnchor="middle" className="ph-tick">{t === s.cp[0] ? `${t}*` : t}</text>)}
      {s.ticksP.map((p) => <text key={'pl' + p} x={PX - 4} y={Y(e.v(p)) + 3.5} textAnchor="end" className="ph-tick">{s.id === 'h2o' && p > 7600 ? '218 atm*' : p === s.cp[1] ? `${p}*` : p}</text>)}
      <text x={PX + PW / 2} y={VH - 4} textAnchor="middle" className="ph-ax">Temperature (°C) · not to scale</text>
      <text transform={`translate(11 ${PY + PH / 2}) rotate(-90)`} textAnchor="middle" className="ph-ax">Pressure ({s.pUnit})</text>
    </svg>
  )
}

/* ===================== tab 1: phase diagram ===================== */
interface QState { picked: string[]; wrong: number; done: boolean }
function PhaseTab({ mode, compact, onResult }: { mode: Mode; compact?: boolean; onResult?: WidgetProps['onResult'] }) {
  const [sid, setSid] = useState<SubId>('h2o')
  const [probe, setProbe] = useState<Pt>(() => [ENG.h2o.u(50), ENG.h2o.v(760)])
  const [labels, setLabels] = useState(true)
  const [quizOn, setQuizOn] = useState(false)
  const [seed, setSeed] = useState(1)
  const [qi, setQi] = useState(0)
  const [qs, setQs] = useState<Record<number, QState>>({})
  const [checked, setChecked] = useState(false)
  const fired = useRef(false)

  const round: QItem[] = useMemo(() => {
    const r = rng(seed * 104729)
    const pts = shuffle(PT_QS, r).slice(0, 4), paths = shuffle(PATH_QS, r).slice(0, 2)
    return shuffle<QItem>([...pts, ...paths], r)
  }, [seed])
  const optOrder = useMemo(() => {
    const r = rng(seed * 31 + 7)
    return round.map((q) => (q.kind === 'path' ? shuffle(q.opts, r) : CHOICES))
  }, [round, seed])

  const q = quizOn ? round[qi] : null
  const e = ENG[q ? q.sub : sid]
  const st = e.classify(probe[0], probe[1])
  const quiet = quizOn && mode === 'test' && !checked
  const showLabels = labels && !quiet

  const correctOf = (it: QItem) => (it.kind === 'pt' ? it.ans : it.opts[0])
  const isRight = (i: number) => qs[i]?.picked.at(-1) === correctOf(round[i])
  const score = round.filter((_, i) => isRight(i) && (qs[i]?.wrong ?? 0) === 0).length

  const start = () => { setQuizOn(true); setQi(0); setQs({}); setChecked(false); fired.current = false }
  const newRound = () => { setSeed((s) => s + 1); start() }
  const finish = (sc: number) => {
    if (fired.current) return
    fired.current = true
    onResult?.({ correct: sc === round.length, score: sc / round.length, summary: `Phase diagram quiz: ${sc}/${round.length} first-try correct` })
    if (onResult) recordAttempt({ id: 'phase:diagram', lecture: 'L12', topic: 'Phase diagrams', correct: sc === round.length, score: sc / round.length })
  }

  const choose = (c: string) => {
    if (!q) return
    const cur = qs[qi] ?? { picked: [], wrong: 0, done: false }
    if (cur.done) return
    if (mode === 'test') { setQs({ ...qs, [qi]: { ...cur, picked: [c] } }); return }
    const ok = c === correctOf(q)
    const wrong = cur.wrong + (ok ? 0 : 1)
    const done = ok || wrong >= 2
    const next = { ...qs, [qi]: { picked: [...cur.picked, c], wrong, done } }
    setQs(next)
    if (done && round.every((_, i) => next[i]?.done)) {
      finish(round.filter((it, i) => next[i].wrong === 0 && next[i].picked.at(-1) === correctOf(it)).length)
    }
  }
  const checkAll = () => {
    setChecked(true)
    const sc = round.filter((it, i) => qs[i]?.picked[0] === correctOf(it)).length
    finish(sc)
  }

  const notesFor = (i: number): Note[] => {
    const it = round[i], s = qs[i]
    if (!s || !s.picked.length) return []
    const last = s.picked.at(-1)!
    const ok = last === correctOf(it)
    if (mode === 'test' && !checked) return []
    if (ok) return [{ level: 'ok', msg: it.why }]
    if (mode === 'learn' && !s.done) {
      const trap = it.kind === 'pt' ? it.traps?.[last as St] : undefined
      return [{ level: 'err', msg: trap ?? (it.kind === 'pt' ? `Not ${ST_NAME[last as St].toLowerCase()}.` : 'Not that sequence.') }, { level: 'hint', msg: it.hint + ' Try again.' }]
    }
    return [{ level: 'err', msg: `Answer: **${it.kind === 'pt' ? ST_NAME[it.ans] : it.opts[0]}**. ${it.why}` }]
  }

  const quizPt: { pt?: Pt; from?: Pt; to?: Pt } | undefined = q ? (q.kind === 'pt' ? { pt: [q.T, q.P] } : { from: q.from, to: q.to }) : undefined
  const reveal = (i: number) => (mode === 'learn' ? !!qs[i]?.done : checked)
  // in learn mode, after answering, animate nothing; show computed transitions from the engine as confirmation for path items
  const pathNote = q && q.kind === 'path' && reveal(qi) ? pathTransitions(e, q.from, q.to) : null

  return (
    <div className={'ph-layout' + (compact ? ' compact' : '')}>
      <div>
        <div className="row ph-bar">
          <div className="seg">
            {(['h2o', 'co2'] as SubId[]).map((k) => <button key={k} className={(q ? q.sub : sid) === k ? 'on' : ''} disabled={!!q} onClick={() => { setSid(k); const ee = ENG[k]; setProbe(k === 'h2o' ? [ee.u(50), ee.v(760)] : [ee.u(25), ee.v(1)]) }}>{SUBS[k].name}</button>)}
          </div>
          <label className="ph-chk"><input type="checkbox" checked={labels} onChange={(ev) => setLabels(ev.target.checked)} disabled={quiet} /> Labels</label>
        </div>
        <Diagram e={e} probe={probe} onProbe={setProbe} labels={showLabels} quiz={quizPt} probeOn={!quiet} />
        <div className="ph-small muted">Drag anywhere on the diagram. Axes are schematic (not to scale), like the slides <SlideRef l="L12" s={48} /> <SlideRef l="L12" s={51} />. * = general data, not on the slides. Dashed blue line = 1 atm.</div>
      </div>

      <div>
        {!quiet && (
          <div className={'ph-read ' + st}>
            <div className="ph-read-h"><b>{ST_NAME[st]}</b><span className="muted">≈ {fmtT(e.T(probe[0]))} °C · {fmtP(e.sub.id, e.P(probe[1]))}</span></div>
            <Feedback notes={[{ level: 'info', msg: describe(e.sub.id, st) }]} />
          </div>
        )}
        {!quizOn && <>
          <div className="ph-jump">
            <span className="muted ph-small">Jump to:</span>
            {(e.sub.id === 'h2o'
              ? [['Triple point B', 0.01, 4.58], ['Critical point D', 374, 165680], ['Normal m.p.', 0, 760], ['Normal b.p. E', 100, 760], ['F', -10, 2.15], ['Supercritical', 400, 182000]]
              : [['Triple point', -57, 5.2], ['Critical point', 31, 73], ['−78 °C, 1 atm', -78, 1], ['Liquid CO₂', -40, 20], ['Supercritical', 45, 90]]
            ).map(([l, T, P]) => <button key={l as string} className="btn sm" onClick={() => setProbe([e.u(T as number), e.v(P as number)])}>{l}</button>)}
          </div>
          <ul className="ph-keys">
            <li>Lines = two phases in equilibrium; triple point = all three (s47).</li>
            <li>P ↑ at constant T → solid most likely (more compact); T ↑ at constant P → gas most likely (s48).</li>
            <li>Water's s–l line leans <b>left</b> (ice is less dense, so pressure melts it, s50); CO₂'s leans <b>right</b> (s51).</li>
            <li>CO₂'s triple point (5.2 atm) is above 1 atm, so dry ice <b>sublimes</b> at 1 atm.</li>
          </ul>
          <button className="btn primary" onClick={start}>Quiz me: predict the state</button>
        </>}

        {quizOn && q && (
          <div className="ph-quiz">
            <div className="ph-quiz-h">
              <b>Question {qi + 1} / {round.length}</b>
              {q.slide && <SlideRef l="L12" s={q.slide} />}
              <button className="btn ghost sm" onClick={() => setQuizOn(false)}>Exit quiz</button>
            </div>
            <div className="ph-qtext">
              {q.kind === 'pt'
                ? <>{SUBS[q.sub].name} at <b>{fmtT(q.T)} °C</b> and <b>{fmtPq(q.sub, q.P)}</b> (orange dot). What is present?</>
                : <>{q.text} Which phase change(s) happen along the orange arrow?</>}
            </div>
            <div className={'ph-opts' + (q.kind === 'path' ? ' path' : '')}>
              {optOrder[qi].map((c) => {
                const s = qs[qi]
                const picked = s?.picked.includes(c)
                const right = c === correctOf(q)
                const rv = reveal(qi)
                const cls = rv ? (right ? 'ok' : picked ? 'err' : '') : mode === 'learn' ? (picked ? 'err' : '') : s?.picked[0] === c ? 'on' : ''
                return <button key={c} className={cls} disabled={mode === 'learn' ? !!s?.done || picked : checked} onClick={() => choose(c)}>{q.kind === 'pt' ? ST_NAME[c as St] : c}</button>
              })}
            </div>
            <Feedback notes={notesFor(qi)} />
            {pathNote && <div className="ph-small muted">Along the arrow: {pathNote.length ? pathNote.join(' → ') : 'no line crossed'}.</div>}
            <div className="row ph-nav">
              <button className="btn sm" disabled={qi === 0} onClick={() => setQi(qi - 1)}>‹ Prev</button>
              <button className="btn sm" disabled={qi === round.length - 1} onClick={() => setQi(qi + 1)}>Next ›</button>
              <span className="ph-dots">{round.map((_, i) => <i key={i} className={(i === qi ? 'cur ' : '') + (reveal(i) ? (isRight(i) && !(qs[i]?.wrong) ? 'ok' : 'err') : qs[i]?.picked.length ? 'on' : '')} onClick={() => setQi(i)} />)}</span>
            </div>
            {mode === 'test' && !checked && <button className="btn primary sm" disabled={!round.every((_, i) => qs[i]?.picked.length)} onClick={checkAll}>Check all</button>}
            {(mode === 'learn' ? round.every((_, i) => qs[i]?.done) : checked) && (
              <Verdict correct={score === round.length ? true : score > 0 ? 'partial' : false} title={`${score} / ${round.length} correct${mode === 'learn' ? ' on the first try' : ''}`}>
                <button className="btn sm" onClick={newRound}>New round</button>
              </Verdict>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/* ===================== ENGINE START (heating curve) ===================== */
const M_H2O = 18.02
/** c in J/(g·K); ΔH in kJ/mol. src: s = slide L12 s43, g = general data (not on the slides) */
const HDATA = { cIce: 2.108, cWater: 4.184, cSteam: 2.01, dHfus: 6.010, dHvap: 40.7 }
type Kind = 'sw' | 'melt' | 'lw' | 'boil' | 'gw' | 'gc' | 'cond' | 'lc' | 'frz' | 'scl'
const KIND_LABEL: Record<Kind, string> = { sw: 'Solid warming', melt: 'Melting (s → l)', lw: 'Liquid warming', boil: 'Boiling (l → g)', gw: 'Gas warming', gc: 'Gas cooling', cond: 'Condensation (g → l)', lc: 'Liquid cooling', frz: 'Freezing (l → s)', scl: 'Solid cooling' }
const KIND_ORDER: Kind[] = ['sw', 'melt', 'lw', 'boil', 'gw', 'gc', 'cond', 'lc', 'frz', 'scl']
const isFlat = (k: Kind) => k === 'melt' || k === 'boil' || k === 'cond' || k === 'frz'
interface Seg { kind: Kind; T0: number; T1: number; q: number; c?: number; dH?: number; phase: 's' | 'l' | 'g' }
const PHASE_NAME = { s: 'ice (solid)', l: 'liquid water', g: 'steam (gas)' }
const C_OF = { s: HDATA.cIce, l: HDATA.cWater, g: HDATA.cSteam }

function segments(m: number, Ta: number, Tb: number): Seg[] {
  const zones: { p: 's' | 'l' | 'g'; lo: number; hi: number }[] = [{ p: 's', lo: -Infinity, hi: 0 }, { p: 'l', lo: 0, hi: 100 }, { p: 'g', lo: 100, hi: Infinity }]
  const n = m / M_H2O, out: Seg[] = []
  if (Tb > Ta) {
    for (const z of zones) {
      const a = Math.max(Ta, z.lo), b = Math.min(Tb, z.hi)
      if (b > a) out.push({ kind: z.p === 's' ? 'sw' : z.p === 'l' ? 'lw' : 'gw', T0: a, T1: b, c: C_OF[z.p], q: m * C_OF[z.p] * (b - a), phase: z.p })
      if (Ta < z.hi && Tb > z.hi) {
        const melt = z.p === 's', dH = melt ? HDATA.dHfus : HDATA.dHvap
        out.push({ kind: melt ? 'melt' : 'boil', T0: z.hi, T1: z.hi, dH, q: n * dH * 1000, phase: z.p })
      }
    }
  } else {
    for (const z of [...zones].reverse()) {
      const a = Math.min(Ta, z.hi), b = Math.max(Tb, z.lo)
      if (a > b) out.push({ kind: z.p === 's' ? 'scl' : z.p === 'l' ? 'lc' : 'gc', T0: a, T1: b, c: C_OF[z.p], q: m * C_OF[z.p] * (b - a), phase: z.p })
      if (Ta > z.lo && Tb < z.lo) {
        const frz = z.p === 'l', dH = frz ? HDATA.dHfus : HDATA.dHvap
        out.push({ kind: frz ? 'frz' : 'cond', T0: z.lo, T1: z.lo, dH, q: -n * dH * 1000, phase: z.p })
      }
    }
  }
  return out
}
/* ===================== ENGINE END ===================== */

const fmtJ = (q: number) => `${Math.round(q).toLocaleString('en-US')} J`
const T_OPTS = [-30, -20, -10, 25, 50, 120, 150]
const MASSES = [10.0, 18.02, 25.0, 50.0]

const CV = { W: 420, H: 250, PX: 44, PY: 14, PW: 362, PH: 196 }
function Curve({ segs, Ta, Tb, scale, sel, onSel, named }: { segs: Seg[]; Ta: number; Tb: number; scale: boolean; sel: number | null; onSel: (i: number) => void; named: boolean }) {
  const heat = Tb > Ta
  const lo = Math.min(Ta, Tb) - 15, hi = Math.max(Ta, Tb) + 15
  const y = (T: number) => CV.PY + CV.PH - ((T - lo) / (hi - lo)) * CV.PH
  const qsum = segs.reduce((a, s) => a + Math.abs(s.q), 0)
  const raw = segs.map((s) => (scale ? Math.max(Math.abs(s.q), qsum * 0.04) : isFlat(s.kind) ? (s.kind === 'melt' || s.kind === 'frz' ? 60 : 100) : 25 + Math.abs(s.T1 - s.T0) * 0.6))
  const tot = raw.reduce((a, b) => a + b, 0)
  let x = CV.PX
  const geo = segs.map((s, i) => { const w = (raw[i] / tot) * CV.PW; const g = { x0: x, x1: x + w, s }; x += w; return g })
  const ticks = Array.from(new Set([Ta, Tb, ...[0, 100].filter((t) => t > lo && t < hi)]))
  return (
    <svg viewBox={`0 0 ${CV.W} ${CV.H}`} className="ph-svg hc" role="img" aria-label={heat ? 'Heating curve' : 'Cooling curve'}>
      <line x1={CV.PX} y1={CV.PY} x2={CV.PX} y2={CV.PY + CV.PH} className="ph-axis" />
      <line x1={CV.PX} y1={CV.PY + CV.PH} x2={CV.PX + CV.PW} y2={CV.PY + CV.PH} className="ph-axis" />
      {ticks.map((t) => <g key={t}><line x1={CV.PX} x2={CV.PX + CV.PW} y1={y(t)} y2={y(t)} className="ph-grid" /><text x={CV.PX - 4} y={y(t) + 3.5} textAnchor="end" className="ph-tick">{t}</text></g>)}
      {geo.map(({ x0, x1, s }, i) => {
        const flat = isFlat(s.kind)
        const d = `M${x0.toFixed(1)} ${y(s.T0).toFixed(1)} L${x1.toFixed(1)} ${y(s.T1).toFixed(1)}`
        const mx = (x0 + x1) / 2, my = (y(s.T0) + y(s.T1)) / 2
        return (
          <g key={i} className={'hc-seg' + (sel === i ? ' on' : '') + (flat ? ' flat' : '')} onClick={() => onSel(i)}>
            <path d={d} className="hc-hit" />
            <path d={d} className="hc-line" />
            {!scale && s.kind === 'boil' && <path d={`M${x0} ${y(100)} Q${x0 + 5} ${y(100) - 14} ${x0 + 13} ${y(100)}`} className="hc-line deco" />}
            {!scale && s.kind === 'frz' && <path d={`M${x0} ${y(0)} Q${x0 + 6} ${y(0) + 14} ${x0 + 14} ${y(0)}`} className="hc-line deco" />}
            <g transform={`translate(${mx} ${my + (flat ? -14 : 0)})`}><circle r={9} className="hc-badge" /><text y={3.8} textAnchor="middle" className="hc-n">{i + 1}</text></g>
            {named && <text x={mx} y={flat ? my + 16 : my + 22} textAnchor="middle" className="hc-name">{KIND_LABEL[s.kind].replace(/ \(.*\)/, '')}</text>}
          </g>
        )
      })}
      {!scale && segs.some((s) => s.kind === 'boil') && <text x={geo.find((g) => g.s.kind === 'boil')!.x0 + 4} y={y(100) - 18} className="ph-tick">superheating</text>}
      {!scale && segs.some((s) => s.kind === 'frz') && <text x={geo.find((g) => g.s.kind === 'frz')!.x0 + 4} y={y(0) + 26} className="ph-tick">supercooling</text>}
      <text x={CV.PX + CV.PW / 2} y={CV.H - 6} textAnchor="middle" className="ph-ax">{heat ? 'Heat added →' : 'Heat removed →'}{scale ? ' (to scale)' : ' (schematic)'}</text>
      <text transform={`translate(11 ${CV.PY + CV.PH / 2}) rotate(-90)`} textAnchor="middle" className="ph-ax">T (°C)</text>
    </svg>
  )
}

type R = { ok: boolean; notes: Note[] }
function CurveTab({ mode, compact, onResult }: { mode: Mode; compact?: boolean; onResult?: WidgetProps['onResult'] }) {
  const [m, setM] = useState(10.0)
  const [Ta, setTa] = useState(-10)
  const [Tb, setTb] = useState(50)
  const [scale, setScale] = useState(false)
  const segs = useMemo(() => segments(m, Ta, Tb), [m, Ta, Tb])
  const heat = Tb > Ta
  const [lab, setLab] = useState<Record<number, Kind | ''>>({})
  const [sel, setSel] = useState<number | null>(null)
  const [form, setForm] = useState<'mc' | 'nh' | null>(null)
  const [x3, setX3] = useState(''), [x4, setX4] = useState(''), [x5, setX5] = useState('')
  const [res, setRes] = useState<Record<number, R | undefined>>({})
  const [wrong, setWrong] = useState<Record<number, number>>({})
  const [checked, setChecked] = useState(false)
  const fired = useRef(false)

  const resetSteps = (from = 1) => {
    if (from <= 1) setLab({})
    if (from <= 2) { setForm(null) }
    if (from <= 3) { setX3(''); setX4('') }
    setX5('')
    setRes((r) => { const o: Record<number, R | undefined> = {}; for (const k of Object.keys(r)) if (+k < from) o[+k] = r[+k]; return o })
    setChecked(false); fired.current = false
  }
  const config = (fn: () => void) => { fn(); setSel(null); setWrong({}); resetSteps(1) }
  const clear = (i: number) => setRes((r) => ({ ...r, [i]: undefined }))

  const seg = sel != null ? segs[sel] : null
  const total = segs.reduce((a, s) => a + s.q, 0)
  const n = m / M_H2O

  type Ov = { lab?: Record<number, Kind | ''>; form?: 'mc' | 'nh' | null; x3?: string; x4?: string; x5?: string }
  function ev(i: number, ov: Ov = {}): R {
    const lab_ = ov.lab ?? lab, form_ = ov.form !== undefined ? ov.form : form
    const x3_ = ov.x3 ?? x3, x4_ = ov.x4 ?? x4, x5_ = ov.x5 ?? x5
    if (i === 1) {
      const notes: Note[] = []
      segs.forEach((s, k) => {
        const c = lab_[k]
        if (!c) { notes.push({ level: 'err', msg: `Segment ${k + 1}: pick a name.` }); return }
        if (c === s.kind) return
        const range = isFlat(s.kind) ? `flat at ${s.T0} °C` : `${s.T0} → ${s.T1} °C`
        if (isFlat(c) !== isFlat(s.kind)) notes.push({ level: 'err', msg: isFlat(s.kind) ? `Segment ${k + 1} is **horizontal** (${range}): T stays constant while heat goes into changing phase. Horizontal lines are phase changes (s41).` : `Segment ${k + 1} is **diagonal** (${range}): T changes, so one phase is ${heat ? 'warming' : 'cooling'}. Only the horizontal lines are phase changes (s41).` })
        else if (KIND_ORDER.indexOf(c) < 5 !== heat) notes.push({ level: 'err', msg: `Segment ${k + 1}: heat is being **${heat ? 'added' : 'removed'}**, so it is ${KIND_LABEL[s.kind].toLowerCase()}, not ${KIND_LABEL[c].toLowerCase()}.` })
        else if (isFlat(s.kind)) notes.push({ level: 'err', msg: `Segment ${k + 1}: this plateau is at **${s.T0} °C**, which is the ${s.T0 === 0 ? 'melting/freezing point' : 'boiling point'} of water at 1 atm.` })
        else notes.push({ level: 'err', msg: `Segment ${k + 1}: between ${s.T0} and ${s.T1} °C at 1 atm water is **${PHASE_NAME[s.phase]}** (m.p. 0 °C, b.p. 100 °C).` })
      })
      return notes.length ? { ok: false, notes } : { ok: true, notes: [{ level: 'ok', msg: 'All segments named. Diagonal = one phase changing temperature; horizontal = phase change at constant T (s41, s42).' }] }
    }
    if (i === 5) {
      const v = parseNum(x5_)
      if (Number.isFinite(v) && Math.abs(v - total) <= Math.abs(total) * 0.01) return { ok: true, notes: [{ level: 'ok', msg: `q_total = ${segs.map((s) => fmtJ(s.q)).join(' + ').replace(/\+ -/g, '− ')} = **${fmtJ(total)}**.` }] }
      if (Math.abs(v + total) <= Math.abs(total) * 0.01) return { ok: false, notes: [{ level: 'err', msg: heat ? 'Heat absorbed: positive.' : 'Cooling releases heat: the total is negative.' }] }
      if (Math.abs(v - total / 1000) <= Math.abs(total / 1000) * 0.01) return { ok: false, notes: [{ level: 'err', msg: 'Units: the box wants J, and that looks like kJ.' }] }
      const slopes = segs.filter((s) => !isFlat(s.kind)).reduce((a, s) => a + s.q, 0)
      if (Math.abs(v - slopes) <= Math.abs(slopes) * 0.01) return { ok: false, notes: [{ level: 'err', msg: 'You left out the plateau(s). The phase change usually needs the **most** heat (try the "to scale" view).' }] }
      return { ok: false, notes: [{ level: 'hint', msg: `Add q for every segment (${segs.length} of them), keeping signs.` }] }
    }
    if (!seg) return { ok: false, notes: [{ level: 'err', msg: 'Tap a segment on the curve (or a chip) first.' }] }
    const flat = isFlat(seg.kind)
    if (i === 2) {
      if (!form_) return { ok: false, notes: [{ level: 'err', msg: 'Pick a formula.' }] }
      if ((form_ === 'nh') === flat) return { ok: true, notes: [{ level: 'ok', msg: flat ? 'Plateau: T is constant, so all the heat goes into the phase change: $q = n\\,\\Delta H$ with ΔH per mole (s44).' : 'Sloped: one phase changes temperature, so $q = m\\,c\\,\\Delta T$.' }] }
      return { ok: false, notes: [{ level: 'err', msg: flat ? 'On a plateau ΔT = 0, so $m\\,c\\,\\Delta T$ would give zero heat. The heat is used for the phase change: $q = n\\,\\Delta H$ (s44).' : 'This segment is sloped: no phase change happens, the temperature of one phase changes. Use $q = m\\,c\\,\\Delta T$.' }] }
    }
    if (i === 3) {
      const v = parseNum(x3_)
      if (!flat) {
        const dT = seg.T1 - seg.T0
        if (Math.abs(v - dT) < 0.01) return { ok: true, notes: [{ level: 'ok', msg: `ΔT = T_final − T_initial = ${seg.T1} − (${seg.T0}) = **${dT} K** (a change of 1 °C = 1 K).` }] }
        if (Math.abs(v + dT) < 0.01) return { ok: false, notes: [{ level: 'err', msg: 'Sign: ΔT = T_final − T_initial. ' + (heat ? 'Heating, so ΔT > 0.' : 'Cooling, so ΔT < 0.') }] }
        return { ok: false, notes: [{ level: 'err', msg: `ΔT is only the part of the curve inside this segment: from ${seg.T0} °C to ${seg.T1} °C. Phase-change temperatures (0, 100 °C) cap each sloped segment.` }] }
      }
      if (Number.isFinite(v) && Math.abs(v - n) / n < 0.01) return { ok: true, notes: [{ level: 'ok', msg: `n = m / M = ${m} g ÷ ${M_H2O} g/mol = **${n.toFixed(4)} mol**.` }] }
      if (Math.abs(v - m) < 0.01) return { ok: false, notes: [{ level: 'err', msg: 'That is the mass. ΔH is per **mole** (s44), so convert: n = m / M.' }] }
      if (Math.abs(v - m * M_H2O) / (m * M_H2O) < 0.01) return { ok: false, notes: [{ level: 'err', msg: 'Divide, don\'t multiply: n = m / M.' }] }
      return { ok: false, notes: [{ level: 'hint', msg: `n = m / M with M(H₂O) = ${M_H2O} g/mol.` }] }
    }
    if (i === 4) {
      const v = parseNum(x4_), q = seg.q
      if (Number.isFinite(v) && Math.abs(v - q) <= Math.abs(q) * 0.01 + 0.5) return { ok: true, notes: [{ level: 'ok', msg: flat ? `q = n·ΔH = ${n.toFixed(4)} mol × ${seg.dH} kJ/mol${heat ? '' : ' × (−1)'} = **${fmtJ(q)}**${heat ? '' : ' (heat released)'}.` : `q = m·c·ΔT = ${m} g × ${seg.c} J/(g·K) × ${seg.T1 - seg.T0} K = **${fmtJ(q)}**${heat ? '' : ' (heat released)'}.` }] }
      if (Math.abs(v + q) <= Math.abs(q) * 0.01 + 0.5) return { ok: false, notes: [{ level: 'err', msg: heat ? 'Heat is absorbed on heating: q > 0.' : 'Heat is **removed** on cooling, so q is negative.' }] }
      if (Math.abs(Math.abs(v) - Math.abs(q) / 1000) <= Math.abs(q) / 1000 * 0.01 + 0.005) return { ok: false, notes: [{ level: 'err', msg: 'Units: that looks like kJ. ΔH is in **kJ**/mol; multiply by 1000 to give q in J.' }] }
      if (flat) {
        const other = seg.dH === HDATA.dHfus ? HDATA.dHvap : HDATA.dHfus
        if (Math.abs(Math.abs(v) - n * other * 1000) / (n * other * 1000) < 0.01) return { ok: false, notes: [{ level: 'err', msg: `Wrong ΔH: this plateau is at ${seg.T0} °C, so use ΔH_${seg.T0 === 0 ? 'fus' : 'vap'} = ${seg.dH} kJ/mol.` }] }
        if (Math.abs(Math.abs(v) - m * seg.dH! * 1000) / (m * seg.dH! * 1000) < 0.01 || Math.abs(Math.abs(v) - m * seg.dH!) / (m * seg.dH!) < 0.01) return { ok: false, notes: [{ level: 'err', msg: 'You multiplied ΔH by the **mass**; ΔH is per mole, so use n = m/M.' }] }
      } else {
        for (const p of ['s', 'l', 'g'] as const) if (p !== seg.phase && Math.abs(Math.abs(v) - Math.abs(m * C_OF[p] * (seg.T1 - seg.T0))) <= Math.abs(q) * 0.01) return { ok: false, notes: [{ level: 'err', msg: `Wrong specific heat: this segment is ${PHASE_NAME[seg.phase]}, so c = ${seg.c} J/(g·K), not the value for ${PHASE_NAME[p]}.` }] }
      }
      return { ok: false, notes: [{ level: 'hint', msg: flat ? `q = n·ΔH, with ΔH in J/mol (×1000)${heat ? '' : ' and a minus sign for heat released'}.` : `q = m·c·ΔT with c for ${PHASE_NAME[seg.phase]} = ${seg.c} J/(g·K).` }] }
    }
    return { ok: false, notes: [] }
  }

  const finish = (ok: boolean, sc: number) => {
    if (fired.current) return
    fired.current = true
    onResult?.({ correct: ok, score: sc, summary: `${heat ? 'Heating' : 'Cooling'} ${m} g water ${Ta} → ${Tb} °C: q = ${fmtJ(total)}` })
    if (onResult) recordAttempt({ id: 'phase:curve', lecture: 'L12', topic: 'Heating & cooling curves', correct: ok, score: sc })
  }
  const check = (i: number, ov: Ov = {}) => {
    const r = ev(i, ov)
    setRes((p) => ({ ...p, [i]: r }))
    if (!r.ok) setWrong((w) => ({ ...w, [i]: (w[i] ?? 0) + 1 }))
    else if (i === 5) { const tw = Object.values(wrong).reduce((a, b) => a + b, 0); finish(tw === 0, Math.max(0, 1 - 0.1 * tw)) }
  }
  const showAns = (i: number) => {
    const ov: Ov = {}
    if (i === 1) { ov.lab = Object.fromEntries(segs.map((s, k) => [k, s.kind])); setLab(ov.lab) }
    if (i === 2 && seg) { ov.form = isFlat(seg.kind) ? 'nh' : 'mc'; setForm(ov.form) }
    if (i === 3 && seg) { ov.x3 = isFlat(seg.kind) ? n.toFixed(4) : String(seg.T1 - seg.T0); setX3(ov.x3) }
    if (i === 4 && seg) { ov.x4 = String(Math.round(seg.q)); setX4(ov.x4) }
    if (i === 5) { ov.x5 = String(Math.round(total)); setX5(ov.x5) }
    check(i, ov)
  }
  const checkAll = () => {
    const o: Record<number, R> = {}
    for (let i = 1; i <= 5; i++) o[i] = ev(i)
    setRes(o); setChecked(true)
    const k = [1, 2, 3, 4, 5].filter((i) => o[i].ok).length
    finish(k === 5, k / 5)
  }
  const status = (i: number): StepStatus => {
    if (mode === 'learn') { if (i > 1 && !res[i - 1]?.ok) return 'locked'; return res[i] ? (res[i]!.ok ? 'done' : 'error') : 'active' }
    return checked ? (res[i]?.ok ? 'done' : 'error') : 'active'
  }
  const btn = (i: number) => mode === 'learn' && status(i) !== 'done' && (
    <div className="ph-check">
      <button className="btn primary sm" onClick={() => check(i)}>Check</button>
      {(wrong[i] ?? 0) >= 2 && <button className="btn ghost sm" onClick={() => showAns(i)}>Show answer</button>}
    </div>
  )
  const nst = (i: number) => ((mode === 'learn' || checked) && res[i] ? (res[i]!.ok ? 'ok' : 'err') : null)
  const named = mode === 'learn' ? !!res[1]?.ok : checked
  const pickSeg = (i: number) => { setSel(i); resetSteps(2) }

  return (
    <div className={'ph-layout' + (compact ? ' compact' : '')}>
      <div>
        <div className="row ph-bar">
          <label className="ph-field">m <select value={m} onChange={(ev) => config(() => setM(+ev.target.value))}>{MASSES.map((x) => <option key={x} value={x}>{x.toFixed(2)} g</option>)}</select></label>
          <label className="ph-field">from <select value={Ta} onChange={(ev) => config(() => { const v = +ev.target.value; setTa(v); if (v === Tb) setTb(T_OPTS.find((t) => t !== v)!) })}>{T_OPTS.map((t) => <option key={t} value={t}>{t} °C</option>)}</select></label>
          <label className="ph-field">to <select value={Tb} onChange={(ev) => config(() => setTb(+ev.target.value))}>{T_OPTS.filter((t) => t !== Ta).map((t) => <option key={t} value={t}>{t} °C</option>)}</select></label>
        </div>
        <div className="row ph-bar">
          <button className="btn sm" onClick={() => config(() => { setM(10); setTa(-10); setTb(50) })}>Slide s43 problem</button>
          <button className="btn sm" onClick={() => config(() => { setTa(-20); setTb(120) })}>Full heating curve</button>
          <button className="btn sm" onClick={() => config(() => { setTa(150); setTb(-20) })}>Cooling curve</button>
          <label className="ph-chk"><input type="checkbox" checked={scale} onChange={(ev) => setScale(ev.target.checked)} /> To scale</label>
        </div>
        <Curve segs={segs} Ta={Ta} Tb={Tb} scale={scale} sel={sel} onSel={pickSeg} named={named} />
        <div className="ph-data">
          <b>Data</b> (water, 1 atm; M = {M_H2O} g/mol)
          <div>c(ice) = {HDATA.cIce} J/(g·K) <SlideRef l="L12" s={43} /> · ΔH<sub>fus</sub> = {HDATA.dHfus} kJ/mol <SlideRef l="L12" s={43} /></div>
          <div>c(liquid) = {HDATA.cWater} J/(g·K)* · c(steam) = {HDATA.cSteam} J/(g·K)* · ΔH<sub>vap</sub> = {HDATA.dHvap} kJ/mol*</div>
          <div className="muted ph-small">* general data, not on the slides. Slide s43 prints 1.487 for liquid water, a typo: its answer (B, 5643 J) needs c ≈ 4.18–4.19 (4.187 with M = 18.0 gives exactly 5643 J; 4.184 gives 5638 J). Heat added at a constant rate; plateaus = phase changes <SlideRef l="L12" s={41} /> <SlideRef l="L12" s={42} />.</div>
        </div>
      </div>

      <div>
        <Step n={1} title={<>Name each segment of the {heat ? 'heating' : 'cooling'} curve</>} status={status(1)} notes={res[1]?.notes}>
          <div className="ph-labs">
            {segs.map((s, k) => (
              <label key={k} className={'ph-lab' + (sel === k ? ' on' : '')}>
                <span className="hc-chip">{k + 1}</span>
                <select value={lab[k] ?? ''} disabled={mode === 'learn' ? !!res[1]?.ok : checked} onChange={(ev) => { setLab({ ...lab, [k]: ev.target.value as Kind }); clear(1) }}>
                  <option value="">—</option>
                  {KIND_ORDER.map((kk) => <option key={kk} value={kk}>{KIND_LABEL[kk]}</option>)}
                </select>
              </label>
            ))}
          </div>
          {btn(1)}
        </Step>
        <Step n={2} title="Pick a segment and its formula" status={status(2)} notes={res[2]?.notes}>
          <div className="ph-segchips">
            {segs.map((s, k) => <button key={k} className={'btn sm' + (sel === k ? ' on' : '')} onClick={() => pickSeg(k)}>{k + 1}{named ? ` · ${KIND_LABEL[s.kind].replace(/ \(.*\)/, '')}` : ''}</button>)}
          </div>
          {seg && <div className="ph-opts path">
            <button className={form === 'mc' ? 'on' : ''} onClick={() => { setForm('mc'); clear(2) }}><Tex>{'q = m\\,c\\,\\Delta T'}</Tex></button>
            <button className={form === 'nh' ? 'on' : ''} onClick={() => { setForm('nh'); clear(2) }}><Tex>{'q = n\\,\\Delta H'}</Tex></button>
          </div>}
          {btn(2)}
        </Step>
        <Step n={3} title={seg && isFlat(seg.kind) ? 'Moles: n = m / M' : 'Temperature change: ΔT = T_final − T_initial'} status={status(3)} notes={res[3]?.notes}>
          <NumInput value={x3} onChange={(s) => { setX3(s); clear(3) }} unit={seg && isFlat(seg.kind) ? 'mol' : 'K'} placeholder={seg && isFlat(seg.kind) ? 'e.g. 0.555' : 'e.g. 10'} width={110} state={nst(3)} />
          {btn(3)}
        </Step>
        <Step n={4} title={<>Heat for segment {sel != null ? sel + 1 : '…'}: q</>} status={status(4)} notes={res[4]?.notes}>
          <NumInput value={x4} onChange={(s) => { setX4(s); clear(4) }} unit="J" placeholder="e.g. 210.8" width={120} state={nst(4)} />
          {btn(4)}
        </Step>
        <Step n={5} title={<>Total heat for the whole path ({Ta} → {Tb} °C)</>} status={status(5)} notes={res[5]?.notes}>
          <div className="ph-small muted">Add q for every segment{heat ? '' : ' (all negative: heat is removed)'}.</div>
          <NumInput value={x5} onChange={(s) => { setX5(s); clear(5) }} unit="J" placeholder="e.g. 5640" width={120} state={nst(5)} />
          {btn(5)}
        </Step>
        {mode === 'test' && !checked && <div className="ph-check"><button className="btn primary sm" onClick={checkAll}>Check all</button></div>}
        {(mode === 'learn' ? !!res[5]?.ok : checked) && (
          <Verdict correct={[1, 2, 3, 4, 5].every((i) => res[i]?.ok) && !Object.values(wrong).some(Boolean) ? true : 'partial'} title={`q_total = ${fmtJ(total)} (${(total / 1000).toFixed(2)} kJ)`}>
            {Ta === -10 && Tb === 50 && m === 10 && <div className="ph-small">Slide s43: answer B, 5643 J. The small difference comes from rounding: c = 4.187 J/(g·K) and M = 18.0 g/mol give exactly 5643 J.</div>}
            {segs.some((s) => s.kind === 'boil' || s.kind === 'cond') && <div className="ph-small">The {heat ? 'boiling' : 'condensation'} plateau alone is {Math.round((Math.abs(segs.find((s) => s.kind === 'boil' || s.kind === 'cond')!.q) / Math.abs(total)) * 100)}% of the total: ΔH_vap is large because the molecules must be pulled fully apart (s44).</div>}
          </Verdict>
        )}
      </div>
    </div>
  )
}

/* ===================== widget ===================== */
export default function Phase({ mode: forced, onResult, compact }: WidgetProps) {
  const [mode, setMode] = useMode(forced)
  const [tab, setTab] = useState<'pd' | 'hc'>('pd')
  const [key, setKey] = useState(0)
  return (
    <Workbench title="Phase diagrams & heating curves" compact={compact} mode={mode} onMode={setMode} onReset={() => setKey((k) => k + 1)}
      subtitle={<>Phase boundaries = equilibrium <SlideRef l="L12" s={47} /> · plateaus = phase changes <SlideRef l="L12" s={41} /></>}>
      <div className="ph-tabs seg">
        <button className={tab === 'pd' ? 'on' : ''} onClick={() => setTab('pd')}>Phase diagram</button>
        <button className={tab === 'hc' ? 'on' : ''} onClick={() => setTab('hc')}>Heating / cooling curve</button>
      </div>
      {tab === 'pd' ? <PhaseTab key={'pd' + key + mode} mode={mode} compact={compact} onResult={onResult} /> : <CurveTab key={'hc' + key + mode} mode={mode} compact={compact} onResult={onResult} />}
    </Workbench>
  )
}
