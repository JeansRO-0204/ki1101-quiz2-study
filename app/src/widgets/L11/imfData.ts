// Species data for the `imf` workbench. Boiling points at 1 atm in °C.
// `bpSrc` gives the slide a value comes from; 'gk' = general knowledge (CRC-style data), not on the slides.

export type Imf = 'london' | 'dd' | 'hb' | 'id' | 'iid'
export const IMF_NAME: Record<Imf, string> = {
  id: 'Ion–dipole', hb: 'Hydrogen bonding', dd: 'Dipole–dipole', iid: 'Ion–induced dipole', london: 'London dispersion',
}
/** strongest → weakest, following the ladder on L11 s35 (ion–induced dipole placed below dipole–dipole; s32 only says it "can be quite strong") */
export const IMF_LADDER: Imf[] = ['id', 'hb', 'dd', 'iid', 'london']

export interface Sp {
  id: string
  /** display formula (unicode subscripts) */
  f: string
  name: string
  group: string
  kind: 'pure' | 'pair'
  /** molar mass g/mol (pure substances) */
  mm?: number
  /** normal boiling point, °C (undefined when it doesn't boil at 1 atm) */
  bp?: number
  bpSrc?: string
  /** pure: molecule polar? pair: is the neutral partner polar? */
  polar: boolean
  /** pure: can these molecules H-bond to each other? */
  hb: boolean
  /** dipole moment in debye (general knowledge), for close calls */
  mu?: number
  shape: string
  polarWhy: string
  hbWhy: string
  /** extra remark shown once the species is finished */
  note?: string
  /** both "polar" and "nonpolar" defensible (PH₃) */
  lenient?: boolean
  /** H-bonding detail, for comparing two H-bonded liquids */
  hbNote?: string
  /** pair only */
  ion?: 'cation' | 'anion'
  partner?: string
  slide?: number
}

const atom = (id: string, name: string, mm: number, bp: number): Sp => ({
  id, f: id, name, group: 'Noble gases (s24)', kind: 'pure', mm, bp, bpSrc: 's24', polar: false, hb: false, shape: 'single atom',
  polarWhy: 'a single atom has no bonds, so it has no permanent dipole',
  hbWhy: 'there is no hydrogen at all', slide: 24,
})
const halogen = (id: string, f: string, name: string, mm: number, bp: number): Sp => ({
  id, f, name, group: 'Halogens (s24)', kind: 'pure', mm, bp, bpSrc: 's24', polar: false, hb: false, shape: 'diatomic, two identical atoms',
  polarWhy: 'both atoms are the same element, so ΔEN = 0 and the bond is nonpolar',
  hbWhy: 'there is no hydrogen at all', slide: 24,
})
const ALK_POLAR = 'C–H bonds are almost nonpolar (ΔEN ≈ 0.4 on the L8 s33 scale) and the bond dipoles cancel, so there is no net dipole'
const ALK_HB = 'every H is bonded to C, not to N, O or F'
const alkane = (id: string, f: string, name: string, mm: number, bp: number, bpSrc: string, shape = 'chain'): Sp => ({
  id, f, name, group: 'Alkanes (s25, s28)', kind: 'pure', mm, bp, bpSrc, polar: false, hb: false, shape, polarWhy: ALK_POLAR, hbWhy: ALK_HB, slide: 25,
})

