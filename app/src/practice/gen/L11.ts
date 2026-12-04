// Parameterised question generators for L11 (Drill and Mock). Imports only the Generator type (a value import from
// ../generators would create a cycle), so the small helpers are copied here.
import type { Generator } from '../generators'
import type { MCQ, NumericQ, OrderQ, Question } from '../../types'
import { TOP } from '../bank/L11'

/* ---------- helpers ---------- */
const R = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1))
const pick = <T,>(xs: readonly T[]): T => xs[R(0, xs.length - 1)]
function shuffle<T>(xs: readonly T[]): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
const sample = <T,>(xs: readonly T[], k: number) => shuffle(xs).slice(0, k)
let uid = 0
const newId = (g: string) => `gen:${g}:${Date.now().toString(36)}${(uid++).toString(36)}`
const round = (x: number, sig: number) => Number(x.toPrecision(sig))

type Base = Pick<Question, 'id' | 'lecture' | 'topic' | 'source' | 'stem' | 'explanation' | 'difficulty' | 'hints' | 'work'>
function base(g: Generator, stem: string, explanation: string, difficulty: 1 | 2 | 3, hints: string[], work: string[]): Base {
  return { id: newId(g.id), lecture: 'L11', topic: g.topic, source: 'generated', stem, explanation, difficulty, hints, work }
}
function mcqShuffled(b: Base, correct: string, wrong: string[]): MCQ {
  const opts = shuffle([correct, ...wrong])
  return { ...b, kind: 'mcq', options: opts, answer: [opts.indexOf(correct)] }
}

/* ---------- molecule data ----------
 * type: strongest IMF (0 London, 1 dipole–dipole, 2 hydrogen bonding). e: total electrons (London size proxy).
 * bp in °C at 1 atm; src says where the value comes from (slides first, else general knowledge). */
