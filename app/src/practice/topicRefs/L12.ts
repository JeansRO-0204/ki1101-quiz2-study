// Topic → Materials sections for L12 questions (used by hints and solutions to link back to the notes).
// Keys must match the TOP strings in ../bank/L12.ts and the generator topics in ../gen/L12.ts.
import type { Ref } from '../refs'

const S = (id: string, title: string): Ref => ({ lecture: 'L12', id, title })

const types = S('solid-types', 'Crystalline vs amorphous solids; unit cell and lattice')
const cubic = S('cubic-cells', 'Cubic unit cells: simple, body-centered and face-centered')
const pack = S('close-packing', 'Close packing of spheres')
const count = S('counting-atoms', 'Counting atoms per unit cell')
const ionic = S('ionic-lattices', 'Ionic solids: NaCl, CsCl, ZnS and CaF₂')
const bragg = S('xray-bragg', 'X-ray diffraction and the Bragg equation')
const geom = S('cell-geometry', 'From diffraction data to atomic radius and density')
const xtal = S('crystal-types', 'Ionic, covalent, metallic and molecular crystals')
const bp = S('vapor-pressure-bp', 'Vapor pressure of solids, boiling point and hydrogen bonding')
const heat = S('heating-cooling', 'Heating and cooling curves; energies of phase changes')
const lech = S('le-chatelier', "Le Chatelier's principle and the liquid–vapor equilibrium")
const phase = S('phase-diagrams', 'Phase diagrams: water, CO₂, triple point, critical point, supercritical fluid')

export const REFS: Record<string, Ref[]> = {
  'Crystalline & amorphous solids': [types],
  'Cubic unit cells': [cubic, geom],
  'Close packing of spheres': [pack],
  'Counting atoms per unit cell': [count, ionic],
  'Ionic crystal lattices': [ionic, count],
  'X-ray diffraction & Bragg equation': [bragg],
  'Atomic radius & density from unit cells': [geom, cubic],
  'Types of crystalline solids': [xtal],
  'Vapor pressure of solids & boiling point': [bp],
  'Heating curves & phase-change energies': [heat],
  'Le Chatelier & liquid–vapor equilibrium': [lech, phase],
  'Phase diagrams & supercritical fluids': [phase],
  // Topics logged by the L12 widgets (recordAttempt)
  'Unit cells': [cubic, count, geom],
  'X-ray diffraction': [bragg, geom],
  'Phase diagrams': [phase],
  'Heating & cooling curves': [heat],
}
