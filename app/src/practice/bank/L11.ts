// Question bank + flashcards for L11 (Intermolecular Forces & Liquids). Slide questions first, then generated ones by section.
import type { Flashcard, Question } from '../../types'

const r = String.raw
type NoId<T> = T extends unknown ? Omit<T, 'id' | 'lecture'> : never

export const TOP = {
  states: 'States of matter & IMFs',
  dd: 'Dipole–dipole forces',
  hb: 'Hydrogen bonding',
  lon: 'London dispersion forces',
  shape: 'Molecular shape & London forces',
  ion: 'Ion–dipole & ion–induced dipole',
  rank: 'Identifying & ranking IMFs',
  pack: 'Compressibility & diffusion',
  surf: 'Surface tension, wetting & surfactants',
  visc: 'Viscosity & solubility',
  evap: 'Phase changes & evaporation',
  eq: 'Dynamic equilibrium',
}

const IMF_TEXT = {
  hb: ['hydrogen bonding', 'hydrogen bond', 'hydrogen bonds', 'h-bonding', 'h-bond', 'h bonding', 'h bond', 'hbond', 'hydrogen-bonding'],
  dd: ['dipole-dipole', 'dipole dipole', 'dipole–dipole', 'dd', 'dipole'],
  lon: ['london', 'london dispersion', 'london forces', 'london force', 'dispersion', 'dispersion forces', 'london dispersion forces', 'ldf', 'van der waals', 'induced dipole'],
  id: ['ion-dipole', 'ion dipole', 'ion–dipole'],
  iid: ['ion-induced dipole', 'ion induced dipole', 'ion–induced dipole'],
}