type IMFType = 0 | 1 | 2
interface Mol { f: string; name: string; type: IMFType; e: number; bp: number; src: string; why: string }
const POLAR_WHY = {
  hb: (x: string) => `has H bonded directly to ${x}, so it **hydrogen-bonds** (plus dipole–dipole and London)`,
  dd: (s: string) => `is ${s} and polar, with no H on N/O/F, so **dipole–dipole** + London`,
  lon: (s: string) => `is ${s} and nonpolar, so **London forces only**`,
}
const MOLS: Mol[] = [
  { f: 'He', name: 'helium', type: 0, e: 2, bp: -268.6, src: 's24', why: POLAR_WHY.lon('a single atom') },
  { f: 'Ne', name: 'neon', type: 0, e: 10, bp: -245.9, src: 's24', why: POLAR_WHY.lon('a single atom') },
  { f: 'Ar', name: 'argon', type: 0, e: 18, bp: -185.7, src: 's24', why: POLAR_WHY.lon('a single atom') },
  { f: 'Kr', name: 'krypton', type: 0, e: 36, bp: -152.3, src: 's24', why: POLAR_WHY.lon('a single atom') },
  { f: 'Xe', name: 'xenon', type: 0, e: 54, bp: -107.1, src: 's24', why: POLAR_WHY.lon('a single atom') },
  { f: 'F₂', name: 'fluorine', type: 0, e: 18, bp: -188.1, src: 's24', why: POLAR_WHY.lon('a homonuclear diatomic') },
  { f: 'Cl₂', name: 'chlorine', type: 0, e: 34, bp: -34.6, src: 's24', why: POLAR_WHY.lon('a homonuclear diatomic') },
  { f: 'Br₂', name: 'bromine', type: 0, e: 70, bp: 58.8, src: 's24', why: POLAR_WHY.lon('a homonuclear diatomic') },
  { f: 'I₂', name: 'iodine', type: 0, e: 106, bp: 184.4, src: 's24', why: POLAR_WHY.lon('a homonuclear diatomic') },
  { f: 'CH₄', name: 'methane', type: 0, e: 10, bp: -161.5, src: 's25', why: POLAR_WHY.lon('a symmetric tetrahedron') },
  { f: 'C₂H₆', name: 'ethane', type: 0, e: 18, bp: -88.6, src: 's25', why: POLAR_WHY.lon('a hydrocarbon') },
  { f: 'C₃H₈', name: 'propane', type: 0, e: 26, bp: -42.1, src: 's25', why: POLAR_WHY.lon('a hydrocarbon') },
  { f: 'C₄H₁₀', name: 'butane', type: 0, e: 34, bp: -0.5, src: 's25', why: POLAR_WHY.lon('a hydrocarbon') },
  { f: 'C₅H₁₂', name: 'pentane', type: 0, e: 42, bp: 36.1, src: 's25', why: POLAR_WHY.lon('a hydrocarbon') },
  { f: 'C₆H₁₄', name: 'hexane', type: 0, e: 50, bp: 68.7, src: 's25', why: POLAR_WHY.lon('a hydrocarbon') },
  { f: 'CCl₄', name: 'carbon tetrachloride', type: 0, e: 74, bp: 76.7, src: 'general knowledge', why: POLAR_WHY.lon('a symmetric tetrahedron (C–Cl dipoles cancel)') },
  { f: 'SF₆', name: 'sulfur hexafluoride', type: 0, e: 70, bp: -64, src: 'general knowledge; sublimes', why: POLAR_WHY.lon('a symmetric octahedron (L10 s23: the six S–F dipoles cancel)') },
  { f: 'CO₂', name: 'carbon dioxide', type: 0, e: 22, bp: -78.5, src: 'general knowledge; sublimes', why: POLAR_WHY.lon('linear (the two C=O dipoles cancel)') },
  { f: 'H₂S', name: 'hydrogen sulfide', type: 1, e: 18, bp: -60, src: 's16 graph', why: POLAR_WHY.dd('bent') },
  { f: 'H₂Se', name: 'hydrogen selenide', type: 1, e: 36, bp: -41, src: 's16 graph', why: POLAR_WHY.dd('bent') },
  { f: 'PH₃', name: 'phosphine', type: 1, e: 18, bp: -88, src: 's16 graph', why: POLAR_WHY.dd('trigonal pyramidal') },
  { f: 'HCl', name: 'hydrogen chloride', type: 1, e: 18, bp: -85, src: 's16 graph', why: POLAR_WHY.dd('a heteronuclear diatomic') },
  { f: 'HBr', name: 'hydrogen bromide', type: 1, e: 36, bp: -67, src: 's16 graph', why: POLAR_WHY.dd('a heteronuclear diatomic') },
  { f: 'HI', name: 'hydrogen iodide', type: 1, e: 54, bp: -35, src: 's16 graph', why: POLAR_WHY.dd('a heteronuclear diatomic') },
  { f: 'CH₃Cl', name: 'chloromethane', type: 1, e: 26, bp: -24, src: 'general knowledge', why: POLAR_WHY.dd('an unsymmetric tetrahedron') },
  { f: 'CH₃COCH₃', name: 'acetone', type: 1, e: 32, bp: 56, src: 'general knowledge', why: POLAR_WHY.dd('polar (C=O)') },
  { f: 'H₂O', name: 'water', type: 2, e: 10, bp: 100, src: 's16', why: POLAR_WHY.hb('O') },
  { f: 'NH₃', name: 'ammonia', type: 2, e: 10, bp: -33, src: 's16 graph', why: POLAR_WHY.hb('N') },
  { f: 'HF', name: 'hydrogen fluoride', type: 2, e: 10, bp: 20, src: 's16 graph', why: POLAR_WHY.hb('F') },
  { f: 'CH₃OH', name: 'methanol', type: 2, e: 18, bp: 65, src: 'general knowledge', why: POLAR_WHY.hb('O (the O–H group)') },
  { f: 'CH₃CH₂OH', name: 'ethanol', type: 2, e: 26, bp: 78, src: 'general knowledge', why: POLAR_WHY.hb('O (the O–H group)') },
]
const ATOMS = ['He', 'Ne', 'Ar', 'Kr', 'Xe']
const TYPE_NAME = ['London dispersion', 'dipole–dipole', 'hydrogen bonding'] as const
const ALL_IMFS = ['London forces only', 'Dipole–dipole and London', 'Hydrogen bonding, dipole–dipole and London']

