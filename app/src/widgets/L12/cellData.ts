// Cubic unit cells for the L12 'unit-cell' widget: structures, site counting, a–r relations, problems.
// Conventions follow L12 slides 5 (a–r relations), 14 (site fractions), 15 (NaCl table), 16 (CsCl/ZnS/CaF2).

export type V3 = [number, number, number]
export type Site = 'corner' | 'edge' | 'face' | 'body'
export const SITES: Site[] = ['corner', 'edge', 'face', 'body']
export const SITE_FRAC: Record<Site, number> = { corner: 1 / 8, edge: 1 / 4, face: 1 / 2, body: 1 }
export const SITE_SHARED: Record<Site, number> = { corner: 8, edge: 4, face: 2, body: 1 }
export const SITE_FRAC_TXT: Record<Site, string> = { corner: '⅛', edge: '¼', face: '½', body: '1' }
export const SITE_FRAC_TEX: Record<Site, string> = { corner: '\\tfrac18', edge: '\\tfrac14', face: '\\tfrac12', body: '1' }
export const SITE_LABEL: Record<Site, string> = { corner: 'Corner', edge: 'Edge', face: 'Face', body: 'Body (inside)' }
/** Site colours for "colour by site" (iOS system palette). */
export const SITE_COLOR: Record<Site, string> = { corner: '#ff9f0a', edge: '#af52de', face: '#32ade6', body: '#34c759' }

export interface SpeciesDef {
  label: string
  /** css hex */
  color: string
  /** radius as a fraction of the edge length a (drawn size) */
  r: number
  /** fractional positions in [0,1) that generate the cell by translation */
  basis: V3[]
}

export type StructId = 'sc' | 'bcc' | 'fcc' | 'nacl' | 'cscl' | 'zns' | 'caf2'
export type RelId = 'a2r' | 'a4r3' | 'a22r' | 'a4r' | 'ar2' | 'a4r2'

export interface StructDef {
  id: StructId
  name: string
  short: string
  kind: 'metal' | 'ionic'
  species: SpeciesDef[]
  slides: number[]
  /** metals: the line along which atoms touch (fractional coords) and the a–r relation */
  touch?: [V3, V3]
  touchName?: string
  relation?: RelId
  /** nearest-neighbour distance (fraction of a) to draw sticks in lattice view */
  bond?: number
  /** ionic: formula and formula units per cell */
  formula?: string
  fu?: number
  /** coordination number (general knowledge, not on the slides) */
  cn?: string
  blurb: string
}

const FCC: V3[] = [[0, 0, 0], [0.5, 0.5, 0], [0.5, 0, 0.5], [0, 0.5, 0.5]]
const METAL = '#d9a441'
const q = 0.25, t = 0.75