const raw: NoId<Question>[] = [
  // ───────────── slide questions ─────────────
  {
    kind: 'mcq', topic: TOP.rank, source: 'slide', slides: [23], difficulty: 1,
    stem: r`List all intermolecular forces for CH₃CH₂OH.`,
    options: ['H-bonding', 'H-bonding, Dipole-Dipole, London', 'Dipole-Dipole', 'London', 'London, H-bonding'],
    answer: [1],
    hints: [
      r`Go through the forces one at a time: which force is present in **every** substance?`,
      r`Is ethanol polar? Does it have an H bonded directly to N, O or F?`,
      r`A molecule that hydrogen-bonds is also polar. Does that add another force to the list?`,
    ],
    work: [
      r`London dispersion forces act between **all** molecules (s20), so London is on the list.`,
      r`Ethanol has a bent C–O–H group with a very polar O–H bond: the molecule is polar, so **dipole–dipole** attractions act.`,
      r`The H on O can bond to the lone pair on the O of a neighbouring molecule: **hydrogen bonding** (s14).`,
      r`All three: H-bonding, dipole–dipole, London → **B**.`,
    ],
    explanation: r`Ethanol has an O–H bond, so it **hydrogen-bonds**. A hydrogen bond is a special (very strong) dipole–dipole attraction, and the molecule is polar, so **dipole–dipole** forces act too. **London** forces act between all molecules. Answer **B**. A and E leave out forces that are present; C and D miss the H-bonding.`,
  },
  {
    kind: 'mcq', topic: TOP.rank, source: 'slide', slides: [29, 24, 16], difficulty: 2,
    stem: r`Which species has a higher boiling point, Cl₂ or HCl; F₂ or HF ?`,
    options: ['HCl; F₂', 'Cl₂; F₂', 'HCl; HF', 'Cl₂ ; HF'],
    answer: [3],
    hints: [
      r`For each pair, name the strongest IMF in each species. Which ones can hydrogen-bond?`,
      r`Cl is not N, O or F, so HCl only has dipole–dipole + London. Compare the **sizes** (electrons, molar mass) of Cl₂ and HCl.`,
      r`Slide 24 gives the halogen boiling points; slide 16 shows HCl and HF on the hydride graph.`,
    ],
    work: [
      r`Cl₂: nonpolar, London only, but big: 34 electrons, 71 g/mol. HCl: polar (dipole–dipole + London), only 18 electrons, 36.5 g/mol.`,
      r`The much larger London forces of Cl₂ outweigh the small dipole of HCl: Cl₂ −34.6 °C (s24) vs HCl ≈ −85 °C (s16 graph) → **Cl₂**.`,
      r`F₂: London only, −188.1 °C (s24). HF: H on F, so **hydrogen bonding**, ≈ +20 °C (s16 graph) → **HF**.`,
      r`Answer **D: Cl₂; HF**.`,
    ],
    explanation: r`**Cl₂ vs HCl**: HCl is polar but small; Cl₂ is nonpolar but has almost twice the electrons, so its London forces are larger. Cl₂ boils at −34.6 °C (s24), HCl at about −85 °C (read off the s16 graph). Size beats type here. **F₂ vs HF**: HF hydrogen-bonds (H on F), F₂ has only weak London forces: HF ≈ +20 °C vs F₂ −188.1 °C. Answer **D**. (The slide prints no key; this answer is derived from the slide data.)`,
  },
  {
    kind: 'order', topic: TOP.rank, source: 'slide', slides: [36], difficulty: 2,
    stem: r`Identify the kinds of intermolecular forces present in H₂S, CH₃OH, CBr₄ and Ne, then rank them in order of **increasing** boiling point (use the slide's reasoning: strongest force type first, then molar mass).`,
    items: ['H₂S', 'CH₃OH', 'CBr₄', 'Ne'], answer: [3, 2, 0, 1], ends: ['lowest bp', 'highest bp'],
    hints: [
      r`For each species decide: polar or nonpolar (shape)? Is H bonded directly to N, O or F?`,
      r`CBr₄ is tetrahedral and symmetric; Ne is a single atom. Which force do they share, and what separates them?`,
      r`The slide writes its answer with ">" (highest first). The question asks for **increasing** order.`,
    ],
    work: [
      r`H₂S: bent, polar → dipole–dipole (+ London). CH₃OH: O–H → hydrogen bonding (+ dipole–dipole + London).`,
      r`CBr₄: symmetric tetrahedron, nonpolar → London only, MM = 331.6. Ne: atom → London only, MM = 20.2.`,
      r`By force type: H-bond (CH₃OH) > dipole–dipole (H₂S) > London (CBr₄, Ne). Between the two London-only species the heavier CBr₄ wins.`,
      r`Slide key: CH₃OH > H₂S > CBr₄ > Ne, so increasing: **Ne < CBr₄ < H₂S < CH₃OH**.`,
    ],
    explanation: r`H₂S: dipole–dipole; CH₃OH: hydrogen bonding; CBr₄ (MM 331.6) and Ne (MM 20.2): London only. The slide ranks **CH₃OH > H₂S > CBr₄ > Ne**, i.e. increasing **Ne < CBr₄ < H₂S < CH₃OH**.

*Reality check (general knowledge, not on the slides)*: CBr₄ actually boils at about 190 °C, above CH₃OH (65 °C), because its 146 electrons give huge London forces: size beating type, as in Cl₂ vs HCl (s29). Give the slide's ranking for this exact question.`,
  },
  {
    kind: 'short', topic: TOP.rank, source: 'slide', slides: [36], difficulty: 1,
    stem: r`Learning Check (s36): name the **strongest** intermolecular force in each compound.`,
    blanks: [
      { label: 'H₂S', type: 'text', accept: IMF_TEXT.dd, wrong: [{ match: 'hydrogen bonding', msg: 'S is not N, O or F: the S–H bond is not polar enough and S is too large, so H₂S does not hydrogen-bond. It is a bent polar molecule.' }, { match: 'london', msg: 'London forces are present, but H₂S is bent and polar, so a stronger force acts as well.' }] },
      { label: 'CH₃OH', type: 'text', accept: IMF_TEXT.hb, wrong: [{ match: 'dipole-dipole', msg: 'CH₃OH has dipole–dipole forces, but its O–H group allows something stronger.' }] },
      { label: 'CBr₄', type: 'text', accept: IMF_TEXT.lon, wrong: [{ match: 'dipole-dipole', msg: 'The C–Br bonds are polar, but the four dipoles point to the corners of a tetrahedron and cancel: CBr₄ is nonpolar.' }] },
      { label: 'Ne', type: 'text', accept: IMF_TEXT.lon },
    ],
    hints: [
      r`Ask for each: is H bonded to N, O or F? If not, is the molecule polar (use its shape)?`,
      r`A symmetric molecule with polar bonds is still nonpolar (s8).`,
    ],
    work: [
      r`H₂S is bent like water, so its bond dipoles do not cancel: **dipole–dipole**. S is not N/O/F, so no H-bonding.`,
      r`CH₃OH has an O–H bond: **hydrogen bonding**.`,
      r`CBr₄ is a symmetric tetrahedron; the C–Br dipoles cancel: **London** only. Ne is a single atom: **London** only.`,
    ],
    explanation: r`From the slide: H₂S **dipole–dipole**, CH₃OH **hydrogen bonding**, CBr₄ **London forces**, Ne **London forces**. (Every one also has London forces; the question asks for the strongest.)`,
  },
  {
    kind: 'mcq', topic: TOP.visc, source: 'slide', slides: [49], difficulty: 1,
    stem: r`Acetone, (CH₃)₂C=O, is polar (dipole–dipole and London forces). Ethylene glycol, HOCH₂CH₂OH, is polar with hydrogen bonding, dipole–dipole and London forces. Which is more viscous?`,
    options: ['Acetone', 'Ethylene glycol', 'They have the same viscosity', 'Cannot be decided without the temperature'],
    answer: [1],
    hints: [
      r`Viscosity is internal friction: what holds molecules back as they slide past each other?`,
      r`The two molecules are of similar size. Which has the stronger intermolecular force type?`,
    ],
    work: [
      r`For molecules of about the same size, viscosity increases as the strength of the IMFs increases (s48).`,
      r`Ethylene glycol has two O–H groups, so it hydrogen-bonds; acetone has no O–H and only dipole–dipole + London.`,
      r`Stronger attractions → more resistance to flow → **ethylene glycol** is more viscous.`,
    ],
    explanation: r`Viscosity rises with IMF strength for molecules of similar size (s48). Ethylene glycol has **two O–H groups** and hydrogen-bonds; acetone cannot H-bond with itself. So **ethylene glycol** is the more viscous liquid (it is a syrupy antifreeze; acetone flows like water).`,
  },
  {
    kind: 'mcq', topic: TOP.visc, source: 'slide', slides: [50], difficulty: 2,
    stem: r`For each pair given, which is more viscous? (i) CH₃CH₂CH₂CH₂OH, CH₃CH₂CH₂CHO; (ii) C₆H₁₄, C₁₂H₂₆; (iii) NH₃(l), PH₃(l)`,
    options: [
      'CH₃CH₂CH₂CH₂OH; C₆H₁₄; NH₃(l)',
      'CH₃CH₂CH₂CH₂OH; C₁₂H₂₆; NH₃(l)',
      'CH₃CH₂CH₂CHO; C₆H₁₄; PH₃(l)',
      'CH₃CH₂CH₂CHO; C₁₂H₂₆; NH₃(l)',
      'CH₃CH₂CH₂CH₂OH; C₁₂H₂₆; PH₃(l)',
    ],
    answer: [1],
    hints: [
      r`Viscosity grows with IMF strength and with molecular size (larger molecules get tangled and interact more).`,
      r`Pair (i): which one has an O–H? Pair (iii): which central atom is N, O or F?`,
      r`Pair (ii): both are nonpolar alkanes. Which has the longer chain?`,
    ],
    work: [
      r`(i) Butanol has an O–H group (H-bonding); butanal (–CHO) has only dipole–dipole + London → **butanol**.`,
      r`(ii) Both are London-only; C₁₂H₂₆ is twice as long, so larger London forces and more entanglement → **C₁₂H₂₆**.`,
      r`(iii) NH₃ hydrogen-bonds (N–H); PH₃ does not (P is not N/O/F) → **NH₃**.`,
      r`That combination is option **B**.`,
    ],
    explanation: r`(i) **CH₃CH₂CH₂CH₂OH**: H-bonding beats the dipole–dipole forces of the aldehyde. (ii) **C₁₂H₂₆**: same force type, larger molecule, stronger London forces (s47: larger molecules collide and interact more). (iii) **NH₃(l)**: hydrogen bonding; PH₃ has no H-bonding. Answer **B**. (No key on the slide; derived from s47–s48.)`,
  },
  {
    kind: 'mcq', topic: TOP.visc, source: 'slide', slides: [52], difficulty: 1,
    stem: r`Which of the following are **not** expected to be soluble in water?`,
    options: ['HF', 'CH₄', 'CH₃OH', 'All are soluble'],
    answer: [1],
    hints: [
      r`"Like dissolves like" (s51). Water is very polar and hydrogen-bonds.`,
      r`Which of the three is nonpolar?`,
    ],
    work: [
      r`Water is polar and hydrogen-bonds, so it dissolves polar / H-bonding substances.`,
      r`HF and CH₃OH are polar and can hydrogen-bond with water → soluble.`,
      r`CH₄ is a symmetric tetrahedron, nonpolar, London forces only: it cannot interact strongly with water → **not soluble (B)**.`,
    ],
    explanation: r`Like dissolves like (s51). HF and CH₃OH are polar and hydrogen-bond with water, so they dissolve. **CH₄** is nonpolar (London forces only) and does not interact well with water: answer **B**. (No key on the slide; derived from s51.)`,
  },
  {
    kind: 'mcq', topic: TOP.surf, source: 'slide', slides: [41, 42], difficulty: 1,
    stem: r`Why does water **bead up** on a freshly waxed car instead of spreading into a thin layer?`,
    options: [
      'Wax is nonpolar, so water–wax attractions are weak; water pulls into beads to maximise its own (H-bond) attractions',
      'Wax is polar and attracts the water too strongly',
      'Water has very weak intermolecular forces, so it cannot spread',
      'The wax lowers the surface tension of water',
    ],
    answer: [0],
    hints: [
      r`Compare the forces **within** water with the forces **between** water and wax.`,
      r`Wetting only happens when the liquid–surface attraction is about as strong as the attraction within the liquid (s44).`,
    ],
    work: [
      r`Wax is nonpolar: water and wax can only attract by weak London forces.`,
      r`Water molecules attract each other strongly (H-bonds), so they stay together and minimise the surface in contact with the wax.`,
      r`A bead has the smallest surface area for its volume, which is what surface tension favours (s42).`,
    ],
    explanation: r`Wax is **nonpolar** and water is **polar** (s42). The water–wax attraction (London only) is much weaker than the water–water attraction (H-bonds), so water does not wet the surface. It takes the shape that maximises its own attractions and minimises surface area: a **bead**. Lowering the surface tension is what a surfactant does, which would make water spread, not bead.`,
  },

  // ───────────── states of matter & IMFs ─────────────
  {
    kind: 'mcq', topic: TOP.states, source: 'generated', slides: [9], difficulty: 1,
    stem: r`When liquid water boils at 100 °C, what is broken?`,
    options: ['Hydrogen bonds between H₂O molecules', 'O–H covalent bonds inside each molecule', 'Both O–H bonds and hydrogen bonds', 'Ionic bonds between H⁺ and OH⁻'],
    answer: [0],
    hints: [r`Steam is still H₂O. Do the molecules themselves change?`],
    work: [
      r`The vapour consists of intact H₂O molecules, so no covalent bonds are broken.`,
      r`Boiling separates molecules from each other: the **intermolecular** attractions (here mainly hydrogen bonds) are overcome (s9).`,
    ],
    explanation: r`When a substance melts or boils, **intermolecular forces are broken, not covalent bonds** (s9). Steam is still H₂O, so the O–H bonds survive; the hydrogen bonds between molecules are overcome.`,
  },
  {
    kind: 'numeric', topic: TOP.states, source: 'generated', slides: [5], difficulty: 1,
    stem: r`For HCl, $\Delta H_{bond}$(H–Cl) $=431$ kJ/mol and $\Delta H_{vaporization}=16$ kJ/mol (s5). Express the energy needed to vaporize HCl as a **percentage** of the H–Cl bond energy.`,
    answer: 3.7, unit: '%', tol: { abs: 0.2 },
    hints: [
      r`Vaporizing overcomes the intermolecular attraction; the bond energy measures the intramolecular bond.`,
      r`Percentage = part ÷ whole × 100.`,
    ],
    work: [r`$\dfrac{16}{431}\times100 = 3.7\%$`, r`The intermolecular attraction is only a few percent of a covalent bond: IMFs are weak.`],
    explanation: r`$\dfrac{16\ \text{kJ/mol}}{431\ \text{kJ/mol}}\times100 = \mathbf{3.7\%}$. This fits s33: dipole–dipole forces are about 1–5% of a covalent bond.`,
  },
  {
    kind: 'mcq', topic: TOP.states, source: 'generated', slides: [2, 38], difficulty: 1,
    stem: r`Which state of matter **keeps its volume but not its shape**, and why?`,
    options: [
      'Liquid: attractions are intermediate, so molecules stay close but can move past each other',
      'Gas: the molecules are far apart',
      'Solid: the molecules are in fixed positions',
      'Liquid: it has the strongest intermolecular attractions',
    ],
    answer: [0],
    hints: [r`Think of pouring a liquid from a beaker into a flask: what changes and what doesn't?`],
    work: [r`Gases keep nothing; solids keep volume and shape (strongest attractions, closest molecules) (s38).`, r`Liquids keep volume but not shape because their attractions are intermediate.`],
    explanation: r`**Liquids** keep their volume but not their shape (s2, s38). The molecules are held close (so the volume is fixed) but the intermediate attractions let them slide past one another (so they flow into the container's shape). Solids have the strongest attractions, not liquids.`,
  },
  {
    kind: 'mcq', topic: TOP.states, source: 'generated', slides: [4], difficulty: 1,
    stem: r`Which **two** changes would help convert a gas into a liquid?`,
    options: ['Cool it and compress it', 'Heat it and compress it', 'Cool it and reduce the pressure', 'Heat it and reduce the pressure'],
    answer: [0],
    hints: [r`To condense, the molecules must get closer together and stop escaping each other's attraction.`],
    work: [r`Cooling lowers the average KE, so molecules can no longer break away from each other's attraction.`, r`Compressing forces them closer together (s4).`],
    explanation: r`Gas → liquid needs the molecules **closer together**: **cool or compress** (s4). Heating or reducing the pressure does the opposite (liquid → gas).`,
  },

  // ───────────── dipole–dipole ─────────────
  {
    kind: 'numeric', topic: TOP.dd, source: 'generated', slides: [13, 20], difficulty: 2,
    stem: r`Dipole–dipole attractions fall off as $1/d^3$ (s13). If the distance between two polar molecules **doubles**, by what factor does the attraction **decrease**?`,
    answer: 8, tol: { abs: 0.01 },
    hints: [r`Write the new attraction as $1/(2d)^3$ and compare it with $1/d^3$.`],
    work: [r`$\dfrac{1/(2d)^3}{1/d^3} = \dfrac{1}{2^3} = \dfrac18$`, r`The attraction becomes one-eighth: it decreases by a factor of **8**.`],
    explanation: r`$F\propto 1/d^3$, so doubling $d$ gives $1/2^3=1/8$ of the original: a factor of **8** weaker.`,
  },
  {
    kind: 'numeric', topic: TOP.lon, source: 'generated', slides: [20], difficulty: 2,
    stem: r`London dispersion forces fall off as $1/d^6$ (s20). If the distance between two molecules **doubles**, by what factor does the London attraction decrease?`,
    answer: 64, tol: { abs: 0.01 },
    hints: [r`Same idea as for dipole–dipole forces, but with a different power of $d$.`],
    work: [r`$\dfrac{1/(2d)^6}{1/d^6}=\dfrac{1}{2^6}=\dfrac1{64}$`, r`London forces decrease by a factor of **64**: they only matter when molecules are very close.`],
    explanation: r`$F\propto1/d^6$: doubling $d$ gives $1/2^6=1/64$. London forces are very short-range, which is why contact area (shape) matters so much (s27).`,
  },
  {
    kind: 'mcq', topic: TOP.dd, source: 'generated', slides: [8, 11], difficulty: 2,
    stem: r`Which substance has dipole–dipole attractions but **no** hydrogen bonding?`,
    options: ['CH₃Cl', 'CO₂', 'CH₄', 'CH₃OH', 'CCl₄'],
    answer: [0],
    hints: [r`First remove the nonpolar molecules (symmetric shapes).`, r`Of the polar ones left, which has no H on N, O or F?`],
    work: [
      r`CO₂ (linear), CH₄ and CCl₄ (symmetric tetrahedra) are nonpolar: bond dipoles cancel (s8) → London only.`,
      r`CH₃OH has O–H → hydrogen bonding.`,
      r`CH₃Cl is an unsymmetric tetrahedron, polar; its H atoms are on C → dipole–dipole without H-bonding.`,
    ],
    explanation: r`**CH₃Cl**: the C–Cl dipole is not cancelled, so the molecule is polar (dipole–dipole), but its H atoms are bonded to C, not N/O/F, so no H-bonding. CO₂, CH₄, CCl₄ are nonpolar; CH₃OH also hydrogen-bonds.`,
  },
  {
    kind: 'mcq', topic: TOP.dd, source: 'generated', slides: [8], difficulty: 1,
    stem: r`CO₂ has two polar C=O bonds. Which intermolecular force(s) act between CO₂ molecules?`,
    options: ['London forces only', 'Dipole–dipole and London', 'Hydrogen bonding', 'Ion–dipole'],
    answer: [0],
    hints: [r`CO₂ is linear. What happens to two equal bond dipoles pointing in opposite directions?`],
    work: [r`O=C=O is linear and symmetric: the two bond dipoles cancel (s8).`, r`No net dipole → no dipole–dipole forces; only **London** forces.`],
    explanation: r`Symmetric molecules are **nonpolar even if their bonds are polar**, because the bond dipoles cancel (s8). CO₂ therefore has **London forces only**.`,
  },
  {
    kind: 'mcq', topic: TOP.dd, source: 'generated', slides: [12], difficulty: 2,
    stem: r`In a liquid, polar molecules tumble randomly, so they sometimes meet + to + and repel. Why is there still a **net attraction**?`,
    options: [
      'Attractive (+ to −) orientations are favoured, so attractions outweigh repulsions',
      'Repulsions cancel out exactly, leaving only London forces',
      'Polar molecules never repel each other',
      'The dipoles become ions in the liquid',
    ],
    answer: [0],
    hints: [r`Molecules tend to align their partial charges (s11). Which orientation is lower in energy?`],
    work: [r`Polar molecules tend to align + to − (s11).`, r`So, on average, attractive orientations outnumber repulsive ones: net attraction (s12), about 1% of a covalent bond.`],
    explanation: r`Tumbling gives a mixture of attractive and repulsive dipole–dipole contacts, but the **attractions are greater than the repulsions** because molecules prefer the + to − alignment (s11–s12). The net result is a weak attraction, about 1% of a covalent bond.`,
  },

  // ───────────── hydrogen bonding ─────────────
  {
    kind: 'mcq', topic: TOP.hb, source: 'generated', slides: [14, 15], difficulty: 2,
    stem: r`Which substance forms hydrogen bonds between its **own** molecules?`,
    options: ['NH₃', 'CH₃F', 'HCl', 'CH₃OCH₃', 'PH₃'],
    answer: [0],
    hints: [r`The H must be bonded **directly** to N, O or F.`, r`In CH₃F and CH₃OCH₃, which atom are the H atoms attached to?`],
    work: [
      r`CH₃F and CH₃OCH₃: all H atoms are on C, so no δ+ H can form an H-bond (even though F and O are present).`,
      r`HCl and PH₃: Cl and P are not N, O or F.`,
      r`NH₃: H on N → **hydrogen bonding**.`,
    ],
    explanation: r`Hydrogen bonding needs **H bonded directly to N, O or F** (s14, s33). Only **NH₃** qualifies. In CH₃F and CH₃OCH₃ the electronegative atom is there, but the hydrogens are on carbon.`,
  },
  {
    kind: 'mcq', topic: TOP.hb, source: 'generated', slides: [14], difficulty: 2,
    stem: r`Why are hydrogen bonds so much stronger than ordinary dipole–dipole attractions?`,
    options: [
      'H–X (X = N, O, F) bonds are very polar, δ+H is almost a bare proton, and the small X gives a high charge density, so the molecules get very close',
      'Hydrogen is the most electronegative element',
      'A hydrogen bond is a covalent bond between two molecules',
      'Hydrogen bonds involve full ionic charges',
    ],
    answer: [0],
    hints: [r`H has only one electron. What is left when the electron is pulled toward X?`, r`Why do small atoms matter for electrostatic attraction?`],
    work: [
      r`N, O, F are very electronegative, so H–X is very polar; X is nearly −1 (s14).`,
      r`H has only one electron, so δ+H is almost a bare proton.`,
      r`N, O, F are small: high charge density, so the + end of one molecule can get very close to the − end of another.`,
    ],
    explanation: r`(s14) The H–F, H–O and H–N bonds are very polar; H has only 1 electron, so δ+H is **almost a bare proton**; X carries almost a full −1 charge; and because X is **small**, its charge density is high and the molecules approach very closely. Result: about 40 kJ/mol, 5–10% of a covalent bond.`,
  },
  {
    kind: 'mcq', topic: TOP.hb, source: 'generated', slides: [16], difficulty: 2,
    stem: r`On the hydride boiling-point graph (s16), which group VIA hydride has the **lowest** boiling point?`,
    options: ['H₂S', 'H₂O', 'H₂Se', 'H₂Te'],
    answer: [0],
    hints: [r`Without H-bonding, bp rises with molar mass. Which hydride is the exception to that rule?`],
    work: [
      r`H₂S, H₂Se, H₂Te follow the London trend: bp rises with molar mass, so H₂S is the lowest of these three.`,
      r`H₂O is lightest but hydrogen-bonds, so it boils at 100 °C, the highest of the group.`,
      r`Lowest: **H₂S**.`,
    ],
    explanation: r`H₂S < H₂Se < H₂Te follows the "bp rises with molar mass" rule (stronger London forces). H₂O breaks the rule: it would be expected near −80 °C (extrapolated on the slide) but boils at **100 °C** because of hydrogen bonding. So **H₂S** is the lowest.`,
  },
  {
    kind: 'mcq', topic: TOP.hb, source: 'generated', slides: [17], difficulty: 1,
    stem: r`Why does water **expand** when it freezes?`,
    options: [
      'Hydrogen bonds in ice hold each molecule in an open tetrahedral arrangement with more empty space than the liquid',
      'Covalent O–H bonds lengthen in the solid',
      'London forces disappear in ice',
      'Ice contains dissolved air',
    ],
    answer: [0],
    hints: [r`Look at the arrangement of H-bonds in ice on slide 17.`],
    work: [r`In ice every H₂O is hydrogen-bonded to neighbours in a **tetrahedral** network (s17).`, r`That network is open (lots of space), so ice takes more volume than the liquid, where the H-bonds keep breaking and the molecules pack closer.`],
    explanation: r`Hydrogen bonding is responsible for the expansion (s17): in ice the H-bonds lock the molecules into an **open tetrahedral network**, which occupies more volume than the more disordered liquid. That is also why ice floats.`,
  },
  {
    kind: 'short', topic: TOP.hb, source: 'generated', slides: [14, 33], difficulty: 1,
    stem: r`Fill in the typical strength of a hydrogen bond from the slides.`,
    blanks: [
      { label: 'Energy (kJ/mol)', type: 'number', accept: ['40'], tol: { abs: 5 }, unit: 'kJ/mol' },
      { label: 'Percentage of a covalent bond (range, e.g. 1–2%)', type: 'text', accept: ['5-10%', '5-10', '5–10%', '5 to 10%', '5 to 10', '5% to 10%', '5%-10%'] },
    ],
    hints: [r`Slide 14 gives an energy; slide 33 compares it with a covalent bond.`],
    work: [r`s14: a hydrogen bond is about **40 kJ/mol**.`, r`s33: about **5% to 10%** of a covalent bond (dipole–dipole is 1–5%).`],
    explanation: r`About **40 kJ/mol** (s14), or **5–10%** of a covalent bond (s33). Ordinary dipole–dipole forces are 1–5%.`,
  },
  {
    kind: 'mcq', topic: TOP.hb, source: 'generated', slides: [15], difficulty: 2,
    stem: r`Between which pair of molecules can a hydrogen bond form?`,
    options: ['NH₃ and H₂O', 'CH₄ and H₂O', 'HCl and CH₄', 'CH₄ and CH₄'],
    answer: [0],
    hints: [r`One molecule must supply an H on N/O/F, the other a lone pair on N/O/F.`],
    work: [r`NH₃ and H₂O both have H on N/O and lone pairs on N/O: N–H···O or O–H···N bonds form (s15).`, r`CH₄ has no lone pair and its H is on C; HCl has no N/O/F.`],
    explanation: r`**NH₃ and H₂O**: slide 15 shows H-bonds such as H–O···H–N and H–N···H–O. CH₄ has neither an H on N/O/F nor a lone pair on N/O/F, so the other pairs cannot H-bond.`,
  },
  {
    kind: 'open', topic: TOP.hb, source: 'generated', slides: [16], difficulty: 2,
    stem: r`Using the hydride boiling-point graph (s16), explain why HF, H₂O and NH₃ have boiling points much **higher** than the trends of their groups predict, while CH₄ does not.`,
    answer: r`Down each group the boiling point normally **rises with molar mass**, because bigger molecules have more (and less tightly held) electrons and so stronger London forces. Extrapolating the period 3–5 values back to period 2 predicts very low boiling points (about −80 °C for H₂O). But HF, H₂O and NH₃ have H bonded to the small, highly electronegative F, O and N, so they form **hydrogen bonds**, a much stronger attraction, and boil far higher (H₂O at 100 °C). C is not electronegative enough, so CH₄ has only London forces and is the lowest of group IVA, as the trend predicts.`,
    rubric: [
      'Normal trend: bp rises with molar mass down a group (London forces)',
      'HF, H₂O, NH₃ have H bonded to F, O, N',
      'They form hydrogen bonds, which are much stronger than the other IMFs',
      'CH₄ cannot H-bond (H on C), so it follows the trend',
    ],
    hints: [r`What is the "normal" rule for boiling point down a group, and which force is behind it?`, r`What do F, O and N have in common that C does not?`],
    work: [
      r`Rule: bp ↑ as MM ↑, because London forces grow with size.`,
      r`The period-2 hydrides of groups VA–VIIA break it: H on N, O, F → hydrogen bonding.`,
      r`CH₄: H on C, no H-bonding, so it sits at the bottom of the graph as expected.`,
    ],
    explanation: r`Hydrogen bonding (H on N, O, F) adds a strong attraction on top of the London forces, so HF, H₂O and NH₃ boil far above the London-only trend. CH₄ has no H-bonding and follows the trend.`,
  },

  // ───────────── London forces ─────────────
  {
    kind: 'order', topic: TOP.lon, source: 'generated', slides: [24], difficulty: 1,
    stem: r`All four are nonpolar. Rank them by boiling point, lowest first: Br₂, Ne, Cl₂, Kr.`,
    items: ['Br₂', 'Ne', 'Cl₂', 'Kr'], answer: [1, 3, 2, 0], ends: ['lowest bp', 'highest bp'],
    hints: [r`Only London forces act. What makes London forces stronger?`, r`Count electrons: Ne 10, Kr 36, Cl₂ 34, Br₂ 70. Kr and Cl₂ are close; check the s24 table.`],
    work: [
      r`London only, so the larger, more polarizable particle boils higher.`,
      r`s24: Ne −245.9, Kr −152.3, Cl₂ −34.6, Br₂ 58.8 °C.`,
      r`Order: **Ne < Kr < Cl₂ < Br₂**.`,
    ],
    explanation: r`London forces only; larger, more polarizable particles have stronger London forces (s22, s24). s24 data: Ne −245.9 < Kr −152.3 < Cl₂ −34.6 < Br₂ 58.8 °C. Note Kr and Cl₂ have similar electron counts (36 vs 34), but the diatomic Cl₂ is larger with more contact area.`,
  },
  {
    kind: 'order', topic: TOP.lon, source: 'generated', slides: [25], difficulty: 1,
    stem: r`Rank these straight-chain alkanes by boiling point, lowest first: C₅H₁₂, CH₄, C₂₂H₄₆, C₃H₈.`,
    items: ['C₅H₁₂', 'CH₄', 'C₂₂H₄₆', 'C₃H₈'], answer: [1, 3, 0, 2], ends: ['lowest bp', 'highest bp'],
    hints: [r`All are nonpolar. London forces depend on the number of atoms in the molecule (s25).`],
    work: [r`More atoms → more electrons and more contact sites → stronger London forces.`, r`s25: CH₄ −161.5 < C₃H₈ −42.1 < C₅H₁₂ 36.1 < C₂₂H₄₆ 327 °C.`],
    explanation: r`Boiling point rises with the number of atoms (s25): **CH₄ (−161.5) < C₃H₈ (−42.1) < C₅H₁₂ (36.1) < C₂₂H₄₆ (327 °C)**.`,
  },
  {
    kind: 'mcq', topic: TOP.lon, source: 'generated', slides: [22], difficulty: 1,
    stem: r`**Polarizability** is best defined as:`,
    options: [
      'The ease with which the electron distribution of an atom or molecule can be distorted',
      'The size of the permanent dipole moment of a molecule',
      'The electronegativity difference across a bond',
      'The charge on an ion',
    ],
    answer: [0],
    hints: [r`London forces need an instantaneous dipole. What property makes it easy to create one?`],
    work: [r`s22: polarizability is the ease with which the electron distribution can be distorted.`, r`Larger atoms/molecules (more, less tightly held electrons) are more polarizable.`],
    explanation: r`Polarizability = **ease of distorting the electron cloud** (s22). It is not a permanent dipole or an EN difference. More polarizable → stronger London forces.`,
  },
  {
    kind: 'mcq', topic: TOP.lon, source: 'generated', slides: [18, 19, 20], difficulty: 2,
    stem: r`Which statement about London dispersion forces is **false**?`,
    options: [
      'They act only between nonpolar molecules',
      'They arise from instantaneous dipoles that induce dipoles in neighbours',
      'They grow stronger as molar mass increases',
      'They decrease as 1/d⁶',
    ],
    answer: [0],
    hints: [r`Read s20 carefully: between which molecules do London forces operate?`],
    work: [r`s20: London forces operate between **all** molecules, neutral or charged, polar or nonpolar.`, r`The other three statements are all on s18–s22, so "they act only between nonpolar molecules" is the false one.`],
    explanation: r`London forces operate between **all** molecules (s20), polar ones included. For nonpolar molecules they are the **only** force, which is where the misconception comes from.`,
  },
  {
    kind: 'mcq', topic: TOP.lon, source: 'generated', slides: [24], difficulty: 2,
    stem: r`At 25 °C and 1 atm, which halogens are **not** gases? (Use the s24 boiling points.)`,
    options: ['Br₂ and I₂', 'I₂ only', 'Cl₂, Br₂ and I₂', 'F₂ only'],
    answer: [0],
    hints: [r`A substance is a gas at 25 °C if its boiling point is below 25 °C.`],
    work: [r`s24: F₂ −188.1, Cl₂ −34.6, Br₂ 58.8, I₂ 184.4 °C.`, r`Br₂ and I₂ boil above 25 °C, so they are not gases (Br₂ is a liquid, I₂ a solid).`],
    explanation: r`F₂ and Cl₂ boil below room temperature (gases). **Br₂ (58.8 °C) and I₂ (184.4 °C)** boil above it. The bigger, more polarizable molecules have the stronger London forces.`,
  },
  {
    kind: 'short', topic: TOP.lon, source: 'generated', slides: [29, 24], difficulty: 2,
    stem: r`Cl₂ (nonpolar) boils higher than HCl (polar). Count the electrons to see why.`,
    blanks: [
      { label: 'Electrons in Cl₂', type: 'number', accept: ['34'], tol: { abs: 0 }, wrong: [{ match: '14', msg: 'That counts only valence electrons. London forces depend on the whole electron cloud: use Z = 17 per Cl.' }] },
      { label: 'Electrons in HCl', type: 'number', accept: ['18'], tol: { abs: 0 }, wrong: [{ match: '8', msg: 'That counts only valence electrons. Use Z: H 1 + Cl 17.' }] },
      { label: 'Which has the stronger London forces?', type: 'formula', accept: ['Cl2'] },
    ],
    hints: [r`Electrons in a neutral molecule = sum of the atomic numbers.`, r`More electrons → larger, more polarizable cloud.`],
    work: [r`Cl₂: $2\times17=34$ electrons. HCl: $1+17=18$.`, r`Cl₂ has almost twice as many electrons, so it is more polarizable and has stronger London forces, enough to beat the dipole–dipole forces of HCl.`],
    explanation: r`Cl₂ has **34** electrons, HCl **18**. The bigger electron cloud of **Cl₂** gives much stronger London forces, so Cl₂ (−34.6 °C) boils above HCl (≈ −85 °C) despite being nonpolar.`,
  },

  // ───────────── shape ─────────────
  {
    kind: 'mcq', topic: TOP.shape, source: 'generated', slides: [27, 28], difficulty: 2,
    stem: r`*n*-Pentane (bp 36.1 °C) and neopentane, (CH₃)₄C (bp 9.5 °C), are both C₅H₁₂. Why does *n*-pentane boil higher?`,
    options: [
      'Its chain shape gives a larger contact area, so stronger London forces',
      'It has more electrons than neopentane',
      'It is polar and neopentane is not',
      'It hydrogen-bonds',
    ],
    answer: [0],
    hints: [r`Same formula means the same number of electrons. What else do London forces depend on (s21)?`],
    work: [r`Same formula → same molar mass and electron count; both nonpolar.`, r`Neopentane is compact and nearly spherical: small area for interaction. *n*-Pentane is a chain: larger area (s28).`, r`Larger contact area → stronger London forces → higher bp.`],
    explanation: r`Both are C₅H₁₂ with identical electron counts and only London forces. The **shape** differs: the chain has a **larger surface area for contact**, so its London forces are stronger (s27–s28). More compact → lower bp.`,
  },
  {
    kind: 'order', topic: TOP.shape, source: 'generated', slides: [25, 28], difficulty: 2,
    stem: r`Rank by boiling point, lowest first: *n*-hexane (C₆H₁₄), neopentane ((CH₃)₄C), *n*-pentane.`,
    items: ['n-hexane', 'neopentane', 'n-pentane'], answer: [1, 2, 0], ends: ['lowest bp', 'highest bp'],
    hints: [r`All three are nonpolar. First compare size, then compare shape for the two C₅H₁₂ isomers.`],
    work: [r`Hexane has the most atoms → highest (68.7 °C).`, r`The two C₅H₁₂ isomers: chain beats sphere, *n*-pentane 36.1 > neopentane 9.5 °C.`],
    explanation: r`**neopentane (9.5) < *n*-pentane (36.1) < *n*-hexane (68.7 °C)**: size first, then shape (s25, s28).`,
  },

  // ───────────── ion–dipole ─────────────
  {
    kind: 'mcq', topic: TOP.ion, source: 'generated', slides: [30], difficulty: 1,
    stem: r`When Na⁺ dissolves in water, how are the surrounding water molecules oriented?`,
    options: ['O atoms (δ−) point toward Na⁺', 'H atoms (δ+) point toward Na⁺', 'Randomly, since water is neutral', 'They form covalent bonds to Na⁺'],
    answer: [0],
    hints: [r`Opposite charges attract. Which end of water is partially negative?`],
    work: [r`O is more electronegative than H, so O is δ− and the H atoms are δ+.`, r`A cation attracts the δ− end: the O atoms point inward (s30a). Around an anion, the H atoms point inward (s30b).`],
    explanation: r`Ion–dipole attraction (s30): the **negative ends (O) of the water dipoles surround a cation**; the positive ends (H) surround an anion.`,
  },
  {
    kind: 'mcq', topic: TOP.ion, source: 'generated', slides: [31], difficulty: 2,
    stem: r`In the hydrate AlCl₃·6H₂O, what holds the six water molecules to Al³⁺, and how are they arranged?`,
    options: [
      'Ion–dipole attractions; O atoms at the vertices of an octahedron',
      'Hydrogen bonds; a tetrahedron',
      'London forces; a square plane',
      'Ion–induced dipole attractions; a trigonal bipyramid',
    ],
    answer: [0],
    hints: [r`Al³⁺ is an ion and water is polar. Six groups around a centre give which shape?`],
    work: [r`Ion (Al³⁺) + polar molecule (H₂O) → ion–dipole attraction to the δ− O.`, r`Six water molecules sit at the vertices of an octahedron (s31).`],
    explanation: r`Al³⁺ attracts the δ− oxygen of water: **ion–dipole** attractions. The six H₂O molecules sit at the **vertices of an octahedron** around Al³⁺ (s31).`,
  },
  {
    kind: 'mcq', topic: TOP.ion, source: 'generated', slides: [32], difficulty: 2,
    stem: r`I⁻ ions in benzene (C₆H₆, nonpolar) attract the benzene molecules. What is this attraction called, and why can it be fairly strong?`,
    options: [
      'Ion–induced dipole; the ion\'s charge does not flicker on and off like an instantaneous dipole',
      'Ion–dipole; benzene has a permanent dipole',
      'Hydrogen bonding; benzene has H atoms',
      'London forces only; ions cannot attract nonpolar molecules',
    ],
    answer: [0],
    hints: [r`Benzene is nonpolar, so it has no permanent dipole. What can an ion do to a nearby electron cloud?`],
    work: [r`The ion's charge distorts (polarizes) the benzene electron cloud, inducing a dipole: ion–induced dipole.`, r`Strength depends on the ion charge and the neighbour's polarizability; the ion's charge is permanent, unlike the flickering dipoles of London forces (s32).`],
    explanation: r`**Ion–induced dipole** (s32): the ion induces a dipole in a polarizable neighbour. It can be quite strong because the ion's charge is permanent rather than flickering. It depends on the **ion charge** and the **polarizability** of the neighbour.`,
  },
  {
    kind: 'short', topic: TOP.ion, source: 'generated', slides: [10, 30, 32, 33, 34], difficulty: 2,
    stem: r`Name the **strongest** attraction between the particles in each pair.`,
    blanks: [
      { label: 'K⁺ and H₂O', type: 'text', accept: IMF_TEXT.id, wrong: [{ match: 'ion-induced dipole', msg: 'Water is polar: it already has a permanent dipole, nothing needs to be induced.' }] },
      { label: 'Cl⁻ and CCl₄', type: 'text', accept: IMF_TEXT.iid, wrong: [{ match: 'ion-dipole', msg: 'CCl₄ is a symmetric tetrahedron, so it is nonpolar. The ion has to induce a dipole.' }] },
      { label: 'HBr and HBr', type: 'text', accept: IMF_TEXT.dd, wrong: [{ match: 'hydrogen bonding', msg: 'Br is not N, O or F, so HBr cannot hydrogen-bond.' }] },
      { label: 'CH₄ and CH₄', type: 'text', accept: IMF_TEXT.lon },
    ],
    hints: [r`Is there an ion? If so, is its partner polar or nonpolar?`, r`Without ions: polar? H on N/O/F?`],
    work: [
      r`K⁺ + polar H₂O → **ion–dipole**.`,
      r`Cl⁻ + nonpolar CCl₄ → **ion–induced dipole**.`,
      r`HBr: polar, no N/O/F → **dipole–dipole**. CH₄: nonpolar → **London**.`,
    ],
    explanation: r`K⁺/H₂O **ion–dipole**; Cl⁻/CCl₄ **ion–induced dipole**; HBr/HBr **dipole–dipole**; CH₄/CH₄ **London dispersion**.`,
  },

  // ───────────── identify & rank ─────────────
  {
    kind: 'order', topic: TOP.rank, source: 'generated', slides: [35], difficulty: 1,
    stem: r`Rank the types of intermolecular attraction from **weakest** to **strongest** (for particles of similar size), as on slide 35.`,
    items: ['Hydrogen bonding', 'London dispersion', 'Ion–dipole', 'Dipole–dipole'], answer: [1, 3, 0, 2], ends: ['weakest', 'strongest'],
    hints: [r`Which force involves full charges? Which acts even between nonpolar molecules?`],
    work: [r`s35: Ion–dipole (strongest) > hydrogen bonding > dipole–dipole > London dispersion (weakest).`],
    explanation: r`**London < dipole–dipole < hydrogen bonding < ion–dipole** (s35). Remember the caveat: big molecules can have London forces larger than the dipole–dipole forces of small ones.`,
  },
  {
    kind: 'order', topic: TOP.rank, source: 'generated', slides: [16], difficulty: 2,
    stem: r`Rank the hydrogen halides by boiling point, lowest first: HI, HF, HCl, HBr.`,
    items: ['HI', 'HF', 'HCl', 'HBr'], answer: [2, 3, 0, 1], ends: ['lowest bp', 'highest bp'],
    hints: [r`Which one hydrogen-bonds?`, r`The other three have the same force types. What changes down the group?`],
    work: [r`HF: H on F → hydrogen bonding → highest (≈ +20 °C).`, r`HCl, HBr, HI: dipole–dipole + London; London grows with size, so HCl < HBr < HI.`, r`Order: **HCl < HBr < HI < HF**.`],
    explanation: r`From the s16 graph: HCl ≈ −85, HBr ≈ −67, HI ≈ −35, HF ≈ +20 °C. Increasing size raises the London contribution for HCl→HI; HF jumps to the top because of hydrogen bonding.`,
  },
  {
    kind: 'mcq', topic: TOP.rank, source: 'generated', slides: [14, 35], difficulty: 2,
    stem: r`Ethanol (CH₃CH₂OH) and dimethyl ether (CH₃OCH₃) have the same formula, C₂H₆O. Which boils higher?`,
    options: ['Ethanol, because it hydrogen-bonds', 'Dimethyl ether, because it is more compact', 'They boil at the same temperature since they have the same molar mass', 'Dimethyl ether, because O is in the middle'],
    answer: [0],
    hints: [r`Same molar mass, so compare the strongest force type. Where are the H atoms in each?`],
    work: [r`Ethanol has an O–H group → hydrogen bonding.`, r`Dimethyl ether has all H on C → dipole–dipole + London only.`, r`Similar size, stronger force type → ethanol boils higher.`],
    explanation: r`With the same molar mass, the force type decides. **Ethanol** has an O–H and hydrogen-bonds; dimethyl ether is polar but has no H on O. (General knowledge: ethanol 78 °C, dimethyl ether −24 °C.)`,
  },
  {
    kind: 'open', topic: TOP.rank, source: 'generated', slides: [16, 35], difficulty: 3,
    stem: r`Rank CH₄, H₂S and H₂O by boiling point (lowest first). For each, state the intermolecular forces present and justify the ranking.`,
    answer: r`**CH₄ < H₂S < H₂O.**
- CH₄: symmetric tetrahedron, nonpolar → London only, small molecule → lowest (−161.5 °C, s25).
- H₂S: bent, polar → dipole–dipole + London; S is not N/O/F, so no H-bonding (≈ −60 °C on s16).
- H₂O: bent, polar, H on O → hydrogen bonding + dipole–dipole + London → highest (100 °C), even though it is lighter than H₂S.`,
    rubric: [
      'Correct order CH₄ < H₂S < H₂O',
      'CH₄: nonpolar, London only',
      'H₂S: polar, dipole–dipole (no H-bonding because S is not N/O/F)',
      'H₂O: hydrogen bonding explains why it beats the heavier H₂S',
    ],
    hints: [r`Use the procedure: ions? polar? H on N/O/F? London always.`, r`H₂O is lighter than H₂S. What overrides the molar-mass rule?`],
    work: [r`CH₄: London only.`, r`H₂S: dipole–dipole + London.`, r`H₂O: H-bonding + dipole–dipole + London.`, r`Force type decides (similar small sizes): CH₄ < H₂S < H₂O.`],
    explanation: r`CH₄ (London) < H₂S (dipole–dipole) < H₂O (hydrogen bonding). H₂O beats H₂S despite its lower molar mass because H-bonds are much stronger (s16).`,
  },

  // ───────────── compressibility & diffusion ─────────────
  {
    kind: 'mcq', topic: TOP.pack, source: 'generated', slides: [37], difficulty: 1,
    stem: r`Why are gases highly compressible while liquids and solids are nearly incompressible?`,
    options: [
      'Gas molecules are far apart with weak attractions; in liquids and solids molecules are already very close',
      'Gas molecules are smaller than liquid molecules',
      'Liquids have no intermolecular forces',
      'Gases have stronger intermolecular forces',
    ],
    answer: [0],
    hints: [r`Compressing means pushing molecules into a smaller volume. How much empty space is there to remove?`],
    work: [r`Gas: mostly empty space, weak IMFs → easy to squeeze.`, r`Liquid/solid: molecules already touching, stronger IMFs → nearly incompressible (s37).`],
    explanation: r`Compressibility depends on how tightly molecules are packed (s37). In a **gas** the molecules are far apart (weak IMFs), so there is space to remove. In liquids and solids they are already very close.`,
  },
  {
    kind: 'order', topic: TOP.pack, source: 'generated', slides: [39, 40], difficulty: 1,
    stem: r`Rank the rate of diffusion at room temperature, slowest first: liquid, gas, solid.`,
    items: ['liquid', 'gas', 'solid'], answer: [2, 0, 1], ends: ['slowest', 'fastest'],
    hints: [r`How far does a molecule travel between collisions in each state?`],
    work: [r`Gas: long distances between collisions → rapid.`, r`Liquid: molecules close, many collisions → slow.`, r`Solid: essentially nonexistent at room temperature (increases at high T) (s40).`],
    explanation: r`**solid < liquid < gas** (s39–s40). Diffusion in solids is practically nonexistent at room temperature but increases at high temperature.`,
  },

  // ───────────── surface tension, wetting, surfactants ─────────────
  {
    kind: 'mcq', topic: TOP.surf, source: 'generated', slides: [41, 42], difficulty: 2,
    stem: r`Why do molecules at the **surface** of a liquid have higher potential energy than those in the bulk?`,
    options: [
      'They have fewer neighbours, so fewer attractions (pulled only down and sideways)',
      'They move faster than molecules inside',
      'They are attracted equally in all directions',
      'They have formed covalent bonds with air',
    ],
    answer: [0],
    hints: [r`Count the attractions a molecule feels inside the liquid versus on the surface.`],
    work: [r`Inside: IMFs pull in all directions (s41).`, r`At the surface: only down and to the side, so fewer attractions → higher PE (s42).`, r`The liquid minimises its surface area to lower its energy: surface tension.`],
    explanation: r`A surface molecule has **fewer attractive neighbours** (only below and beside it), so its potential energy is higher (s41–s42). That is why liquids minimise surface area. Surface tension = energy to increase the surface by a unit area.`,
  },
  {
    kind: 'mcq', topic: TOP.surf, source: 'generated', slides: [43], difficulty: 1,
    stem: r`Which liquid would you expect to have the **highest** surface tension?`,
    options: ['Water, H₂O', 'Hexane, C₆H₁₄', 'Diethyl ether, (C₂H₅)₂O', 'Pentane, C₅H₁₂'],
    answer: [0],
    hints: [r`Surface tension increases as the IMFs increase (s43). Which liquid has the strongest IMFs?`],
    work: [r`Water hydrogen-bonds extensively; hexane and pentane have London only; ether has dipole–dipole + London.`, r`Strongest IMFs → highest surface tension → **water**.`],
    explanation: r`Surface tension ↑ as IMF ↑ (s43). **Water** with its hydrogen bonds has the strongest IMFs of these liquids, which is why you can fill a glass above the rim.`,
  },
  {
    kind: 'mcq', topic: TOP.surf, source: 'generated', slides: [44, 45], difficulty: 2,
    stem: r`Water spreads into a thin film on **clean** glass but forms beads on **greasy** glass. Why?`,
    options: [
      'Water hydrogen-bonds to the SiO₂ surface of clean glass; grease interacts with water only through weak London forces',
      'Grease raises the boiling point of water',
      'Clean glass is nonpolar',
      'Water is nonpolar and grease is polar',
    ],
    answer: [0],
    hints: [r`Wetting happens only when the liquid–surface attraction is about as strong as the attraction inside the liquid (s44).`],
    work: [r`Clean glass (SiO₂) has O atoms that water can H-bond to: liquid–surface attraction comparable to water–water → wetting.`, r`Grease is nonpolar: only London forces with water, much weaker than water–water H-bonds → beads (s45).`],
    explanation: r`(s45) Water wets clean glass because it **forms H-bonds to the SiO₂ surface**. Grease interacts with water only through **London forces**, too weak compared with water's own H-bonds, so the water beads up.`,
  },
  {
    kind: 'mcq', topic: TOP.surf, source: 'generated', slides: [45, 46, 51], difficulty: 2,
    stem: r`How does a surfactant (e.g. a long-chain sulfonate, R–SO₃⁻ Na⁺) help water clean a greasy surface?`,
    options: [
      'Its nonpolar chain interacts with grease and its polar (ionic) end with water; it also lowers water\'s surface tension',
      'It raises the surface tension of water so water beads more',
      'It reacts covalently with grease to form water',
      'It makes grease polar',
    ],
    answer: [0],
    hints: [r`A surfactant has both polar and nonpolar parts (s46). Which part likes which substance?`],
    work: [r`Nonpolar hydrocarbon end ↔ grease (London forces).`, r`Polar/ionic end ↔ water (ion–dipole, H-bonds).`, r`This increases the solubility of grease in water, and lowering the surface tension lets water reach the surface (s45).`],
    explanation: r`Surfactants have **polar and nonpolar characteristics** (s46): the nonpolar end interacts with grease and the polar end with water, increasing the solubility of grease in water. They also **lower the surface tension** of water (s45).`,
  },

  // ───────────── viscosity & solubility ─────────────
  {
    kind: 'mcq', topic: TOP.visc, source: 'generated', slides: [48], difficulty: 1,
    stem: r`What happens to the viscosity of a liquid (e.g. honey) when it is heated?`,
    options: ['It decreases', 'It increases', 'It stays the same', 'It first increases, then decreases'],
    answer: [0],
    hints: [r`Higher temperature means more kinetic energy to overcome the attractions between molecules.`],
    work: [r`s48: viscosity decreases as temperature increases.`, r`Faster molecules overcome the IMFs more easily and slide past one another.`],
    explanation: r`**Viscosity decreases as temperature increases** (s48): with more kinetic energy the molecules overcome their attractions and flow more easily. (Warm honey pours faster.)`,
  },
  {
    kind: 'mcq', topic: TOP.visc, source: 'generated', slides: [51], difficulty: 1,
    stem: r`Which substance would dissolve best in hexane (C₆H₁₄, nonpolar)?`,
    options: ['Octane, C₈H₁₈', 'NaCl', 'CH₃OH', 'Water'],
    answer: [0],
    hints: [r`"Like dissolves like" (s51). Which candidate is also nonpolar?`],
    work: [r`Hexane is nonpolar (London only).`, r`Octane is also nonpolar: similar attractions → mixes well.`, r`NaCl (ionic), CH₃OH and water (polar, H-bonding) prefer polar solvents.`],
    explanation: r`To dissolve a nonpolar substance use a nonpolar solvent (s51). **Octane** has the same type of attractions as hexane. Ionic NaCl and the H-bonding liquids do not interact well with hexane.`,
  },

  // ───────────── phase changes & evaporation ─────────────
  {
    kind: 'mcq', topic: TOP.evap, source: 'generated', slides: [55], difficulty: 2,
    stem: r`Why does a liquid **cool down** as it evaporates (if no heat is supplied)?`,
    options: [
      'The molecules that escape have higher-than-average KE, so the average KE of those left behind falls',
      'Evaporation releases heat',
      'The remaining molecules form stronger covalent bonds',
      'The surface area decreases',
    ],
    answer: [0],
    hints: [r`Which molecules are able to escape the attraction of their neighbours?`, r`Temperature is proportional to the **average** KE.`],
    work: [r`Only molecules with enough KE to overcome the IMFs escape: they have larger than average KE (s55).`, r`Removing the fastest molecules lowers the average KE of the rest → T falls.`],
    explanation: r`Molecules that escape have **larger than average KE**. When they leave, the **average KE of the remaining molecules is lower**, so the temperature drops (s55). (Evaporation is endothermic: it absorbs heat rather than releasing it.)`,
  },
  {
    kind: 'mcq', topic: TOP.evap, source: 'generated', slides: [57], difficulty: 2,
    stem: r`Two liquids A and B are at the same temperature. On their KE-distribution graphs, A has a **larger** shaded area beyond its minimum escape energy than B. Which statement is correct?`,
    options: [
      'A has weaker IMFs and evaporates faster',
      'A has stronger IMFs and evaporates faster',
      'B has weaker IMFs and evaporates faster',
      'Both evaporate at the same rate because T is the same',
    ],
    answer: [0],
    hints: [r`The shaded area is the fraction of molecules with enough KE to escape.`, r`Stronger IMFs move the minimum escape energy to the right or left?`],
    work: [r`Same T → same KE distribution shape.`, r`A larger shaded area means a lower minimum escape KE → weaker IMFs.`, r`More molecules can escape → A evaporates faster (s57).`],
    explanation: r`The shaded area = fraction with enough KE to escape (s57). A's larger area means it needs **less KE to escape**, i.e. **smaller IMFs**, so **A evaporates faster**; B (larger IMFs) evaporates slower.`,
  },
  {
    kind: 'mcq', topic: TOP.evap, source: 'generated', slides: [55, 56], difficulty: 1,
    stem: r`The rate of evaporation of a liquid depends on which factors (s55)?`,
    options: [
      'Temperature, surface area and strength of the intermolecular attractions',
      'Temperature only',
      'Molar mass only',
      'Surface area and the colour of the container',
    ],
    answer: [0],
    hints: [r`Think about what controls how many molecules have enough energy **and** are at the surface.`],
    work: [r`Higher T → larger fraction with escape KE (s56).`, r`Larger surface area → more molecules at the surface.`, r`Weaker IMFs → lower escape energy.`],
    explanation: r`(s55) **Temperature, surface area and IMF strength.** Per unit surface area, the rate rises with T because a larger fraction of molecules has enough KE to escape (s56).`,
  },
  {
    kind: 'short', topic: TOP.evap, source: 'generated', slides: [53, 54], difficulty: 1,
    stem: r`Name each phase change and say whether it is endothermic or exothermic.`,
    blanks: [
      { label: 'Solid → gas (name)', type: 'text', accept: ['sublimation', 'sublime', 'subliming'] },
      { label: 'Solid → gas: endo or exo?', type: 'text', accept: ['endothermic', 'endo'], wrong: [{ match: 'exothermic', msg: 'To become a gas the molecules must be pulled apart against their attractions, which takes energy.' }] },
      { label: 'Gas → liquid (name)', type: 'text', accept: ['condensation', 'condensing', 'condense', 'cooling'] },
      { label: 'Gas → liquid: endo or exo?', type: 'text', accept: ['exothermic', 'exo'], wrong: [{ match: 'endothermic', msg: 'When molecules come together and attract each other, energy is released.' }] },
    ],
    hints: [r`Ice cubes left in the freezer slowly disappear (s54). Dew forms on cool ground.`, r`Separating molecules costs energy; bringing them together releases it.`],
    work: [r`Solid → gas: **sublimation**, endothermic (IMFs overcome).`, r`Gas → liquid: **condensation**, exothermic (attractions form) (s54).`],
    explanation: r`Solid → gas is **sublimation** (endothermic). Gas → liquid is **condensation** (exothermic) (s54). Evaporation (liquid → gas) also requires energy (s53).`,
  },

  // ───────────── dynamic equilibrium ─────────────
  {
    kind: 'mcq', topic: TOP.eq, source: 'generated', slides: [59, 60], difficulty: 1,
    stem: r`A liquid is placed in an empty sealed container. Once the amount of vapour stops changing, which statement is true?`,
    options: [
      'Evaporation and condensation continue at equal rates',
      'Evaporation has stopped completely',
      'Condensation has stopped completely',
      'All the liquid has evaporated',
    ],
    answer: [0],
    hints: [r`Do the molecules stop moving when the levels stop changing?`],
    work: [r`At first the liquid evaporates; vapour molecules then strike the surface and condense (s59).`, r`Eventually rate of evaporation = rate of condensation (s60): a **dynamic** equilibrium. Both processes continue.`],
    explanation: r`At equilibrium the **rate of evaporation equals the rate of condensation** (s60). Both processes keep going, which is why it is called a *dynamic* equilibrium; the amounts stay constant only because the rates are equal.`,
  },
  {
    kind: 'mcq', topic: TOP.eq, source: 'generated', slides: [61], difficulty: 1,
    stem: r`An insulated cup holds ice and water at 0 °C, with no heat added or removed. What happens?`,
    options: [
      'Melting and freezing occur at the same rate, so the amounts of ice and water stay constant',
      'All the ice slowly melts',
      'All the water slowly freezes',
      'Nothing happens at the molecular level',
    ],
    answer: [0],
    hints: [r`This is the solid–liquid version of the liquid–vapour equilibrium.`],
    work: [r`At the melting point a dynamic equilibrium exists between solid and liquid (s61).`, r`As long as no heat is added or removed, melting and freezing occur at the same rate.`],
    explanation: r`At the melting point, with no heat exchanged, **melting and freezing occur at the same rate** (s61): a dynamic equilibrium. Molecules keep switching phases, but the totals do not change.`,
  },
  {
    kind: 'mcq', topic: TOP.eq, source: 'generated', slides: [58], difficulty: 2,
    stem: r`Two liquids are each sealed in identical containers at the same temperature and reach equilibrium. Liquid X has much stronger intermolecular attractions than liquid Y. Which is true?`,
    options: [
      'A larger fraction of X stays in the condensed (liquid) phase',
      'A larger fraction of X is in the vapour phase',
      'Both have the same fraction in the vapour',
      'X never reaches equilibrium',
    ],
    answer: [0],
    hints: [r`Stronger attractions make it harder for molecules to separate.`],
    work: [r`s58: the fraction of molecules in the condensed state is higher when the intermolecular attractions are higher.`, r`So X keeps more molecules in the liquid; Y has more in the vapour.`],
    explanation: r`Fraction in the condensed state is **higher when IMFs are higher** (s58). X stays mostly liquid; Y (weaker IMFs) puts a larger fraction into the vapour. (This is the bridge to vapour pressure in L12.)`,
  },
  {
    kind: 'open', topic: TOP.eq, source: 'generated', slides: [59, 60, 62], difficulty: 2,
    stem: r`Describe, at the molecular level, how a liquid placed in an empty closed container reaches equilibrium with its vapour. Then state what is equal in the analogous equilibrium for **sublimation**.`,
    answer: r`At first only evaporation happens: molecules at the surface with enough KE escape into the empty space. As vapour builds up, some vapour molecules strike the liquid surface, give up kinetic energy and **condense**. The condensation rate grows as the vapour builds up until **rate of evaporation = rate of condensation** (s60). The amounts then stay constant, but both processes continue: a **dynamic equilibrium**. For sublimation (s62), molecules leave the solid at the same rate as vapour molecules condense back onto the crystal.`,
    rubric: [
      'Initially evaporation only; vapour builds up',
      'Vapour molecules strike the surface and condense, giving up KE',
      'Equilibrium when rate of evaporation = rate of condensation',
      'Dynamic: both processes continue, amounts constant',
      'Sublimation: rate of sublimation = rate of condensation onto the solid',
    ],
    hints: [r`What happens in the first instant, when there is no vapour yet?`, r`What process starts once there are molecules in the gas phase?`],
    work: [r`Evaporation first (s59).`, r`Condensation begins once vapour is present (s59).`, r`Rates become equal → dynamic equilibrium (s60).`, r`Sublimation analogue: sublime and condense at the same rate (s62).`],
    explanation: r`Evaporation first; condensation increases as the vapour accumulates; equilibrium when the two rates are equal, with both still occurring. For solids: molecules sublime and condense onto the crystal at the same rate (s62).`,
  },
]