/** Rule used in class: stronger IMF type first, then more electrons (bigger, more polarizable). */
const ruleCmp = (a: Mol, b: Mol) => a.type - b.type || a.e - b.e
/** A set is fair if the rule ranks it unambiguously and agrees with the real boiling points (gaps ≥ 8 °C). */
function fairSet(set: Mol[]): boolean {
  const byRule = [...set].sort(ruleCmp)
  for (let i = 1; i < byRule.length; i++) {
    const a = byRule[i - 1], b = byRule[i]
    if (a.type === b.type && a.e === b.e) return false
    if (b.bp - a.bp < 8) return false
  }
  return true
}
function fairSample(k: number, pool: Mol[] = MOLS): Mol[] {
  for (let i = 0; i < 300; i++) {
    const s = sample(pool, k)
    if (fairSet(s)) return s
  }
  return [MOLS.find((m) => m.f === 'CH₄')!, MOLS.find((m) => m.f === 'H₂S')!, MOLS.find((m) => m.f === 'H₂O')!].slice(0, k)
}
const bpNote = (m: Mol) => `${m.bp} °C (${m.src})`
const usesGK = (ms: Mol[]) => ms.some((m) => m.src.startsWith('general'))

/* ---------- 1. identify the IMFs present ---------- */
const gIdentify: Generator = {
  id: 'l11-imf-identify', title: 'Which IMFs are present?', lecture: 'L11', topic: TOP.rank, kind: 'mcq',
  make() {
    // PH₃ is left out: on the slides' EN scale P and H are both 2.1, so "polar or not" has no single defensible key.
    const m = pick(MOLS.filter((x) => x.f !== 'PH₃'))
    const askStrongest = Math.random() < 0.4
    const work = [
      `Ions? No: ${m.f} is a neutral ${ATOMS.includes(m.f) ? 'atom' : 'molecule'}.`,
      `Polar? H on N, O or F? ${m.f} ${m.why}.`,
      `London forces are always present (s20).`,
    ]
    const hints = ['Use the procedure: ions? → polar (shape + EN)? → H bonded directly to N, O or F?', 'A molecule with polar bonds can still be nonpolar if it is symmetric (s8).']
    if (askStrongest) {
      const correct = TYPE_NAME[m.type]
      const b = base(gIdentify, `What is the **strongest** intermolecular force between molecules of ${m.name}, ${m.f}?`,
        `${m.f} ${m.why}. The strongest of these is **${correct}**. (Strength order, s35: ion–dipole > H-bonding > dipole–dipole > London.)${m.type === 1 && m.e >= 36 ? ` For a large, weakly polar molecule like ${m.f}, most of the actual attraction energy is London dispersion (general knowledge, not on the slides); the "strongest type present" by the s35 ladder is still dipole–dipole.` : ''}`, 1, hints, [...work, `Strongest: **${correct}**.`])
      return mcqShuffled(b, correct, ['ion–dipole', ...TYPE_NAME.filter((t) => t !== correct)])
    }
    const correct = ALL_IMFS[m.type]
    const b = base(gIdentify, `List **all** the intermolecular forces present in ${m.name}, ${m.f}.`,
      `${m.f} ${m.why}. London forces act between all molecules (s20), and any molecule that hydrogen-bonds is also polar, so it has dipole–dipole forces too (s23).\n\n**${correct}**.`, 1, hints, [...work, `All forces: **${correct}**.`])
    return mcqShuffled(b, correct, [...ALL_IMFS.filter((t) => t !== correct), 'Hydrogen bonding only', 'Ion–dipole and London'].slice(0, 4))
  },
}