export const STRUCTS: Record<StructId, StructDef> = {
  sc: {
    id: 'sc', name: 'Simple cubic', short: 'SC', kind: 'metal', slides: [5, 8, 14],
    species: [{ label: 'atom', color: METAL, r: 0.5, basis: [[0, 0, 0]] }],
    touch: [[0, 0, 0], [1, 0, 0]], touchName: 'along a cell edge', relation: 'a2r', cn: '6',
    blurb: 'One atom at each corner only. Neighbouring atoms touch along the edge, so $a = 2r$.',
  },
  bcc: {
    id: 'bcc', name: 'Body-centred cubic', short: 'BCC', kind: 'metal', slides: [5, 9, 14],
    species: [{ label: 'atom', color: METAL, r: Math.sqrt(3) / 4, basis: [[0, 0, 0], [0.5, 0.5, 0.5]] }],
    touch: [[0, 0, 0], [1, 1, 1]], touchName: 'along the body diagonal', relation: 'a4r3', bond: Math.sqrt(3) / 2, cn: '8',
    blurb: 'Corners plus one atom in the centre. Atoms touch along the body diagonal: $a\\sqrt3 = 4r$, so $a = \\dfrac{4r}{\\sqrt3}$.',
  },
  fcc: {
    id: 'fcc', name: 'Face-centred cubic', short: 'FCC', kind: 'metal', slides: [5, 9, 14, 26],
    species: [{ label: 'atom', color: METAL, r: Math.sqrt(2) / 4, basis: FCC }],
    touch: [[0, 0, 1], [1, 1, 1]], touchName: 'along a face diagonal', relation: 'a22r', cn: '12',
    blurb: 'Corners plus one atom in the centre of each face. Atoms touch along a face diagonal: $a\\sqrt2 = 4r$, so $a = 2\\sqrt2\\,r$.',
  },
  nacl: {
    id: 'nacl', name: 'Rock salt (NaCl)', short: 'NaCl', kind: 'ionic', slides: [11, 13, 15],
    species: [
      { label: 'Na⁺', color: '#8e8cd8', r: 0.17, basis: [[0.5, 0, 0], [0, 0.5, 0], [0, 0, 0.5], [0.5, 0.5, 0.5]] },
      { label: 'Cl⁻', color: '#5cb85c', r: 0.31, basis: FCC },
    ],
    bond: 0.5, formula: 'NaCl', fu: 4, cn: '6 : 6',
    blurb: 'Cl⁻ ions form a face-centred cubic cell; the smaller Na⁺ ions sit at the edge midpoints and the centre (the octahedral holes).',
  },
  cscl: {
    id: 'cscl', name: 'Cesium chloride (CsCl)', short: 'CsCl', kind: 'ionic', slides: [12, 16],
    species: [
      { label: 'Cs⁺', color: '#4a7fd4', r: 0.36, basis: [[0, 0, 0]] },
      { label: 'Cl⁻', color: '#3fb04f', r: 0.48, basis: [[0.5, 0.5, 0.5]] },
    ],
    bond: Math.sqrt(3) / 2, formula: 'CsCl', fu: 1, cn: '8 : 8',
    blurb: 'Cs⁺ at the corners and one Cl⁻ in the body centre (drawn as on slide 16). It is *not* BCC: the corner and centre ions are different.',
  },
  zns: {
    id: 'zns', name: 'Zinc sulfide (ZnS)', short: 'ZnS', kind: 'ionic', slides: [12, 16],
    species: [
      { label: 'Zn²⁺', color: '#8fb3e0', r: 0.12, basis: [[q, q, q], [t, t, q], [t, q, t], [q, t, t]] },
      { label: 'S²⁻', color: '#f2b705', r: 0.29, basis: FCC },
    ],
    bond: Math.sqrt(3) / 4, formula: 'ZnS', fu: 4, cn: '4 : 4',
    blurb: 'S²⁻ ions form a face-centred cubic cell; four Zn²⁺ ions sit completely inside it (in half of the tetrahedral holes).',
  },
  caf2: {
    id: 'caf2', name: 'Calcium fluoride (CaF₂)', short: 'CaF₂', kind: 'ionic', slides: [12, 16],
    species: [
      { label: 'Ca²⁺', color: '#c08a3e', r: 0.18, basis: FCC },
      { label: 'F⁻', color: '#d4ec6a', r: 0.235, basis: [[q, q, q], [t, q, q], [q, t, q], [q, q, t], [t, t, q], [t, q, t], [q, t, t], [t, t, t]] },
    ],
    bond: Math.sqrt(3) / 4, formula: 'CaF2', fu: 4, cn: '8 : 4',
    blurb: 'Ca²⁺ ions form a face-centred cubic cell; eight F⁻ ions sit completely inside it (in all the tetrahedral holes).',
  },
}
export const STRUCT_ORDER: StructId[] = ['sc', 'bcc', 'fcc', 'nacl', 'cscl', 'zns', 'caf2']

export interface Atom { p: V3; site: Site; sp: number }
const EPS = 1e-6
const onB = (x: number) => Math.abs(x) < EPS || Math.abs(x - 1) < EPS

export function siteOf(p: V3): Site {
  const k = p.filter(onB).length
  return k === 3 ? 'corner' : k === 2 ? 'edge' : k === 1 ? 'face' : 'body'
}

/** Every atom whose centre lies in the closed cube [0,1]³ (so a corner atom appears 8 times). */
export function atomsOf(s: StructDef): Atom[] {
  const out: Atom[] = []
  s.species.forEach((sp, i) => {
    sp.basis.forEach((b) => {
      for (let dx = 0; dx <= 1; dx++) for (let dy = 0; dy <= 1; dy++) for (let dz = 0; dz <= 1; dz++) {
        const p: V3 = [b[0] + dx, b[1] + dy, b[2] + dz]
        if (p.every((x) => x <= 1 + EPS)) out.push({ p, site: siteOf(p), sp: i })
      }
    })
  })
  return out
}