export const SPECIES: Sp[] = [
  atom('He', 'Helium', 4.0, -268.6), atom('Ne', 'Neon', 20.2, -245.9), atom('Ar', 'Argon', 39.9, -185.7), atom('Kr', 'Krypton', 83.8, -152.3), atom('Xe', 'Xenon', 131.3, -107.1),
  halogen('F2', 'F₂', 'Fluorine', 38.0, -188.1), halogen('Cl2', 'Cl₂', 'Chlorine', 70.9, -34.6), halogen('Br2', 'Br₂', 'Bromine', 159.8, 58.8), halogen('I2', 'I₂', 'Iodine', 253.8, 184.4),
  alkane('CH4', 'CH₄', 'Methane', 16.0, -161.5, 's25', 'small tetrahedral molecule'),
  alkane('C2H6', 'C₂H₆', 'Ethane', 30.1, -88.6, 's25'),
  alkane('C3H8', 'C₃H₈', 'Propane', 44.1, -42.1, 's25'),
  alkane('C4H10', 'C₄H₁₀', 'Butane', 58.1, -0.5, 's25'),
  alkane('nC5', 'n-C₅H₁₂', 'n-Pentane', 72.1, 36.1, 's25, s28', 'long zig-zag chain: large contact area'),
  alkane('neoC5', 'C(CH₃)₄', 'Neopentane', 72.1, 9.5, 's28', 'compact, nearly spherical: small contact area'),
  alkane('C6H14', 'C₆H₁₄', 'Hexane', 86.2, 68.7, 's25, s26'),
  {
    id: 'HF', f: 'HF', name: 'Hydrogen fluoride', group: 'Hydrogen halides & hydrides (s16)', kind: 'pure', mm: 20.0, bp: 19.5, bpSrc: 'gk (graph on s16)', polar: true, hb: true, mu: 1.82,
    shape: 'diatomic', polarWhy: 'H–F is a very polar bond and it is the only bond, so the molecule has a net dipole', hbWhy: 'H is bonded directly to F, and F carries lone pairs',
    hbNote: 'HF makes the strongest single H-bond (F is the most electronegative) but has only one H per molecule', slide: 16,
  },
  {
    id: 'HCl', f: 'HCl', name: 'Hydrogen chloride', group: 'Hydrogen halides & hydrides (s16)', kind: 'pure', mm: 36.5, bp: -85.1, bpSrc: 'gk (graph on s16)', polar: true, hb: false, mu: 1.08,
    shape: 'diatomic', polarWhy: 'H–Cl is a polar bond (ΔEN ≈ 0.8) and the only bond, so the molecule has a net dipole',
    hbWhy: 'H is bonded to Cl, not N, O or F. Cl is too large and not electronegative enough to make an H-bond (s14)', slide: 29,
  },
  {
    id: 'HBr', f: 'HBr', name: 'Hydrogen bromide', group: 'Hydrogen halides & hydrides (s16)', kind: 'pure', mm: 80.9, bp: -66.8, bpSrc: 'gk (graph on s16)', polar: true, hb: false, mu: 0.82,
    shape: 'diatomic', polarWhy: 'H–Br is a polar bond and the only bond, so there is a net dipole',
    hbWhy: 'H is bonded to Br, not N, O or F (s14)', note: 'For heavy, weakly polar molecules like HBr most of the total attraction is actually London dispersion (general knowledge, not on the slides). The "strongest type present" is still dipole–dipole.', slide: 16,
  },
  {
    id: 'HI', f: 'HI', name: 'Hydrogen iodide', group: 'Hydrogen halides & hydrides (s16)', kind: 'pure', mm: 127.9, bp: -35.4, bpSrc: 'gk (graph on s16)', polar: true, hb: false, mu: 0.44,
    shape: 'diatomic', polarWhy: 'H–I is (weakly) polar and the only bond, so there is a small net dipole',
    hbWhy: 'H is bonded to I, not N, O or F (s14)', note: 'HI boils highest of HCl/HBr/HI even though it is the least polar: its big, polarizable I atom gives the largest London forces (s16 graph, s22).', slide: 16,
  },
  {
    id: 'H2O', f: 'H₂O', name: 'Water', group: 'Hydrogen halides & hydrides (s16)', kind: 'pure', mm: 18.0, bp: 100, bpSrc: 's16', polar: true, hb: true, mu: 1.85,
    shape: 'bent', polarWhy: 'water is bent, so the two O–H bond dipoles do not cancel', hbWhy: 'H is bonded directly to O, and O has two lone pairs',
    hbNote: 'each H₂O has two O–H hydrogens and two lone pairs, so it can make up to four H-bonds (general knowledge; the tetrahedral network is on s17)', slide: 17,
  },
  {
    id: 'H2S', f: 'H₂S', name: 'Hydrogen sulfide', group: 'Hydrogen halides & hydrides (s16)', kind: 'pure', mm: 34.1, bp: -60.3, bpSrc: 'gk (graph on s16)', polar: true, hb: false, mu: 0.97,
    shape: 'bent', polarWhy: 'H₂S is bent like water, so the S–H dipoles do not cancel', hbWhy: 'H is bonded to S, not O. S is larger and less electronegative (s14)', slide: 36,
  },
  {
    id: 'NH3', f: 'NH₃', name: 'Ammonia', group: 'Hydrogen halides & hydrides (s16)', kind: 'pure', mm: 17.0, bp: -33.3, bpSrc: 'gk (graph on s16)', polar: true, hb: true, mu: 1.47,
    shape: 'trigonal pyramidal', polarWhy: 'NH₃ is trigonal pyramidal, so the N–H dipoles add up to a net dipole', hbWhy: 'H is bonded directly to N, and N has a lone pair',
    hbNote: 'N is less electronegative than O or F and has only one lone pair, so NH₃ makes weaker / fewer H-bonds than H₂O', slide: 16,
  },
  {
    id: 'PH3', f: 'PH₃', name: 'Phosphine', group: 'Hydrogen halides & hydrides (s16)', kind: 'pure', mm: 34.0, bp: -87.7, bpSrc: 'gk (graph on s16)', polar: true, hb: false, mu: 0.58, lenient: true,
    shape: 'trigonal pyramidal', polarWhy: 'PH₃ is trigonal pyramidal with a lone pair, so it is weakly polar (μ ≈ 0.58 D, general knowledge). On the slides\' EN scale P and H are both 2.1, so "nonpolar" is also defensible; either way London forces dominate',
    hbWhy: 'H is bonded to P, not N (s14). This is why NH₃ is more viscous and boils higher than PH₃ (s50)', slide: 50,
  },
  {
    id: 'MeOH', f: 'CH₃OH', name: 'Methanol', group: 'Alcohols, ethers & other organics', kind: 'pure', mm: 32.0, bp: 64.7, bpSrc: 'gk', polar: true, hb: true, mu: 1.70,
    shape: 'bent at O', polarWhy: 'the O–H and C–O bonds are polar and the molecule is bent at O, so there is a net dipole', hbWhy: 'it has an O–H group: H on O, and O has lone pairs',
    hbNote: 'CH₃OH has one O–H per molecule, so fewer H-bonds than H₂O', slide: 36,
  },
  {
    id: 'EtOH', f: 'CH₃CH₂OH', name: 'Ethanol', group: 'Alcohols, ethers & other organics', kind: 'pure', mm: 46.1, bp: 78.4, bpSrc: 'gk', polar: true, hb: true, mu: 1.69,
    shape: 'bent at O', polarWhy: 'the O–H and C–O bonds are polar and the molecule is bent at O, so there is a net dipole', hbWhy: 'it has an O–H group: H on O, and O has lone pairs',
    hbNote: 'ethanol has one O–H per molecule plus a bigger hydrocarbon part', note: 'Slide s23 (Your Turn): the answer for CH₃CH₂OH is B, which lists H-bonding, dipole–dipole and London.', slide: 23,
  },
  {
    id: 'DME', f: 'CH₃OCH₃', name: 'Dimethyl ether', group: 'Alcohols, ethers & other organics', kind: 'pure', mm: 46.1, bp: -24.0, bpSrc: 'gk', polar: true, hb: false, mu: 1.30,
    shape: 'bent at O', polarWhy: 'it is bent at O (C–O–C), so the two C–O dipoles do not cancel',
    hbWhy: 'O has lone pairs, but every H is bonded to C. There is no O–H hydrogen to donate, so DME molecules cannot H-bond to each other',
    note: 'Ethanol and dimethyl ether are isomers (both C₂H₆O, 46 g/mol): same size, but only ethanol H-bonds, so it boils about 100 °C higher.',
  },
  {
    id: 'CH2Cl2', f: 'CH₂Cl₂', name: 'Dichloromethane', group: 'Alcohols, ethers & other organics', kind: 'pure', mm: 84.9, bp: 39.6, bpSrc: 'gk', polar: true, hb: false, mu: 1.60,
    shape: 'tetrahedral, two H and two Cl', polarWhy: 'it is tetrahedral but has two different kinds of substituents (H and Cl), so the bond dipoles do not cancel',
    hbWhy: 'the H atoms are bonded to C, not N, O or F',
  },
  {
    id: 'acetone', f: '(CH₃)₂CO', name: 'Acetone', group: 'Alcohols, ethers & other organics', kind: 'pure', mm: 58.1, bp: 56.1, bpSrc: 'gk', polar: true, hb: false, mu: 2.88,
    shape: 'trigonal planar at C=O', polarWhy: 'the C=O bond is strongly polar and nothing cancels it',
    hbWhy: 'O has lone pairs, but all six H are bonded to C, so acetone cannot H-bond to itself', note: 'Slide s49 compares acetone (dipole–dipole + London) with ethylene glycol (+ H-bonding); ethylene glycol is the more viscous one.', slide: 49,
  },
  {
    id: 'CO2', f: 'CO₂', name: 'Carbon dioxide', group: 'Symmetric molecules with polar bonds (s8)', kind: 'pure', mm: 44.0, polar: false, hb: false,
    shape: 'linear', polarWhy: 'the two C=O bonds are polar, but CO₂ is linear, so the bond dipoles cancel (s8)', hbWhy: 'there is no hydrogen at all',
    note: 'CO₂ does not boil at 1 atm: it sublimes at −78.5 °C (general knowledge; see the CO₂ phase diagram in L12).', slide: 8,
  },
  {
    id: 'CCl4', f: 'CCl₄', name: 'Carbon tetrachloride', group: 'Symmetric molecules with polar bonds (s8)', kind: 'pure', mm: 153.8, bp: 76.7, bpSrc: 'gk', polar: false, hb: false,
    shape: 'symmetric tetrahedron', polarWhy: 'the C–Cl bonds are polar, but the four of them point to the corners of a symmetric tetrahedron and cancel (s8)', hbWhy: 'there is no hydrogen at all', slide: 8,
  },
  {
    id: 'CBr4', f: 'CBr₄', name: 'Carbon tetrabromide', group: 'Symmetric molecules with polar bonds (s8)', kind: 'pure', mm: 331.6, bp: 189.5, bpSrc: 'gk', polar: false, hb: false,
    shape: 'symmetric tetrahedron', polarWhy: 'the C–Br dipoles point to the corners of a symmetric tetrahedron and cancel', hbWhy: 'there is no hydrogen at all',
    note: 'CBr₄ (331.6 g/mol, s36) has only London forces, but so many electrons that it boils at 189.5 °C, above methanol (general-knowledge data).', slide: 36,
  },
  {
    id: 'Na+', f: 'Na⁺ in H₂O', name: 'Sodium ion in water', group: 'Ions (s30–s32)', kind: 'pair', ion: 'cation', partner: 'H₂O', polar: true, hb: false, shape: 'ion surrounded by water',
    polarWhy: 'water is bent, so it has a permanent dipole', hbWhy: '', slide: 30,
  },
  {
    id: 'Cl-', f: 'Cl⁻ in H₂O', name: 'Chloride ion in water', group: 'Ions (s30–s32)', kind: 'pair', ion: 'anion', partner: 'H₂O', polar: true, hb: false, shape: 'ion surrounded by water',
    polarWhy: 'water is bent, so it has a permanent dipole', hbWhy: '', slide: 30,
  },
  {
    id: 'Al3+', f: 'Al³⁺ in H₂O', name: 'Aluminium ion in water (AlCl₃·6H₂O)', group: 'Ions (s30–s32)', kind: 'pair', ion: 'cation', partner: 'H₂O', polar: true, hb: false, shape: 'octahedron of six waters',
    polarWhy: 'water is bent, so it has a permanent dipole', hbWhy: '', note: 'In AlCl₃·6H₂O six water molecules sit at the vertices of an octahedron around Al³⁺, held by ion–dipole attraction (s31).', slide: 31,
  },
  {
    id: 'I-bz', f: 'I⁻ + C₆H₆', name: 'Iodide ion next to benzene', group: 'Ions (s30–s32)', kind: 'pair', ion: 'anion', partner: 'C₆H₆', polar: false, hb: false, shape: 'ion next to a nonpolar molecule',
    polarWhy: 'benzene is a flat, symmetric ring of C–H bonds, so it has no net dipole (general knowledge; benzene is the example on s32)', hbWhy: '', slide: 32,
  },
]