/* ---------- 2. rank boiling points ---------- */
const gRank: Generator = {
  id: 'l11-bp-rank', title: 'Rank boiling points from IMFs', lecture: 'L11', topic: TOP.rank, kind: 'mixed',
  make() {
    const k = pick([3, 4, 4])
    const set = fairSample(k)
    const sorted = [...set].sort(ruleCmp)
    const lines = sorted.map((m) => `- ${m.f}: ${m.why}; ${m.e} electrons. bp ${bpNote(m)}.`).join('\n')
    const gk = usesGK(set) ? '\n\n*Some boiling points are general knowledge (not on the slides); the s16 values are read off the slide graph.*' : ''
    const explanation = `Find the strongest force in each, then rank by force type (H-bonding > dipole–dipole > London, s35); for the same force type, more electrons (bigger, more polarizable) → higher bp (s22, s24–s25).\n\n${lines}\n\nLowest → highest: **${sorted.map((m) => m.f).join(' < ')}**.${gk}`
    const hints = ['Identify the strongest IMF in each substance first.', 'If two substances have the same strongest IMF, compare their sizes (number of electrons).']
    const work = [...sorted.map((m) => `${m.f}: strongest IMF ${TYPE_NAME[m.type]}, ${m.e} e⁻.`), `Order (lowest → highest bp): ${sorted.map((m) => m.f).join(' < ')}.`]
    if (Math.random() < 0.5) {
      const b = base(gRank, `Rank by **boiling point**, lowest first: ${set.map((m) => m.f).join(', ')}.`, explanation, k === 4 ? 3 : 2, hints, work)
      const q: OrderQ = { ...b, kind: 'order', items: set.map((m) => m.f), answer: sorted.map((m) => set.indexOf(m)), ends: ['lowest bp', 'highest bp'] }
      return q
    }
    const high = Math.random() < 0.6
    const target = high ? sorted[sorted.length - 1] : sorted[0]
    const b = base(gRank, `Which substance has the **${high ? 'highest' : 'lowest'}** boiling point: ${set.map((m) => m.f).join(', ')}?`, explanation, 2, hints, work)
    return mcqShuffled(b, target.f, set.filter((m) => m !== target).map((m) => m.f))
  },
}

/* ---------- 3. strongest attraction between two particles (incl. ions) ---------- */
interface Partner { f: string; kind: 'ion' | 'polar' | 'nonpolar'; hb?: boolean }
const IONS: Partner[] = ['Na⁺', 'K⁺', 'Mg²⁺', 'Al³⁺', 'Cl⁻', 'Br⁻', 'I⁻', 'Ca²⁺'].map((f) => ({ f, kind: 'ion' }))
const POLAR: Partner[] = [{ f: 'H₂O', kind: 'polar', hb: true }, { f: 'NH₃', kind: 'polar', hb: true }, { f: 'CH₃OH', kind: 'polar', hb: true }, { f: 'HCl', kind: 'polar' }, { f: 'CH₃Cl', kind: 'polar' }, { f: 'H₂S', kind: 'polar' }, { f: 'acetone', kind: 'polar' }]
const NONPOLAR: Partner[] = ['CH₄', 'C₆H₆ (benzene)', 'CCl₄', 'CO₂', 'I₂', 'C₆H₁₄ (hexane)'].map((f) => ({ f, kind: 'nonpolar' }))
const PAIR_TYPES = ['ion–dipole', 'ion–induced dipole', 'hydrogen bonding', 'dipole–dipole', 'London dispersion'] as const
const gPair: Generator = {
  id: 'l11-imf-pair', title: 'Strongest attraction between two particles', lecture: 'L11', topic: TOP.ion, kind: 'mcq',
  make() {
    const mode = pick(['ion-polar', 'ion-nonpolar', 'same', 'same'] as const)
    let a: Partner, b: Partner, ans: (typeof PAIR_TYPES)[number], why: string
    if (mode === 'ion-polar') {
      a = pick(IONS); b = pick(POLAR); ans = 'ion–dipole'
      why = `${a.f} is an ion and ${b.f} is polar: the ion attracts the oppositely charged end of the permanent dipole (${a.f.includes('⁺') ? 'δ− end toward the cation' : 'δ+ end toward the anion'}) (s30). Ion–dipole is the strongest IMF (s34).`
    } else if (mode === 'ion-nonpolar') {
      a = pick(IONS); b = pick(NONPOLAR); ans = 'ion–induced dipole'
      why = `${a.f} is an ion but ${b.f} is nonpolar, so there is no permanent dipole to attract. The ion's charge distorts the electron cloud and **induces** a dipole: ion–induced dipole, depending on the ion charge and the neighbour's polarizability (s32).`
    } else {
      a = b = pick([...POLAR, ...NONPOLAR])
      ans = a.kind === 'nonpolar' ? 'London dispersion' : a.hb ? 'hydrogen bonding' : 'dipole–dipole'
      why = a.kind === 'nonpolar' ? `${a.f} is nonpolar, so only London forces act between its molecules (s20).`
        : a.hb ? `${a.f} has H bonded directly to N or O, so its molecules hydrogen-bond (s14).` : `${a.f} is polar but has no H on N, O or F, so the strongest force is dipole–dipole (s11).`
    }
    const pairText = a === b ? `two ${a.f} molecules` : `${a.f} and ${b.f}`
    const B = base(gPair, `What is the **strongest** type of attraction between ${pairText}?`, why, 2,
      ['Is either particle an ion? If so, is the partner polar or nonpolar?', 'With no ions: is the molecule polar? Is H bonded to N, O or F?'],
      [`Ions present? ${a.kind === 'ion' ? `Yes: ${a.f}.` : 'No.'}`, `Partner: ${b.kind === 'ion' ? 'ion' : b.kind}${b.hb ? ', with H on N/O' : ''}.`, `→ **${ans}**.`])
    return mcqShuffled(B, ans, PAIR_TYPES.filter((t) => t !== ans).slice(0, 4))
  },
}

