// Topic → Materials sections for L11 questions (used by hints and solutions to link back to the notes).
import type { Ref } from '../refs'

const S = (id: string, title: string): Ref => ({ lecture: 'L11', id, title })
const SEC = {
  states: S('states-and-imf', 'States of matter: kinetic energy vs intermolecular forces'),
  dd: S('dipole-dipole', 'Polar molecules and dipole–dipole attractions'),
  hb: S('hydrogen-bonds', 'Hydrogen bonds'),
  lon: S('london-dispersion', 'London dispersion forces and polarizability'),
  shape: S('shape-effect', 'Molecular shape: contact area and London forces'),
  ion: S('ion-dipole', 'Ion–dipole and ion–induced dipole attractions'),
  rank: S('imf-ranking', 'Identify the forces and rank boiling points'),
  pack: S('packing-properties', 'Compressibility, shape retention and diffusion'),
  surf: S('surface-tension-wetting', 'Surface tension, wetting and surfactants'),
  visc: S('viscosity-solubility', 'Viscosity and solubility'),
  evap: S('phase-changes-evaporation', 'Phase changes and the rate of evaporation'),
  eq: S('dynamic-equilibrium', 'Dynamic equilibrium: vaporization, melting and sublimation'),
}

// Keys must match TOP in ../bank/L11.ts (string literals here so this file stays dependency-free).
export const REFS: Record<string, Ref[]> = {
  'States of matter & IMFs': [SEC.states],
  'Dipole–dipole forces': [SEC.dd],
  'Hydrogen bonding': [SEC.hb],
  'London dispersion forces': [SEC.lon, SEC.shape],
  'Molecular shape & London forces': [SEC.shape, SEC.lon],
  'Ion–dipole & ion–induced dipole': [SEC.ion],
  'Identifying & ranking IMFs': [SEC.rank, SEC.hb, SEC.lon],
  'Compressibility & diffusion': [SEC.pack],
  'Surface tension, wetting & surfactants': [SEC.surf],
  'Viscosity & solubility': [SEC.visc],
  'Phase changes & evaporation': [SEC.evap, SEC.eq],
  'Dynamic equilibrium': [SEC.eq, SEC.evap],
}
