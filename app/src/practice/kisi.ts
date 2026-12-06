// Kisi-kisi UAS: the final-exam outline a lecturer gave the SF (Farmasi) class, mapped onto the site's topics and generators.
// Mock can build its paper from this blueprint (in this order: the lecturer said no. 1 is the easiest).
import { WIDGET } from '../registry'
import type { Question } from '../types'
import { GEN_BY_ID } from './generators'
import { POOL_Q, shuffled } from './pool'

export interface KisiItem {
  id: string
  title: string
  /** the outline's own words */
  orig: string
  /** what the lecturer added about it, if anything */
  note?: string
  /** `${lecture}|${topic}` keys from the question bank */
  topics: string[]
  /** generator ids (Drill) */
  gens: string[]
}

export const KISI: KisiItem[] = [
  {
    id: 'lewis', title: 'Lewis structures & molecular shape', orig: 'Paling mudah: struktur Lewis dan bentuk molekul',
    note: 'The lecturer called this the easiest question.',
    topics: ['L9|Lewis structures', 'L9|Formal charge', 'L9|Resonance', 'L9|Resonance & delocalisation', 'L9|Lewis symbols', 'L9|Covalent bonding', 'L10|VSEPR shapes', 'L10|Molecular polarity', 'L10|Hybridization'],
    gens: ['valence-e', 'formal-charge', 'vsepr-shape', 'hybridization'],
  },
  {
    id: 'imf', title: 'Intermolecular forces: which interactions occur', orig: 'Interaksi antarmolekul (jenis interaksi apa yang terjadi)',
    note: 'Could be SF₆ (octahedral, nonpolar, so London only). Check the molecules on Pak Rukman’s L11 slides.',
    topics: ['L11|Identifying & ranking IMFs', 'L11|Hydrogen bonding', 'L11|Dipole–dipole forces', 'L11|London dispersion forces', 'L11|Molecular shape & London forces', 'L11|Ion–dipole & ion–induced dipole', 'L11|States of matter & IMFs', 'L11|Viscosity & solubility'],
    gens: ['l11-imf-identify', 'l11-bp-rank', 'l11-imf-pair'],
  },
  {
    id: 'mo', title: 'MO diagrams & orbitals', orig: 'MO, orbital',
    topics: ['L10|MO theory', 'L10|Sigma & pi bonds', 'L7|Quantum numbers'],
    gens: ['mo-bond-order', 'mo-magnetism', 'mo-compare', 'quantum-numbers', 'orbital-counts'],
  },
  {
    id: 'emission', title: 'Electron emission; paramagnetic vs diamagnetic', orig: 'Emisi elektron, paramagnetik diamagnetik',
    topics: ['L7|Line spectra & Bohr', 'L7|Electron configuration', 'L8|Ion configurations'],
    gens: ['bohr-transition', 'h-series', 'unpaired', 'econfig'],
  },
  {
    id: 'photon', title: 'Photon energy', orig: 'Energi foton',
    topics: ['L7|Light & photons', 'L7|Photoelectric effect'],
    gens: ['photon-energy', 'wave-nu', 'photoelectric'],
  },
  {
    id: 'cells', title: 'Cubic cells (sc, bcc, fcc…): atoms per cell, mass, radius, packing', orig: 'Bentuk fcc, bcc, dll; berapa atom, massa, jari-jari, packing',
    note: 'The solid will have two different particles, so the slide shortcut for packing won’t work. Always compute V(spheres) ÷ V(cube).',
    topics: ['L12|Cubic unit cells', 'L12|Counting atoms per unit cell', 'L12|Atomic radius & density from unit cells', 'L12|Close packing of spheres', 'L12|Ionic crystal lattices'],
    gens: ['l12-packing', 'l12-cell-count', 'l12-cell-geometry', 'l12-packing'],
  },
  {
    id: 'phase', title: 'Clausius–Clapeyron & solid–liquid–gas phase diagram', orig: 'Persamaan Clausius–Clapeyron dan diagram fasa (padat, cair, gas)',
    topics: ['L12|Phase diagrams & supercritical fluids', 'L12|Vapor pressure of solids & boiling point', 'L12|Le Chatelier & liquid–vapor equilibrium'],
    gens: ['l12-clausius', 'l12-phase-state', 'l12-clausius'],
  },
  {
    id: 'bond', title: 'Bond energies', orig: 'Energi ikatan',
    note: 'The lecturer said anything already tested in the KBF won’t come up again in the UAS. Untick this if bond energy was in your KBF.',
    topics: ['L9|Bond properties'],
    gens: ['bond-energy'],
  },
]

const usable = (q: Question, open = false) => (open || q.kind !== 'open') && (q.kind !== 'widget' || WIDGET.has(q.widget))
const inItem = (it: KisiItem, q: Pick<Question, 'lecture' | 'topic'>) => it.topics.includes(`${q.lecture}|${q.topic}`)

/** Bank questions available for an item (for the composition panel). */
export const kisiBankCount = (it: KisiItem, open = false) => POOL_Q.filter((q) => usable(q, open) && inItem(it, q)).length

/** Your accuracy on an item, from logged attempts (bank topics plus the item's generators). */
export function kisiStats(it: KisiItem, attempts: { lecture: string; topic: string; correct: boolean; gen?: string }[]) {
  const mine = attempts.filter((a) => (a.gen ? it.gens.includes(a.gen) : inItem(it, { lecture: a.lecture as Question['lecture'], topic: a.topic })))
  return { n: mine.length, acc: mine.length ? mine.filter((a) => a.correct).length / mine.length : 0 }
}

/** Split n across the chosen items as evenly as possible; earlier (easier) items get any remainder. */
export function allocateKisi(n: number, ids: string[]): Record<string, number> {
  const items = KISI.filter((k) => ids.includes(k.id))
  const out: Record<string, number> = {}
  items.forEach((k, i) => { out[k.id] = Math.floor(n / items.length) + (i < n % items.length ? 1 : 0) })
  return out
}

/**
 * A question set that follows the kisi-kisi: one block per ticked item, about half bank and half generated.
 * `open` adds the drawing/explain questions (self-checked, so practice only); `mixed` shuffles across items.
 */
export function buildKisiSet(n: number, ids: string[], opts: { open?: boolean; mixed?: boolean } = {}): Question[] {
  const alloc = allocateKisi(n, ids)
  const out: Question[] = []
  for (const it of KISI) {
    const want = alloc[it.id]
    if (!want) continue
    const bank = shuffled(POOL_Q.filter((q) => usable(q, opts.open) && inItem(it, q)))
    const gens = shuffled(it.gens.map((g) => GEN_BY_ID.get(g)).filter((g) => g != null))
    const picked = bank.slice(0, Math.ceil(want / 2))
    for (let i = 0; picked.length < want && gens.length && i < 50; i++) picked.push(gens[i % gens.length].make())
    for (const q of bank) { if (picked.length >= want) break; if (!picked.includes(q)) picked.push(q) }
    out.push(...shuffled(picked))
  }
  return opts.mixed ? shuffled(out) : out
}
export const buildKisiMock = (n: number, ids: string[]) => buildKisiSet(n, ids)