export function siteCounts(s: StructDef, sp: number): Record<Site, number> {
  const c: Record<Site, number> = { corner: 0, edge: 0, face: 0, body: 0 }
  atomsOf(s).forEach((a) => { if (a.sp === sp) c[a.site]++ })
  return c
}
export function zFromCounts(c: Record<Site, number>) {
  return SITES.reduce((acc, k) => acc + c[k] * SITE_FRAC[k], 0)
}
export function zOf(s: StructDef, sp: number) { return zFromCounts(siteCounts(s, sp)) }

/* ---------- edge–radius relations (slide 5) ---------- */
export interface RelDef { id: RelId; tex: string; /** TeX coefficient k in a = k·r */ coef: string; aOverR: number; lattice?: StructId }
export const RELS: RelDef[] = [
  { id: 'a2r', tex: 'a = 2r', coef: '2', aOverR: 2, lattice: 'sc' },
  { id: 'a4r3', tex: 'a = \\dfrac{4r}{\\sqrt3}', coef: '\\tfrac{4}{\\sqrt3}', aOverR: 4 / Math.sqrt(3), lattice: 'bcc' },
  { id: 'a22r', tex: 'a = 2\\sqrt2\\,r', coef: '2\\sqrt2', aOverR: 2 * Math.SQRT2, lattice: 'fcc' },
  { id: 'a4r', tex: 'a = 4r', coef: '4', aOverR: 4 },
  { id: 'ar2', tex: 'a = \\sqrt2\\,r', coef: '\\sqrt2', aOverR: Math.SQRT2 },
  { id: 'a4r2', tex: 'a = 4\\sqrt2\\,r', coef: '4\\sqrt2', aOverR: 4 * Math.SQRT2 },
]
export const relOf = (id: RelId) => RELS.find((r) => r.id === id)!

/* ---------- problems ---------- */
export type CellStep = 'count' | 'z' | 'fu' | 'relation' | 'solve' | 'bragg' | 'cm' | 'density'
export interface CellProblem {
  id: string
  group: 'slide' | 'count' | 'extra' | 'random'
  title: string
  structure: StructId
  /** species labels override (e.g. metal symbol, or K⁺ for KCl) */
  labels?: string[]
  stem: string
  slides?: number[]
  unit: 'pm' | 'Å'
  r?: number
  a?: number
  /** molar mass (per atom for metals, per formula unit for ionic), g/mol */
  M?: number
  bragg?: { lambda: number; theta: number; n: number }
  find?: 'a' | 'r'
  /** also ask r in pm (slide 24 asks for Å and pm) */
  alsoPm?: boolean
  /** the slide prints a different (wrong) final value */
  slidePrinted?: { value: number; why: string }
  steps: CellStep[]
  note?: string
}

const countStem = (s: StructDef) => s.kind === 'metal'
  ? `A metal crystallises in a **${s.name.toLowerCase()}** lattice. Count the atoms in one unit cell, then pick the relation between the edge length $a$ and the atomic radius $r$.`
  : `**${s.name}.** Determine the number of each type of ion in the unit cell, and the number of formula units per cell.`