/* ---------- 4. distance dependence ---------- */
const gDist: Generator = {
  id: 'l11-imf-distance', title: 'IMF vs distance (1/d³, 1/d⁶)', lecture: 'L11', topic: TOP.lon, kind: 'numeric',
  make() {
    const dd = Math.random() < 0.5
    const n = dd ? 3 : 6
    const k = pick([1.5, 2, 2.5, 3, 4])
    const farther = Math.random() < 0.7
    const factor = round(k ** n, 4)
    const name = dd ? 'dipole–dipole attraction' : 'London dispersion attraction'
    const stem = farther
      ? `The ${name} falls off as $1/d^{${n}}$ (${dd ? 's13' : 's20'}). If the distance between the molecules increases by a factor of **${k}**, by what factor does the attraction **decrease**?`
      : `The ${name} falls off as $1/d^{${n}}$ (${dd ? 's13' : 's20'}). If the distance between the molecules is reduced to **1/${k}** of its value, by what factor does the attraction **increase**?`
    const b = base(gDist, stem,
      `$F\\propto 1/d^{${n}}$, so $\\dfrac{F_{new}}{F_{old}} = \\left(\\dfrac{d_{old}}{d_{new}}\\right)^{${n}} = ${farther ? `(1/${k})^{${n}}` : `${k}^{${n}}`}$.\n\nThe attraction ${farther ? 'decreases' : 'increases'} by a factor of $${k}^{${n}} = ${factor}$.${dd ? '' : ' London forces are extremely short-range, which is why contact area (molecular shape) matters so much (s27).'}`,
      2, [`Write $F_{new}/F_{old}$ using $F\\propto 1/d^{${n}}$.`, 'Raise the distance ratio to the power, then take the reciprocal if needed.'],
      [`$F\\propto1/d^{${n}}$.`, `Ratio $=${k}^{${n}}$.`, `$= ${factor}$.`])
    const q: NumericQ = { ...b, kind: 'numeric', answer: factor, tol: { rel: 0.02 } }
    return q
  },
}