// Options are not shuffled at render time and most MCQs above were written with the key first, so rotate the options of
// non-slide MCQs deterministically to spread the keys over A–E (slide questions keep the slide's own lettering).
function spread(q: NoId<Question>, i: number): NoId<Question> {
  if (q.kind !== 'mcq' || q.source === 'slide') return q
  const n = q.options.length, k = (i * 3) % n
  const options = q.options.map((_, j) => q.options[(j - k + n) % n])
  return { ...q, options, answer: q.answer.map((a) => (a + k) % n) }
}
export const questions: Question[] = raw.map((q, i) => ({ ...spread(q, i), id: `l11-q${String(i + 1).padStart(2, '0')}`, lecture: 'L11' }) as Question)

const fc: [string, string, string][] = [
  [TOP.states, r`What two things decide whether a substance is a gas, liquid or solid?`, r`Average kinetic energy of the particles ($KE\propto T$, pulls apart) versus the strength of the intermolecular forces (holds together) (s3).`],
  [TOP.states, r`Gas vs liquid vs solid: volume and shape?`, r`Gas keeps neither; liquid keeps volume, not shape; solid keeps both (s2, s38).`],
  [TOP.states, r`Intra- vs intermolecular for HCl?`, r`H–Cl bond 431 kJ/mol (intramolecular, strong) vs $\Delta H_{vap}$ 16 kJ/mol (intermolecular, weak) (s5).`],
  [TOP.states, r`What is broken when a substance melts or boils?`, r`Intermolecular forces, **not** covalent bonds (s9).`],
  [TOP.states, r`Four main types of IMF (s10)?`, r`Dipole–dipole (incl. hydrogen bonds), London dispersion, ion–dipole (incl. ion–induced dipole).`],
  [TOP.dd, r`Dipole–dipole forces: between what, how strong, distance law?`, r`Polar molecules with permanent dipoles; about 1% (s13) / 1–5% (s33) of a covalent bond; fall off as $1/d^3$.`],
  [TOP.dd, r`Why is CO₂ nonpolar although C=O is polar?`, r`Linear and symmetric: the bond dipoles cancel (s8).`],
  [TOP.hb, r`Hydrogen bond: requirement and strength?`, r`H bonded directly to N, O or F, attracted to a lone pair on N/O/F of a neighbour. About 40 kJ/mol, 5–10% of a covalent bond (s14, s33).`],
  [TOP.hb, r`Why is the hydrogen bond so strong?`, r`Very polar H–X; δ+H is almost a bare proton; small X gives high charge density, so molecules approach closely (s14).`],
  [TOP.hb, r`Which hydrides boil "too high" on s16?`, r`NH₃, H₂O, HF (period 2): hydrogen bonding. CH₄ follows the trend.`],
  [TOP.hb, r`Why does water expand on freezing?`, r`H-bonds lock ice into an open tetrahedral network (s17).`],
  [TOP.lon, r`Origin of London dispersion forces?`, r`An instantaneous dipole (distorted electron cloud) induces a dipole in a neighbour → net attraction (s18).`],
  [TOP.lon, r`London forces: which molecules, distance law?`, r`**All** molecules (polar or not, charged or neutral); fall off as $1/d^6$ (s20).`],
  [TOP.lon, r`Three factors that set London strength (s21)?`, r`Polarizability, molecular size (number of atoms, molar mass), molecular shape.`],
  [TOP.lon, r`Polarizability?`, r`Ease with which the electron cloud can be distorted. Larger atoms/molecules, more electrons → more polarizable (s22).`],
  [TOP.lon, r`Halogen bp (s24)?`, r`F₂ −188.1, Cl₂ −34.6, Br₂ 58.8, I₂ 184.4 °C.`],
  [TOP.lon, r`Noble gas bp (s24)?`, r`He −268.6, Ne −245.9, Ar −185.7, Kr −152.3, Xe −107.1, Rn −61.8 °C.`],
  [TOP.lon, r`Alkane bp (s25)?`, r`CH₄ −161.5, C₂H₆ −88.6, C₃H₈ −42.1, C₄H₁₀ −0.5, C₅H₁₂ 36.1, C₆H₁₄ 68.7, C₂₂H₄₆ 327 °C.`],
  [TOP.shape, r`Neopentane vs *n*-pentane?`, r`Both C₅H₁₂. Compact neopentane 9.5 °C < chain *n*-pentane 36.1 °C: larger contact area → stronger London (s28).`],
  [TOP.ion, r`Ion–dipole: orientation of water?`, r`Around a cation the δ− O points in; around an anion the δ+ H points in (s30). Strongest IMF (s34).`],
  [TOP.ion, r`AlCl₃·6H₂O?`, r`Six H₂O held to Al³⁺ by ion–dipole attraction, at the vertices of an octahedron (s31).`],
  [TOP.ion, r`Ion–induced dipole: example and dependence?`, r`I⁻ + benzene. Depends on ion charge and neighbour polarizability; strong because the ion's charge does not flicker (s32).`],
  [TOP.rank, r`IMF strength order (s35)?`, r`Ion–dipole > hydrogen bonding > dipole–dipole > London dispersion.`],
  [TOP.rank, r`Procedure to list all IMFs?`, r`London always; + dipole–dipole if polar; + H-bonding if H on N/O/F; + ion–dipole if an ion meets a polar molecule.`],
  [TOP.rank, r`Slide answers s23, s29, s36?`, r`s23 B (ethanol: H-bond, dipole–dipole, London). s29 D (Cl₂; HF). s36 CH₃OH > H₂S > CBr₄ > Ne.`],
  [TOP.pack, r`Compressibility and diffusion across states?`, r`Gases very compressible, diffuse rapidly; liquids nearly incompressible, diffuse slowly; solids incompressible, diffusion nonexistent at room T (s37–s40).`],
  [TOP.surf, r`Surface tension: what and why?`, r`Energy to increase the surface by unit area. Surface molecules have fewer attractions, so higher PE; liquid minimises area. ↑ as IMF ↑ (s41–s43).`],
  [TOP.surf, r`When does a liquid wet a surface?`, r`When the liquid–surface attraction is about as strong as within the liquid. Water wets clean glass (H-bonds to SiO₂), not greasy glass (s44–s45).`],
  [TOP.surf, r`Surfactant?`, r`Long hydrocarbon chain + polar (ionic) end. Nonpolar end ↔ grease, polar end ↔ water; lowers water's surface tension (s45–s46).`],
  [TOP.visc, r`Viscosity: depends on what?`, r`Resistance to flow (internal friction). ↑ with IMF strength and molecular size/shape; ↓ as T ↑ (s47–s48).`],
  [TOP.visc, r`Solubility rule?`, r`"Like dissolves like": polar in polar, nonpolar in nonpolar (s51). CH₄ is not soluble in water (s52).`],
  [TOP.evap, r`Rate of evaporation depends on?`, r`Temperature, surface area, IMF strength (s55). Escaping molecules have above-average KE, so the liquid cools.`],
  [TOP.evap, r`KE distribution, liquids A vs B (s57)?`, r`Smaller IMFs → lower escape KE → larger shaded fraction → evaporates faster.`],
  [TOP.eq, r`Dynamic equilibrium (liquid–vapour)?`, r`Rate of evaporation = rate of condensation; both continue (s60). Same idea for melting (s61) and sublimation (s62).`],
]
export const flashcards: Flashcard[] = fc.map(([topic, front, back], i) => ({ id: `l11-f${String(i + 1).padStart(2, '0')}`, lecture: 'L11', topic, front, back }))