export const PROBLEMS: CellProblem[] = [
  {
    id: 's29-yb', group: 'slide', title: 'Yb, FCC: r = 175 pm → a (s29)', structure: 'fcc', labels: ['Yb'], unit: 'pm', r: 175, find: 'a', slides: [29, 30],
    stem: 'Ytterbium crystallizes with a **face-centred cubic** lattice. The atomic radius of Yb is **175 pm**. Determine the unit cell length. *(Options on the slide: 495, 700, 350, 990, 247 pm.)*',
    steps: ['count', 'z', 'relation', 'solve'],
  },
  {
    id: 's24-cu', group: 'slide', title: 'Cu, FCC: a = 3.62 Å → r (s24–25)', structure: 'fcc', labels: ['Cu'], unit: 'Å', a: 3.62, find: 'r', alsoPm: true, slides: [24, 25],
    stem: 'X-ray diffraction shows copper crystallizes with a **face-centred cubic** lattice with unit cell length **3.62 Å**. What is the radius of a copper atom in ångströms and in picometres?',
    steps: ['count', 'z', 'relation', 'solve'],
  },
  {
    id: 's26-ag', group: 'slide', title: 'Ag, FCC: a = 4.07 Å → r (s26)', structure: 'fcc', labels: ['Ag'], unit: 'Å', a: 4.07, find: 'r', slides: [26],
    stem: 'Silver packs in a **face-centred cubic** fashion. The side of the unit cell is **4.07 Å**. What is the radius of a silver atom?',
    slidePrinted: { value: 0.536, why: 'Slide 26 prints r = 0.536 Å, but its own equation gives 4.07 Å ÷ 2√2 = **1.44 Å** (0.536 Å is an arithmetic slip; real Ag is 1.44 Å).' },
    steps: ['count', 'z', 'relation', 'solve'],
  },
  {
    id: 's28-kcl', group: 'slide', title: 'KCl: density from X-ray data (s28)', structure: 'nacl', labels: ['K⁺', 'Cl⁻'], unit: 'pm', M: 74.55, bragg: { lambda: 154, theta: 6.97, n: 1 }, slides: [28, 15],
    stem: 'Potassium chloride crystallizes with the **rock salt** structure. The layers of atoms corresponding to the surfaces of the unit cell diffract X-rays ($\\lambda$ = 154 pm) at $\\theta$ = 6.97° (take $n = 1$). Calculate the density in g/cm³. *(M(KCl) = 74.55 g/mol)*',
    note: 'The slide gives no worked answer. "Surfaces of the unit cell" means the diffracting planes are the cube faces, so d = a.',
    steps: ['count', 'z', 'fu', 'bragg', 'cm', 'density'],
  },
  ...(['sc', 'bcc', 'fcc', 'nacl', 'cscl', 'zns', 'caf2'] as StructId[]).map((id): CellProblem => {
    const s = STRUCTS[id]
    return {
      id: 'count-' + id, group: 'count', title: `${s.name}: count the ${s.kind === 'metal' ? 'atoms' : 'ions'}`, structure: id, unit: 'pm', slides: s.slides,
      stem: countStem(s), steps: s.kind === 'metal' ? ['count', 'z', 'relation'] : ['count', 'z', 'fu'],
    }
  }),
  {
    id: 'x-cu-rho', group: 'extra', title: 'Cu, FCC: density from a = 3.62 Å', structure: 'fcc', labels: ['Cu'], unit: 'Å', a: 3.62, M: 63.55, slides: [24],
    stem: 'Copper is **face-centred cubic** with a = **3.62 Å** (slide 24). M(Cu) = 63.55 g/mol. Calculate the density of copper in g/cm³.',
    steps: ['count', 'z', 'cm', 'density'],
  },
  {
    id: 'x-po', group: 'extra', title: 'Po, simple cubic: r → a → density', structure: 'sc', labels: ['Po'], unit: 'pm', r: 167, M: 209, find: 'a',
    stem: 'Polonium is **simple cubic** with atomic radius **167 pm**; M = 209 g/mol. Find the edge length a and the density.',
    steps: ['count', 'z', 'relation', 'solve', 'cm', 'density'],
  },
  {
    id: 'x-fe', group: 'extra', title: 'Fe, BCC: r → a → density', structure: 'bcc', labels: ['Fe'], unit: 'pm', r: 124, M: 55.85, find: 'a',
    stem: 'Iron is **body-centred cubic** with atomic radius **124 pm**; M = 55.85 g/mol. Find the edge length a and the density.',
    steps: ['count', 'z', 'relation', 'solve', 'cm', 'density'],
  },
  {
    id: 'x-al', group: 'extra', title: 'Al, FCC: r → a → density', structure: 'fcc', labels: ['Al'], unit: 'pm', r: 143, M: 26.98, find: 'a',
    stem: 'Aluminium is **face-centred cubic** with atomic radius **143 pm**; M = 26.98 g/mol. Find the edge length a and the density.',
    steps: ['count', 'z', 'relation', 'solve', 'cm', 'density'],
  },
]