/* ---------- 5. evaporation & equilibrium comparisons ---------- */
const LIQUIDS = MOLS.filter((m) => m.bp > 30 && m.bp < 120) // liquids at room temperature
const gEvap: Generator = {
  id: 'l11-evap-compare', title: 'Evaporation rate & KE distribution', lecture: 'L11', topic: TOP.evap, kind: 'mcq',
  make() {
    if (Math.random() < 0.25) {
      const m = pick(LIQUIDS)
      const [t1, t2] = [R(1, 3) * 5, R(5, 7) * 5] // 5–15 °C vs 25–35 °C: below every LIQUIDS bp (lowest: pentane 36.1 °C)
      const b = base(gEvap, `The same open dish of ${m.name} (${m.f}) is kept at ${t1} °C and then at ${t2} °C. At which temperature is the rate of evaporation **per unit surface area** greater, and why?`,
        `At higher $T$ the kinetic-energy distribution spreads to higher energies, so a **larger fraction of molecules has enough KE to escape** (s56). The IMFs (and so the minimum escape energy) are the same, so the rate is greater at **${t2} °C**.`, 1,
        ['The IMFs are the same at both temperatures. What changes about the molecules?'], [`Same liquid → same minimum escape KE.`, `Higher T → larger fraction above it (s56).`, `Faster at ${t2} °C.`])
      return mcqShuffled(b, `${t2} °C: a larger fraction of molecules has enough KE to escape`, [
        `${t1} °C: the IMFs are weaker at low temperature`,
        'Both: the rate depends only on the strength of the IMFs',
        `${t2} °C: the IMFs become stronger at higher temperature`,
      ])
    }
    let pair: Mol[] = []
    for (let i = 0; i < 200; i++) { pair = sample(LIQUIDS, 2); if (fairSet(pair)) break }
    if (!fairSet(pair)) pair = LIQUIDS.filter((m) => m.f === 'C₅H₁₂' || m.f === 'H₂O')
    const [weak, strong] = [...pair].sort(ruleCmp)
    const mode = pick(['faster', 'area', 'vapour'] as const)
    const stems = {
      faster: `At the same temperature and surface area, which liquid evaporates **faster**: ${pair[0].f} or ${pair[1].f}?`,
      area: `On a kinetic-energy distribution graph at the same temperature (like s57), which liquid has the **larger fraction** of molecules with enough KE to escape: ${pair[0].f} or ${pair[1].f}?`,
      vapour: `${pair[0].f} and ${pair[1].f} are each sealed in identical containers at the same temperature and reach dynamic equilibrium. Which has the **larger fraction of its molecules in the vapour**?`,
    }
    const ruleLine = mode === 'vapour'
      ? 'The fraction in the condensed state is higher when the IMFs are higher (s58), so the liquid with the weaker IMFs has more in the vapour.'
      : 'Weaker IMFs → lower minimum KE needed to escape → larger shaded fraction → faster evaporation (s55, s57).'
    const gk = usesGK(pair) ? ' Some bp values are general knowledge, not on the slides.' : ''
    const b = base(gEvap, stems[mode],
      `- ${weak.f} ${weak.why} (${weak.e} e⁻).\n- ${strong.f} ${strong.why} (${strong.e} e⁻).\n\n${weak.f} has the **weaker** IMFs (consistent with its lower bp, ${bpNote(weak)} vs ${bpNote(strong)}).${gk}\n\n${ruleLine} Answer: **${weak.f}**.`, 2,
      ['First decide which liquid has the weaker intermolecular forces.', 'Weaker IMFs mean less kinetic energy is needed for a molecule to escape the liquid.'],
      [`${weak.f}: ${TYPE_NAME[weak.type]}, ${weak.e} e⁻. ${strong.f}: ${TYPE_NAME[strong.type]}, ${strong.e} e⁻.`, `Weaker IMFs: ${weak.f}.`, ruleLine, `→ **${weak.f}**.`])
    return mcqShuffled(b, weak.f, [strong.f, 'They are the same, because the temperature is the same'])
  },
}

export const generators: Generator[] = [gIdentify, gRank, gPair, gDist, gEvap]