export const SP: Record<string, Sp> = Object.fromEntries(SPECIES.map((s) => [s.id, s]))

/** IMF types that must / may be ticked for a species */
export function imfSets(s: Sp): { req: Imf[]; ok: Imf[] } {
  if (s.kind === 'pair') return s.polar ? { req: ['id'], ok: ['id', 'london', 'iid'] } : { req: ['iid'], ok: ['iid', 'london'] }
  const req: Imf[] = ['london']
  if (s.polar && !s.lenient) req.push('dd')
  if (s.hb) req.push('hb')
  const ok = [...req]
  if (s.lenient) ok.push('dd')
  return { req, ok }
}
/** strongest IMF type present, by the s35 ladder; lenient species accept two answers */
export function strongest(s: Sp): Imf[] {
  if (s.kind === 'pair') return [s.polar ? 'id' : 'iid']
  if (s.hb) return ['hb']
  if (s.lenient) return ['dd', 'london']
  return [s.polar ? 'dd' : 'london']
}

export interface RankSet { label: string; ids: string[]; slide?: number; /** slide answer key (increasing bp) if it differs from measured data */ slideKey?: string[] }
export const RANK_SETS: RankSet[] = [
  { label: 'Noble gases (s24)', ids: ['Kr', 'He', 'Ar', 'Ne'], slide: 24 },
  { label: 'Halogens (s24)', ids: ['Br2', 'F2', 'I2', 'Cl2'], slide: 24 },
  { label: 'Alkane chain length (s25)', ids: ['C3H8', 'C6H14', 'CH4', 'C2H6'], slide: 25 },
  { label: 'Shape: pentane isomers (s28)', ids: ['nC5', 'C4H10', 'neoC5'], slide: 28 },
  { label: 'H-bond anomaly (s16)', ids: ['H2O', 'CH4', 'NH3', 'H2S'], slide: 16 },
  { label: 'Your Turn s29: Cl₂, HCl, F₂, HF', ids: ['HF', 'Cl2', 'F2', 'HCl'], slide: 29 },
  { label: 'Same mass, different IMFs', ids: ['EtOH', 'C3H8', 'DME'] },
  { label: 'Learning Check s36', ids: ['MeOH', 'H2S', 'CBr4', 'Ne'], slide: 36, slideKey: ['Ne', 'CBr4', 'H2S', 'MeOH'] },
  { label: 'Hydrogen halides (s16)', ids: ['HBr', 'HF', 'HI', 'HCl'], slide: 16 },
  { label: 'Polar vs nonpolar, similar mass', ids: ['C4H10', 'acetone', 'HCl', 'F2'] },
]