/** Metals for random practice: typical literature radii (general knowledge, not on the slides). */
const METALS: { sym: string; name: string; lat: 'sc' | 'bcc' | 'fcc'; r: number; M: number }[] = [
  { sym: 'Po', name: 'Polonium', lat: 'sc', r: 167, M: 209 },
  { sym: 'Na', name: 'Sodium', lat: 'bcc', r: 186, M: 22.99 },
  { sym: 'K', name: 'Potassium', lat: 'bcc', r: 227, M: 39.1 },
  { sym: 'Cr', name: 'Chromium', lat: 'bcc', r: 128, M: 52.0 },
  { sym: 'W', name: 'Tungsten', lat: 'bcc', r: 139, M: 183.84 },
  { sym: 'Ni', name: 'Nickel', lat: 'fcc', r: 124, M: 58.69 },
  { sym: 'Au', name: 'Gold', lat: 'fcc', r: 144, M: 196.97 },
  { sym: 'Pb', name: 'Lead', lat: 'fcc', r: 175, M: 207.2 },
  { sym: 'Pt', name: 'Platinum', lat: 'fcc', r: 139, M: 195.08 },
]
export function randomProblem(seed = Math.random()): CellProblem {
  const m = METALS[Math.floor(seed * METALS.length) % METALS.length]
  const s = STRUCTS[m.lat]
  const findR = Math.random() < 0.4
  const a = Math.round(m.r * relOf(s.relation!).aOverR)
  return findR
    ? {
      id: `rand-${m.sym}-r-${Date.now()}`, group: 'random', title: `${m.name} (random)`, structure: m.lat, labels: [m.sym], unit: 'pm', a, M: m.M, find: 'r',
      stem: `${m.name} crystallizes in a **${s.name.toLowerCase()}** lattice with edge length **a = ${a} pm**; M = ${m.M} g/mol. Find the atomic radius and the density.`,
      steps: ['count', 'z', 'relation', 'solve', 'cm', 'density'], note: 'Radius and molar mass are literature values (general knowledge, not on the slides).',
    }
    : {
      id: `rand-${m.sym}-a-${Date.now()}`, group: 'random', title: `${m.name} (random)`, structure: m.lat, labels: [m.sym], unit: 'pm', r: m.r, M: m.M, find: 'a',
      stem: `${m.name} crystallizes in a **${s.name.toLowerCase()}** lattice with atomic radius **r = ${m.r} pm**; M = ${m.M} g/mol. Find the edge length and the density.`,
      steps: ['count', 'z', 'relation', 'solve', 'cm', 'density'], note: 'Radius and molar mass are literature values (general knowledge, not on the slides).',
    }
}

/* ---------- derived answers ---------- */
export const NA = 6.022e23
export const toCm = (unit: 'pm' | 'Å') => (unit === 'pm' ? 1e-10 : 1e-8)
export const sinDeg = (d: number) => Math.sin((d * Math.PI) / 180)

export interface CellAnswers {
  struct: StructDef
  labels: string[]
  counts: Record<Site, number>[]
  z: number[]
  /** formula units (ionic) or atoms (metal) per cell: the Z used in the density */
  zRho: number
  /** a in the problem unit */
  a?: number
  r?: number
  aCm?: number
  mass?: number
  vol?: number
  rho?: number
}
export function answersOf(p: CellProblem): CellAnswers {
  const struct = STRUCTS[p.structure]
  const labels = struct.species.map((sp, i) => p.labels?.[i] ?? sp.label)
  const counts = struct.species.map((_, i) => siteCounts(struct, i))
  const z = counts.map(zFromCounts)
  const zRho = struct.kind === 'ionic' ? struct.fu! : z[0]
  const k = struct.relation ? relOf(struct.relation).aOverR : NaN
  let a = p.a, r = p.r
  if (p.bragg) a = (p.bragg.n * p.bragg.lambda) / (2 * sinDeg(p.bragg.theta))
  if (a == null && r != null) a = r * k
  if (r == null && a != null && struct.kind === 'metal') r = a / k
  const out: CellAnswers = { struct, labels, counts, z, zRho, a, r }
  if (a != null) {
    out.aCm = a * toCm(p.unit)
    if (p.M != null) {
      out.mass = (zRho * p.M) / NA
      out.vol = out.aCm ** 3
      out.rho = out.mass / out.vol
    }
  }
  return out
}
