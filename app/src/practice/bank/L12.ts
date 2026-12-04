// Question bank + flashcards for L12 (Solids). Owned by the L12 bank agent.
// Slide questions ("Your Turn!", "Learning Check", "Sample Homework Problem") keep source: 'slide' and their slide number.
// Where a slide's printed answer is wrong (s23 radians slip, s26 arithmetic slip, s43 c(water) typo) we teach the
// corrected value and name the slide value as a trap, matching content/L12.ts.
import type { Flashcard, Question } from '../../types'

const r = String.raw
type NoId<T> = T extends unknown ? Omit<T, 'id' | 'lecture'> : never

/** Topic strings. Every one is mapped to Materials sections in ../topicRefs/L12.ts. */
export const TOP = {
  types: 'Crystalline & amorphous solids',
  cubic: 'Cubic unit cells',
  pack: 'Close packing of spheres',
  count: 'Counting atoms per unit cell',
  ionic: 'Ionic crystal lattices',
  bragg: 'X-ray diffraction & Bragg equation',
  geom: 'Atomic radius & density from unit cells',
  xtal: 'Types of crystalline solids',
  bp: 'Vapor pressure of solids & boiling point',
  heat: 'Heating curves & phase-change energies',
  lech: "Le Chatelier & liquid–vapor equilibrium",
  phase: 'Phase diagrams & supercritical fluids',
} as const

const raw: NoId<Question>[] = [
  // ======================= slide questions =======================
  {
    kind: 'short', topic: TOP.ionic, source: 'slide', slides: [16], difficulty: 2,
    stem: r`**Learning Check (slide 16).** Determine the number of each type of ion in the unit cell of CsCl (Cs⁺ at the 8 corners, Cl⁻ at the body centre), ZnS (S²⁻ at the corners and face centres, 4 Zn²⁺ fully inside) and CaF₂ (Ca²⁺ at the corners and face centres, 8 F⁻ fully inside).`,
    blanks: [
      { label: 'CsCl: Cs⁺', type: 'number', accept: ['1'], tol: { abs: 0 }, wrong: [{ match: '8', msg: 'Each corner ion is shared by 8 unit cells, so 8 corners × ⅛ = 1, not 8.' }] },
      { label: 'CsCl: Cl⁻', type: 'number', accept: ['1'], tol: { abs: 0 } },
      { label: 'ZnS: Zn²⁺', type: 'number', accept: ['4'], tol: { abs: 0 } },
      { label: 'ZnS: S²⁻', type: 'number', accept: ['4'], tol: { abs: 0 }, wrong: [{ match: '14', msg: '14 is the number of S²⁻ spheres you can see. Corners count ⅛ and faces ½.' }] },
      { label: 'CaF₂: Ca²⁺', type: 'number', accept: ['4'], tol: { abs: 0 } },
      { label: 'CaF₂: F⁻', type: 'number', accept: ['8'], tol: { abs: 0 }, wrong: [{ match: '4', msg: 'The formula CaF₂ needs two F⁻ for every Ca²⁺. All 8 F⁻ are fully inside the cell.' }] },
    ],
    hints: [
      r`Use the site rules of slide 14: body 1, face ½, edge ¼, corner ⅛.`,
      r`An ion drawn completely inside the cube counts as 1. A cube has 8 corners and 6 faces.`,
      r`Check each answer against the formula: the ratio must match CsCl, ZnS and CaF₂.`,
    ],
    work: [
      r`CsCl: Cs⁺ $= 8\times\tfrac18 = 1$; Cl⁻ at the body centre $= 1$. Ratio **1 : 1**.`,
      r`ZnS: S²⁻ $= 8\times\tfrac18 + 6\times\tfrac12 = 1 + 3 = 4$; Zn²⁺ fully inside $= 4$. Ratio **4 : 4**.`,
      r`CaF₂: Ca²⁺ $= 8\times\tfrac18 + 6\times\tfrac12 = 4$; F⁻ fully inside $= 8$. Ratio **4 : 8** = 1 : 2, matching CaF₂.`,
    ],
    explanation: r`Count each ion with the slide 14 weights (corner ⅛, face ½, body 1). **CsCl 1 : 1** (8 × ⅛ Cs⁺ and one Cl⁻ in the centre), **ZnS 4 : 4** (S²⁻ forms an FCC cell, 8 × ⅛ + 6 × ½ = 4; four Zn²⁺ inside), **CaF₂ 4 : 8** (Ca²⁺ FCC = 4; eight F⁻ inside). Each ratio reproduces the formula and balances the charges, e.g. 4(+2) + 8(−1) = 0 for CaF₂.`,
  },
  {
    kind: 'short', topic: TOP.geom, source: 'slide', slides: [26], difficulty: 2,
    stem: r`**Learning Check (slide 26).** Silver packs in a face-centered cubic fashion. The interplanar distance $d$ corresponds to the length of a side of the unit cell and is 4.07 Å. What is the radius of a silver atom (in Å)?`,
    blanks: [
      { label: 'r(Ag)', type: 'number', accept: ['1.44'], tol: { rel: 0.015 }, unit: 'Å',
        wrong: [
          { match: '0.536', msg: 'That is the value printed on slide 26, but it fails its own equation: 2√2 × 0.536 = 1.52 Å, not 4.07 Å. Recompute r = a / (2√2).' },
          { match: '2.035', msg: 'a = 2r holds only for simple cubic. In FCC the atoms touch along the face diagonal.' },
          { match: '1.76', msg: 'You used the body diagonal (√3·a = 4r), which is BCC. FCC atoms touch along the face diagonal (√2·a).' },
        ] },
    ],
    hints: [
      r`In an FCC cell, along which line do the atoms actually touch?`,
      r`The face diagonal has length $\sqrt2\,a$ and passes through a corner atom, the face-centre atom and another corner atom. How many radii is that?`,
    ],
    work: [
      r`FCC: atoms touch along the face diagonal, so $\sqrt2\,a = 4r$, i.e. $a = 2\sqrt2\,r$.`,
      r`$r = \dfrac{a}{2\sqrt2} = \dfrac{4.07\ \text{\AA}}{2.828} = 1.44\ \text{\AA}$ (= 144 pm).`,
      r`Check: $2\sqrt2 \times 1.44 = 4.07$ ✓. The slide's 0.536 Å gives $2\sqrt2\times0.536 = 1.52$ Å, so it is an arithmetic slip.`,
    ],
    explanation: r`For FCC, $a = 2\sqrt2\,r$, so $r = 4.07/(2\sqrt2) = 4.07/2.828 = $ **1.44 Å (144 pm)**. Slide 26 prints $r = 0.536$ Å, which does not satisfy its own equation; 1.44 Å is the correct value.`,
  },
  {
    kind: 'numeric', topic: TOP.geom, source: 'slide', slides: [28], difficulty: 3,
    stem: r`**Sample Homework Problem (slide 28).** Potassium chloride crystallizes with the rock-salt structure. When bathed in X-rays, the layers of atoms corresponding to the surfaces of the unit cell produce a diffracted beam ($\lambda = 154$ pm, first order) at an angle of 6.97°. Calculate the density of KCl in g/cm³. ($M_{KCl} = 74.55$ g/mol)`,
    answer: 1.94, unit: 'g/cm³', tol: { rel: 0.02 },
    steps: [
      { prompt: r`Edge length $a$ (= $d$, since the diffracting layers are the cell faces), in pm`, answer: 634.5, unit: 'pm', tol: { rel: 0.01 } },
      { prompt: r`Volume of the unit cell $a^3$ in cm³`, answer: 2.555e-22, unit: 'cm³', tol: { rel: 0.02 } },
      { prompt: r`Mass of one unit cell in g (rock salt has 4 KCl per cell)`, answer: 4.952e-22, unit: 'g', tol: { rel: 0.01 } },
    ],
    hints: [
      r`First use the Bragg equation to get $d$. The layers are the faces of the unit cell, so what does $d$ equal?`,
      r`Density = mass of one cell ÷ volume of one cell. How many formula units does a rock-salt (NaCl-type) cell hold?`,
      r`Convert pm to cm before cubing: 1 pm = $10^{-10}$ cm.`,
    ],
    work: [
      r`Bragg, $n = 1$: $d = \dfrac{\lambda}{2\sin\theta} = \dfrac{154}{2\sin6.97°} = \dfrac{154}{2(0.1213)} = 634.5$ pm. Here $d = a$.`,
      r`$a = 634.5\ \text{pm} = 6.345\times10^{-8}$ cm, so $a^3 = 2.555\times10^{-22}$ cm³.`,
      r`Rock salt: 4 KCl per cell. Mass $= \dfrac{4 \times 74.55}{6.022\times10^{23}} = 4.952\times10^{-22}$ g.`,
      r`$\rho = \dfrac{4.952\times10^{-22}}{2.555\times10^{-22}} = 1.94$ g/cm³.`,
    ],
    explanation: r`$a = d = 154/(2\sin6.97°) = 634.5$ pm. $\rho = \dfrac{Z M}{N_A a^3} = \dfrac{4(74.55)}{(6.022\times10^{23})(6.345\times10^{-8})^3} = $ **1.94 g/cm³**. (The density formula is general knowledge; the slides give no answer for this problem.)`,
  },
  {
    kind: 'mcq', topic: TOP.geom, source: 'slide', slides: [29, 30], difficulty: 2,
    stem: r`**Your Turn! (slide 29).** Ytterbium crystallizes with a face-centered cubic lattice. The atomic radius of ytterbium is 175 pm. Determine the unit cell length.`,
    options: ['495 pm', '700 pm', '350 pm', '990 pm', '247 pm'],
    answer: [0],
    hints: [
      r`In FCC the atoms touch along a face diagonal. How long is a face diagonal in terms of $a$?`,
      r`Set the face diagonal equal to the number of radii that lie along it, then solve for $a$.`,
    ],
    work: [
      r`Face diagonal $= \sqrt2\,a$ and it holds $4r$.`,
      r`$a = \dfrac{4r}{\sqrt2} = \dfrac{4(175)}{1.414} = 495$ pm → **A**.`,
    ],
    explanation: r`$\sqrt2\,a = 4r$ ⇒ $a = 4(175)/\sqrt2 = 495$ pm (**A**, slide 30). 350 pm assumes $a = 2r$ (simple cubic); 700 pm is $4r$ (forgetting the √2); 247 pm is half the correct value.`,
  },
  {
    kind: 'short', topic: TOP.xtal, source: 'slide', slides: [35], difficulty: 1,
    stem: r`**Learning Check (slide 35).** Classify each substance as the most likely type of solid (ionic, molecular, covalent or metallic).
- **X**: pulverizes when struck; non-conductive of heat and electricity
- **Y**: white crystalline solid that conducts electrical current when molten or dissolved
- **Z**: shiny, conductive, malleable, with a high melting temperature`,
    blanks: [
      { label: 'X', type: 'text', accept: ['molecular', 'molecular solid', 'molecular crystal'], wrong: [{ match: 'covalent', msg: 'Covalent network solids are very hard; they do not pulverise when struck.' }, { match: 'ionic', msg: 'Ionic solids are hard and conduct when molten. X is soft and never conducts.' }] },
      { label: 'Y', type: 'text', accept: ['ionic', 'ionic solid', 'ionic crystal'], wrong: [{ match: 'metallic', msg: 'A metal conducts as a solid too. Conducting only when molten or dissolved means the ions must be freed first.' }] },
      { label: 'Z', type: 'text', accept: ['metallic', 'metal', 'metallic solid', 'metallic crystal'] },
    ],
    hints: [
      r`Ask first: does it conduct as a solid, only when molten/dissolved, or never?`,
      r`Soft and crumbly points to weak forces between particles; shiny and malleable points to a sea of electrons.`,
    ],
    work: [
      r`X: soft (pulverises) and never conducts → weak intermolecular forces between neutral molecules → **molecular**.`,
      r`Y: conducts only when molten or dissolved → ions that are locked in place in the solid → **ionic**.`,
      r`Z: shiny, conductive, malleable → cations in a cloud of mobile electrons → **metallic**.`,
    ],
    explanation: r`Slide 35 key: **X molecular, Y ionic, Z metallic.** Conductivity is the fastest test: solid conductor → metallic; conductor only when molten/dissolved → ionic; non-conductor that is soft → molecular; non-conductor that is very hard → covalent network.`,
  },
  {
    kind: 'mcq', topic: TOP.xtal, source: 'slide', slides: [36], difficulty: 1,
    stem: r`**Your Turn! (slide 36).** Molecular crystals can contain all of the listed attraction forces **except**:`,
    options: ['Dipole–dipole attractions', 'Electrostatic forces', 'London forces', 'Hydrogen bonding'],
    answer: [1],
    hints: [
      r`What particles sit at the lattice sites of a molecular crystal: ions, atoms or neutral molecules?`,
      r`Which of the listed forces needs full charges (ions)?`,
    ],
    work: [
      r`Molecular crystals have neutral molecules at the lattice sites, held by intermolecular forces.`,
      r`London forces (all molecules), dipole–dipole (polar molecules) and H-bonding (H on N, O, F) are all possible.`,
      r`"Electrostatic forces" here means ion–ion attraction, which holds ionic crystals → **B**.`,
    ],
    explanation: r`Molecules attract each other through London, dipole–dipole and hydrogen-bonding forces. Ion–ion **electrostatic forces (B)** need cations and anions on the lattice sites, which is an ionic crystal. (No answer slide is given; B follows from the definitions.)`,
  },
  {
    kind: 'mcq', topic: TOP.bp, source: 'slide', slides: [40], difficulty: 1,
    stem: r`**Your Turn! (slide 40).** Which of the following will affect the boiling point of a substance?`,
    options: ['Molecular mass of the material', 'Intermolecular attractions', 'The external pressure on the material', 'All of these', 'None of these'],
    answer: [3],
    hints: [
      r`Recall the definition: b.p. is the temperature at which the vapor pressure equals what?`,
      r`Which of the options change the vapor pressure, and which change the pressure it has to reach?`,
    ],
    work: [
      r`b.p. = T at which vapor pressure = external pressure (s38). So the external pressure matters (C).`,
      r`Stronger IMFs → lower vapor pressure → higher b.p. (B).`,
      r`Larger molecular mass → larger electron cloud → stronger London forces → higher b.p. (A). So **D, all of these**.`,
    ],
    explanation: r`**D.** Molecular mass sets the London forces, intermolecular attractions set how easily molecules escape, and the external pressure sets the vapor pressure that must be reached. All three change the boiling point.`,
  },
  {
    kind: 'mcq', topic: TOP.heat, source: 'slide', slides: [43], difficulty: 3,
    stem: r`**Your Turn! (slide 43).** How much heat, in J, is required to convert 10.00 g of ice at −10.00 °C to water at 50.00 °C? Specific heat (J/g·K): ice 2.108, water 4.187. $\Delta H_{fus} = 6.010$ kJ/mol.

(The slide prints 1.487 for water, a typo: with it no option matches.)`,
    options: ['5483 J', '5643 J', '2304 J', '2364 J', '62,400 J'],
    answer: [1],
    hints: [
      r`Split the path into three segments: warm the ice, melt it, warm the water. Which formula fits a sloped segment and which a flat one?`,
      r`The melting step needs moles: $n = m/M$ with $M(\text{H}_2\text{O}) \approx 18.0$ g/mol. Convert kJ to J.`,
      r`Use the right specific heat for each phase.`,
    ],
    work: [
      r`Warm ice −10 → 0 °C: $q_1 = m c \Delta T = (10.00)(2.108)(10.00) = 210.8$ J.`,
      r`Melt at 0 °C: $n = 10.00/18.0 = 0.5556$ mol; $q_2 = 0.5556 \times 6010 = 3339$ J.`,
      r`Warm water 0 → 50 °C: $q_3 = (10.00)(4.187)(50.00) = 2094$ J.`,
      r`Total $= 210.8 + 3339 + 2094 = 5643$ J → **B**.`,
    ],
    explanation: r`$q = q_1 + q_2 + q_3 = 210.8 + 3339 + 2094 \approx$ **5643 J (B)**. With $c = 4.184$ and $M = 18.02$ you get 5638 J, still closest to B. Slide 43's c(water) = 1.487 gives 4289 J (not an option), so it is a typo for ≈ 4.187. The melting step is by far the largest: the flat part of the heating curve.`,
  },
  {
    kind: 'mcq', topic: TOP.phase, source: 'slide', slides: [53, 48], difficulty: 1,
    stem: r`**Your Turn! (slide 53).** Using the phase diagram of water (triple point B = 0.01 °C, 4.58 torr; normal b.p. 100 °C at 760 torr; normal m.p. 0 °C), what physical state is present at 89 °C and 760 mmHg?`,
    options: ['Solid', 'Liquid', 'Gas', 'Supercritical fluid', 'Not enough information is given'],
    answer: [1],
    hints: [
      r`760 mmHg = 760 torr = 1 atm. Move along that horizontal line.`,
      r`Between which two temperatures is water liquid at 1 atm?`,
    ],
    work: [
      r`At 760 torr the melting line BC is crossed at 0 °C and the vapor-pressure curve BD at 100 °C.`,
      r`89 °C lies between 0 and 100 °C → the **liquid** region → **B**.`,
    ],
    explanation: r`At 1 atm water is solid below 0 °C, liquid between 0 and 100 °C and gas above 100 °C. 89 °C is in the **liquid** region (**B**). It is far below the critical temperature, so "supercritical" is impossible.`,
  },
  {
    kind: 'short', topic: TOP.phase, source: 'slide', slides: [51], difficulty: 1,
    stem: r`**Slide 51 asks: "Where is the triple point?"** Read the triple point of CO₂ from its phase diagram.`,
    blanks: [
      { label: 'Temperature', type: 'number', accept: ['-57'], tol: { abs: 1 }, unit: '°C', wrong: [{ match: '-78', msg: '−78 °C is where dry ice sublimes at 1 atm, on the solid–gas line, not the triple point.' }] },
      { label: 'Pressure', type: 'number', accept: ['5.2'], tol: { abs: 0.1 }, unit: 'atm', wrong: [{ match: '1', msg: '1 atm is the normal-pressure line. The triple point is where all three phase lines meet.' }] },
    ],
    hints: [
      r`The triple point is where the three boundary lines meet.`,
      r`Follow the dashed lines from that meeting point to each axis.`,
    ],
    work: [
      r`The solid–gas, solid–liquid and liquid–gas lines meet at one point.`,
      r`The dashed lines from it reach **−57 °C** on the T axis and **5.2 atm** on the P axis.`,
    ],
    explanation: r`CO₂ triple point: **−57 °C, 5.2 atm**. Because 5.2 atm > 1 atm, liquid CO₂ cannot exist at normal pressure, and dry ice sublimes at −78 °C. (The critical point is not labelled on the slide; general knowledge puts it at about 31 °C and 73 atm.)`,
  },
  {
    kind: 'open', topic: TOP.phase, source: 'slide', slides: [50, 49], difficulty: 3,
    stem: r`**Case study (slide 50): the ice necklace.** A cube of ice can be hung on a string simply by pressing the string into the ice: the string sinks in and becomes embedded. Use the phase diagram of water to explain why.`,
    answer: r`The string presses on a very small area, so the ice just under it is at **high pressure**. In water's phase diagram the solid–liquid line **BC slopes to the left** (ice is less dense than liquid water). So at that higher pressure the melting point is **below 0 °C**, and ice that was just below 0 °C now lies in the **liquid** region: it **melts** and the string sinks. The meltwater flows around above the string, where the pressure is normal again, so it **refreezes** and locks the string in the ice. (Known as regelation; the density argument and the name are general knowledge, not on the slides.)`,
    rubric: [
      'The string puts high pressure on the ice directly under it',
      "Water's solid–liquid (melting) line slopes left / negative slope, because ice is less dense than liquid",
      'Higher pressure lowers the melting point, so the ice under the string melts',
      'The water refreezes above the string once the pressure is released',
    ],
    hints: [
      r`What does the string change about the ice directly beneath it: temperature or pressure?`,
      r`Look at line BC in the water diagram. Moving straight up (higher P at the same T) from just inside the solid region, where do you land?`,
      r`What happens to the water once it has flowed past the string and the pressure drops back?`,
    ],
    work: [
      r`A thin string concentrates the force, so the pressure on the ice under it rises.`,
      r`Water's melting line BC leans left: raising P at constant T can move ice into the liquid region (ice is less dense than water).`,
      r`So the ice under the string melts and the string sinks in.`,
      r`Above the string the pressure is back to normal; the water is still at about 0 °C and refreezes, embedding the string.`,
    ],
    explanation: r`Pressure under the string → melting (because water's BC line slopes left) → the string sinks → the water refreezes above it once the pressure is released. CO₂, whose melting line slopes right, would not do this.`,
  },

  // ======================= crystalline vs amorphous =======================
  {
    kind: 'mcq', topic: TOP.types, source: 'generated', slides: [2, 18], difficulty: 1,
    stem: r`Which solid is **amorphous**?`,
    options: ['Window glass', 'Table salt (NaCl)', 'Copper metal', 'Diamond', 'Ice'],
    answer: [0],
    hints: [r`Amorphous = considerable disorder, no regular repeating pattern. Which one is described on slide 18 as a "supercooled liquid"?`],
    work: [
      r`NaCl, Cu, diamond and ice all have a regular repeating arrangement → crystalline.`,
      r`Glass has little order and breaks with ragged edges → **amorphous**.`,
    ],
    explanation: r`Glass is the slide's example of an amorphous solid: little long-range order, called a "supercooled liquid", with ragged rather than clean edges when broken. The others are crystalline.`,
  },
  {
    kind: 'mcq', topic: TOP.types, source: 'generated', slides: [3, 4], difficulty: 1,
    stem: r`The **unit cell** of a crystal is:`,
    options: [
      'The smallest segment of the lattice that repeats regularly to build the whole crystal',
      'A single atom of the crystal',
      'The whole three-dimensional crystal',
      'The space between two atoms',
    ],
    answer: [0],
    hints: [r`Slide 3: think of the smallest tile that can wallpaper the whole pattern.`],
    work: [r`Unit cell = smallest repeating unit of the lattice (s3). The lattice = many repeats of it in 3-D (s4).`],
    explanation: r`The unit cell is the **smallest repeating unit** of the lattice; repeating it in three dimensions builds the lattice. It is neither one atom nor the whole crystal.`,
  },
  {
    kind: 'mcq', topic: TOP.types, source: 'generated', slides: [17], difficulty: 1,
    stem: r`According to slide 17, which is **not** listed as a factor affecting the crystalline structure of a solid?`,
    options: ['Size of the atoms or ions', 'Stoichiometry of the salt', 'The materials involved', 'The colour of the solid'],
    answer: [3],
    hints: [r`Slide 17 lists three factors: two about the particles and their ratio, and one about the substance itself.`],
    work: [r`Slide 17: size of atoms/ions, stoichiometry of the salt, materials involved (some do not crystallise at all). Colour is a consequence, not a cause.`],
    explanation: r`Size, stoichiometry and the material decide the structure (e.g. 1 : 1 NaCl vs 1 : 2 CaF₂). **Colour** is not a structural factor.`,
  },

  // ======================= cubic unit cells =======================
  {
    kind: 'short', topic: TOP.cubic, source: 'generated', slides: [5, 14], difficulty: 1,
    stem: r`How many atoms belong to **one** unit cell of each cubic lattice?`,
    blanks: [
      { label: 'Simple cubic', type: 'number', accept: ['1'], tol: { abs: 0 }, wrong: [{ match: '8', msg: 'Each of the 8 corner atoms is shared by 8 cells: 8 × ⅛ = 1.' }] },
      { label: 'Body-centered cubic', type: 'number', accept: ['2'], tol: { abs: 0 }, wrong: [{ match: '9', msg: 'Corners count ⅛ each: 8 × ⅛ + 1 = 2.' }] },
      { label: 'Face-centered cubic', type: 'number', accept: ['4'], tol: { abs: 0 }, wrong: [{ match: '14', msg: 'Face atoms count ½ and corner atoms ⅛: 8 × ⅛ + 6 × ½ = 4.' }, { match: '7', msg: 'You counted each face atom as 1. A face is shared by 2 cells, so each counts ½.' }] },
    ],
    hints: [
      r`Corner atoms are shared by 8 cells, face atoms by 2, a body-centre atom by none.`,
      r`A cube has 8 corners and 6 faces.`,
    ],
    work: [
      r`SC: $8\times\tfrac18 = 1$.`,
      r`BCC: $8\times\tfrac18 + 1 = 2$.`,
      r`FCC: $8\times\tfrac18 + 6\times\tfrac12 = 1 + 3 = 4$.`,
    ],
    explanation: r`**SC 1, BCC 2, FCC 4** atoms per cell, from the sharing rules of slide 14.`,
  },
  {
    kind: 'mcq', topic: TOP.cubic, source: 'generated', slides: [5], difficulty: 2,
    stem: r`In a **body-centered cubic** cell, the atoms touch each other along:`,
    options: ['The body diagonal', 'The cube edge', 'A face diagonal', 'They do not touch'],
    answer: [0],
    hints: [r`Picture the centre atom. Which line connects it to two corner atoms?`],
    work: [
      r`The centre atom touches the 8 corner atoms; the line corner–centre–corner is the body diagonal ($\sqrt3\,a$).`,
      r`So $\sqrt3\,a = 4r$, $a = 4r/\sqrt3$ (s5).`,
    ],
    explanation: r`BCC atoms touch along the **body diagonal**: $\sqrt3\,a = 4r$. Simple cubic atoms touch along the edge ($a = 2r$); FCC atoms along a face diagonal ($\sqrt2\,a = 4r$).`,
  },
  {
    kind: 'numeric', topic: TOP.cubic, source: 'generated', slides: [5], difficulty: 2,
    stem: r`Iron crystallizes in a **body-centered cubic** lattice. The radius of an iron atom is 126 pm. Calculate the edge length of the unit cell in pm.`,
    answer: 291, unit: 'pm', tol: { rel: 0.01 },
    steps: [{ prompt: r`Length of the body diagonal ($= 4r$) in pm`, answer: 504, unit: 'pm', tol: { rel: 0.005 } }],
    hints: [
      r`Which line do the atoms touch along in BCC, and how long is it in terms of $a$?`,
      r`That line passes through two corner atoms and the centre atom: count the radii.`,
    ],
    work: [
      r`BCC: atoms touch along the body diagonal, $\sqrt3\,a = 4r = 4(126) = 504$ pm.`,
      r`$a = 504/\sqrt3 = 504/1.732 = 291$ pm.`,
    ],
    explanation: r`$a = \dfrac{4r}{\sqrt3} = \dfrac{4(126)}{1.732} = $ **291 pm**. Using $a = 2r$ (252 pm) treats it as simple cubic; using $\sqrt2$ (356 pm) treats it as FCC.`,
  },
  {
    kind: 'order', topic: TOP.cubic, source: 'generated', slides: [5], difficulty: 2,
    stem: r`For atoms of the **same radius** $r$, rank the unit-cell edge length $a$ of the three cubic cells.`,
    items: ['Simple cubic', 'Body-centered cubic', 'Face-centered cubic'],
    answer: [0, 1, 2], ends: ['shortest a', 'longest a'],
    hints: [
      r`Write $a$ as a multiple of $r$ for each cell, using the line along which the atoms touch.`,
      r`$\sqrt2 \approx 1.414$, $\sqrt3 \approx 1.732$.`,
    ],
    work: [
      r`SC: $a = 2r$.`,
      r`BCC: $a = 4r/\sqrt3 = 2.31r$.`,
      r`FCC: $a = 4r/\sqrt2 = 2.83r$.`,
      r`So SC < BCC < FCC.`,
    ],
    explanation: r`$2r < 2.31r < 2.83r$: **simple cubic < BCC < FCC**. The FCC cell is the largest because it must hold atoms on every face, yet it packs the atoms most tightly (general knowledge: 74% filled).`,
  },

  // ======================= close packing =======================
  {
    kind: 'mcq', topic: TOP.pack, source: 'generated', slides: [6], difficulty: 1,
    stem: r`In the most efficient 2-D arrangement of identical spheres (one close-packed layer), how many nearest neighbours does each sphere have **within the layer**?`,
    options: ['4', '6', '8', '12'],
    answer: [1],
    hints: [r`Picture coins pushed together on a table as tightly as possible. Count the coins touching one coin.`],
    work: [r`Slide 6: in a close-packed layer each sphere touches **6** others in that layer (a hexagonal pattern).`],
    explanation: r`**6.** Slide 6 calls the layer a "square lattice", but a square layer would give only 4 neighbours; the drawn close-packed layer is hexagonal. 12 is the total in 3-D (6 in the layer + 3 above + 3 below, general knowledge).`,
  },
  {
    kind: 'mcq', topic: TOP.pack, source: 'generated', slides: [7], difficulty: 2,
    stem: r`The third layer of close-packed spheres is placed over the holes of the first layer that the second layer did **not** cover. What stacking results?`,
    options: [
      'ABCABC…, cubic close packing (the same as face-centered cubic)',
      'ABAB…, hexagonal close packing',
      'AAAA…, simple cubic',
      'ABAB…, body-centered cubic',
    ],
    answer: [0],
    hints: [r`If the 3rd layer is not directly above the 1st, when does a layer finally repeat the 1st layer's position?`],
    work: [
      r`Layer 3 sits over holes that pass through both layers, so it is in a new position C.`,
      r`Layer 4 is above layer 1 again: ABCABC… = cubic close packing = FCC (names are general knowledge).`,
    ],
    explanation: r`Slide 7's option 2 (above the holes in the 1st layer) gives **ABCABC… = ccp = FCC**. Option 1 (directly above the 1st-layer spheres) gives ABAB… = hcp. Both fill about 74% of space (general knowledge).`,
  },

  // ======================= counting atoms =======================
  {
    kind: 'mcq', topic: TOP.count, source: 'generated', slides: [14], difficulty: 1,
    stem: r`An atom sitting on an **edge** of a cubic unit cell is shared by how many unit cells, and what fraction counts for one cell?`,
    options: ['4 cells, ¼', '2 cells, ½', '8 cells, ⅛', '1 cell, 1'],
    answer: [0],
    hints: [r`Picture the edge where four cubes meet, like the edge of a table where four tables are pushed together.`],
    work: [r`Slide 14 table: body 1 (1 cell), face ½ (2 cells), **edge ¼ (4 cells)**, corner ⅛ (8 cells).`],
    explanation: r`Four cubes meet at every edge, so an edge atom is **shared by 4 cells and counts ¼**.`,
  },
  {
    kind: 'short', topic: TOP.count, source: 'generated', slides: [13, 15], difficulty: 2,
    stem: r`NaCl: Cl⁻ ions sit at the 8 corners and 6 face centres; Na⁺ ions sit at the 12 edge centres and the body centre. Fill in the count per unit cell.`,
    blanks: [
      { label: 'Cl⁻ from corners', type: 'number', accept: ['1'], tol: { abs: 0 } },
      { label: 'Cl⁻ from faces', type: 'number', accept: ['3'], tol: { abs: 0 } },
      { label: 'Na⁺ from edges', type: 'number', accept: ['3'], tol: { abs: 0 }, wrong: [{ match: '6', msg: 'An edge is shared by 4 cells, so each edge ion counts ¼, not ½.' }] },
      { label: 'Na⁺ from the body centre', type: 'number', accept: ['1'], tol: { abs: 0 } },
      { label: 'Formula units of NaCl per cell', type: 'number', accept: ['4'], tol: { abs: 0 }, wrong: [{ match: '6', msg: 'Slide 13 says "6 of each", but the count per cell is 4 (slide 15). 6 is the number of neighbours around each ion.' }, { match: '8', msg: '8 is the total number of ions (4 Na⁺ + 4 Cl⁻). One formula unit = one Na⁺ + one Cl⁻.' }] },
    ],
    hints: [
      r`Multiply the number of ions at each kind of site by its share: corner ⅛, edge ¼, face ½, body 1.`,
      r`A formula unit of NaCl is one Na⁺ plus one Cl⁻.`,
    ],
    work: [
      r`Cl⁻: corners $8\times\tfrac18 = 1$; faces $6\times\tfrac12 = 3$; total 4.`,
      r`Na⁺: edges $12\times\tfrac14 = 3$; body 1; total 4.`,
      r`4 Na⁺ + 4 Cl⁻ = **4 NaCl formula units** per cell (1 : 1).`,
    ],
    explanation: r`This is the slide 15 table: **Cl⁻ 1 + 3 = 4, Na⁺ 3 + 1 = 4**, so 4 NaCl per cell. Slide 13's "6 of each" is a slip; each ion has 6 nearest neighbours (general knowledge).`,
  },
  {
    kind: 'mcq', topic: TOP.count, source: 'generated', slides: [14], difficulty: 2,
    stem: r`A cubic unit cell has atom **A** at every corner and atom **B** at the centre of every face. What is the empirical formula?`,
    options: ['AB₃', 'AB', 'A₈B₆', 'A₄B₃', 'AB₂'],
    answer: [0],
    hints: [r`Count each kind of atom per cell with the sharing fractions, then reduce to the smallest whole-number ratio.`],
    work: [
      r`A: $8\times\tfrac18 = 1$.`,
      r`B: $6\times\tfrac12 = 3$.`,
      r`Ratio A : B = 1 : 3 → **AB₃**.`,
    ],
    explanation: r`A = 1, B = 3 per cell → **AB₃**. A₈B₆ counts every visible atom as whole, ignoring that each is shared with neighbouring cells.`,
  },
  {
    kind: 'mcq', topic: TOP.count, source: 'generated', slides: [14], difficulty: 3,
    stem: r`A cubic unit cell has **M** at the 8 corners and at the body centre, and **X** at the 12 edge centres. What is the empirical formula?`,
    options: ['MX₃', 'MX₂', 'M₂X₃', 'MX₆', 'M₉X₁₂'],
    answer: [2],
    hints: [
      r`Corner ⅛, edge ¼, body 1. Add up M from two kinds of site.`,
      r`Reduce the M : X ratio to whole numbers.`,
    ],
    work: [
      r`M: $8\times\tfrac18 + 1 = 2$.`,
      r`X: $12\times\tfrac14 = 3$.`,
      r`M : X = 2 : 3 → **M₂X₃**.`,
    ],
    explanation: r`M $= 8\times\tfrac18 + 1 = 2$ and X $= 12\times\tfrac14 = 3$ per cell, so the formula is **M₂X₃**. MX₃ forgets the body-centre M; M₉X₁₂ counts every visible atom as whole.`,
  },
  {
    kind: 'numeric', topic: TOP.ionic, source: 'generated', slides: [12, 16], difficulty: 2,
    stem: r`A fluorite-type (CaF₂) unit cell contains 4 Ca²⁺ ions. How many F⁻ ions must it contain for the cell to be electrically neutral?`,
    answer: 8, tol: { abs: 0 },
    hints: [r`Total positive charge must equal total negative charge. What is the total charge of 4 Ca²⁺?`],
    work: [
      r`Positive charge: $4\times(+2) = +8$.`,
      r`Each F⁻ is −1, so 8 F⁻ are needed: Ca : F = 4 : 8 = 1 : 2 ✓ (slide 16).`,
    ],
    explanation: r`$4(+2) + n(-1) = 0$ ⇒ $n = $ **8**. This matches the slide 16 count of 4 : 8 for CaF₂.`,
  },

  // ======================= ionic lattices =======================
  {
    kind: 'mcq', topic: TOP.ionic, source: 'generated', slides: [11, 13], difficulty: 2,
    stem: r`Which description of the rock-salt (NaCl) structure matches slides 11 and 13?`,
    options: [
      'A face-centered cubic lattice of Cl⁻ ions, with the smaller Na⁺ ions in all the octahedral holes',
      'A simple cubic lattice of Na⁺ with Cl⁻ at the body centre',
      'A body-centered cubic lattice of Na atoms',
      'A face-centered cubic lattice of Na⁺ with Cl⁻ in half the tetrahedral holes',
    ],
    answer: [0],
    hints: [r`Which ion is larger and forms the framework? Where do the smaller ions go?`],
    work: [r`Slide 11: FCC lattice of Cl⁻ (the larger ion), Na⁺ in all the octahedral holes (edge centres + body centre).`],
    explanation: r`**FCC Cl⁻ with Na⁺ in all octahedral holes.** The simple-cubic-with-body-centre option is the CsCl pattern; the tetrahedral-holes option is zinc blende (ZnS) (general knowledge).`,
  },
  {
    kind: 'mcq', topic: TOP.ionic, source: 'generated', slides: [10], difficulty: 1,
    stem: r`Why do ionic solids arrange cations next to anions (lattices of alternating charges)?`,
    options: [
      'To maximise electrostatic attractions and minimise repulsions',
      'To maximise repulsions between like charges',
      'Because ions share electrons in covalent bonds',
      'Because cations and anions have the same size',
    ],
    answer: [0],
    hints: [r`Opposite charges attract and like charges repel. What arrangement makes the energy lowest?`],
    work: [r`Slide 10: cations next to anions **maximises attraction and minimises repulsion**.`],
    explanation: r`Alternating charges put every ion next to oppositely charged neighbours (maximum attraction) and keep like charges apart (minimum repulsion), which gives the lowest energy.`,
  },
  {
    kind: 'mcq', topic: TOP.ionic, source: 'generated', slides: [12, 16], difficulty: 3,
    stem: r`CsCl has Cs⁺ at the 8 corners and Cl⁻ at the body centre. Is CsCl a **body-centered cubic** lattice?`,
    options: [
      'No: the centre particle differs from the corner particles, so it is two interpenetrating simple cubic lattices',
      'Yes: any cell with a particle in the centre is BCC',
      'No: it is face-centered cubic',
      'Yes: it has 2 Cs⁺ per cell, like a BCC metal',
    ],
    answer: [0],
    hints: [r`In a true BCC lattice the centre point is identical to the corner points. Is that true here?`],
    work: [
      r`Counting: Cs⁺ $8\times\tfrac18 = 1$, Cl⁻ 1 → 1 : 1.`,
      r`The centre ion (Cl⁻) is different from the corner ions (Cs⁺), so the centre is not an equivalent lattice point. CsCl is simple cubic Cs⁺ + simple cubic Cl⁻ (general knowledge).`,
    ],
    explanation: r`**No.** It looks body-centred, but a BCC lattice needs identical particles at the corners and the centre. CsCl is two interpenetrating simple cubic lattices, with 1 Cs⁺ and 1 Cl⁻ per cell (general knowledge beyond the slides).`,
  },

  // ======================= X-ray / Bragg =======================
  {
    kind: 'short', topic: TOP.bragg, source: 'generated', slides: [23], difficulty: 2,
    stem: r`**Slide 23 example.** The diffraction pattern of copper metal was measured with X-rays of wavelength 1.315 Å. The first-order ($n = 1$) Bragg peak was found at $\theta = 50.5°$. Calculate the spacing between the diffracting planes in Å.`,
    blanks: [
      { label: 'd', type: 'number', accept: ['0.852'], tol: { rel: 0.01 }, unit: 'Å',
        wrong: [
          { match: '2.83', msg: 'That is the value printed on slide 23, from a calculator in RADIANS mode (sin 50.5 rad = 0.232). Switch to degrees: sin 50.5° = 0.772.' },
          { match: '1.70', msg: 'You forgot the 2 in 2d sin θ: d = nλ / (2 sin θ).' },
          { match: '1.704', msg: 'You forgot the 2 in 2d sin θ: d = nλ / (2 sin θ).' },
        ] },
    ],
    hints: [
      r`Rearrange $n\lambda = 2d\sin\theta$ for $d$.`,
      r`Check your calculator is in degree mode before taking $\sin 50.5$.`,
    ],
    work: [
      r`$d = \dfrac{n\lambda}{2\sin\theta}$.`,
      r`$\sin 50.5° = 0.7716$ (degrees!).`,
      r`$d = \dfrac{1(1.315)}{2(0.7716)} = 0.852$ Å.`,
    ],
    explanation: r`$d = 1.315/(2\sin50.5°) = $ **0.852 Å**. The slide prints 2.83 Å, which is what you get with the calculator in radians. Set it to DEG in the exam.`,
  },
  {
    kind: 'numeric', topic: TOP.bragg, source: 'generated', slides: [22], difficulty: 2,
    stem: r`A first-order ($n = 1$) reflection from planes 2.01 Å apart is observed at $\theta = 22.5°$. What is the wavelength of the X-rays in Å?`,
    answer: 1.538, unit: 'Å', tol: { rel: 0.01 },
    hints: [r`Solve $n\lambda = 2d\sin\theta$ for $\lambda$; with $n = 1$ it is just the right-hand side.`],
    work: [
      r`$\lambda = \dfrac{2d\sin\theta}{n} = 2(2.01)\sin22.5°$.`,
      r`$= 4.02 \times 0.3827 = 1.538$ Å.`,
    ],
    explanation: r`$\lambda = 2(2.01)(0.3827) = $ **1.54 Å**, the common Cu Kα wavelength (general knowledge: 154 pm, the same value as slide 28).`,
  },
  {
    kind: 'numeric', topic: TOP.bragg, source: 'generated', slides: [22], difficulty: 3,
    stem: r`X-rays with $\lambda = 154$ pm are reflected by planes with $d = 282$ pm. At what angle $\theta$ (in degrees) does the **second-order** ($n = 2$) reflection appear?`,
    answer: 33.1, unit: '°', tol: { abs: 0.3 },
    steps: [{ prompt: r`$\sin\theta$`, answer: 0.5461, tol: { abs: 0.003 } }],
    hints: [
      r`Rearrange the Bragg equation for $\sin\theta$, then take the inverse sine.`,
      r`Second order means $n = 2$: the extra path is two whole wavelengths.`,
    ],
    work: [
      r`$\sin\theta = \dfrac{n\lambda}{2d} = \dfrac{2(154)}{2(282)} = 0.5461$.`,
      r`$\theta = \sin^{-1}(0.5461) = 33.1°$.`,
    ],
    explanation: r`$\sin\theta = 2(154)/(2\times282) = 0.546$ ⇒ $\theta = $ **33.1°**. The first-order peak from the same planes is at $\sin^{-1}(0.273) = 15.8°$: higher orders appear at larger angles.`,
  },
  {
    kind: 'mcq', topic: TOP.bragg, source: 'generated', slides: [19, 21, 22], difficulty: 2,
    stem: r`In $n\lambda = 2d\sin\theta$, which statement is correct?`,
    options: [
      r`$d$ is the spacing between planes of atoms; a bright spot appears only when the extra path $2d\sin\theta$ is a whole number of wavelengths`,
      r`$d$ is the diameter of one atom`,
      r`$\theta$ is the total angle through which the beam is bent`,
      r`$n$ is the number of atoms in the unit cell`,
    ],
    answer: [0],
    hints: [r`Recall what each symbol means on slide 22, and when re-emitted waves reinforce (s19).`],
    work: [
      r`$d$ = interplane spacing; $\theta$ = angle between the beam and the planes; $n$ = order (1, 2, …).`,
      r`Waves from successive planes are in phase when the path difference $2d\sin\theta = n\lambda$.`,
    ],
    explanation: r`$d$ is the **interplanar spacing**, $n$ the **order** and $\theta$ the angle to the planes (the beam is deflected by $2\theta$ in total, general knowledge). Spots appear only for in-phase emission, when $2d\sin\theta = n\lambda$.`,
  },

  // ======================= radius & density =======================
  {
    kind: 'numeric', topic: TOP.geom, source: 'generated', slides: [24, 25], difficulty: 2,
    stem: r`**Slide 24.** Copper crystallizes with a face-centered cubic lattice with a unit-cell length of 3.62 Å. What is the radius of a copper atom in **pm**?`,
    answer: 128, unit: 'pm', tol: { rel: 0.01 },
    steps: [
      { prompt: r`Face diagonal ($\sqrt2\,a$) in Å`, answer: 5.12, unit: 'Å', tol: { rel: 0.005 } },
      { prompt: r`Radius in Å`, answer: 1.28, unit: 'Å', tol: { rel: 0.01 } },
    ],
    hints: [
      r`"Basically a geometry problem": use Pythagoras on one face of the cube.`,
      r`The face diagonal runs corner atom – face atom – corner atom. How many radii is that?`,
      r`1 Å = 100 pm.`,
    ],
    work: [
      r`Pythagoras: $a^2 + a^2 = c^2$ ⇒ $c = \sqrt2\,a = 1.414(3.62) = 5.12$ Å.`,
      r`$c = 4r$ ⇒ $r = 5.12/4 = 1.28$ Å.`,
      r`$1.28\ \text{\AA} \times 100\ \text{pm/\AA} = 128$ pm.`,
    ],
    explanation: r`Face diagonal $= \sqrt2(3.62) = 5.12$ Å $= 4r$ ⇒ $r = 1.28$ Å = **128 pm** (slide 25).`,
  },
  {
    kind: 'numeric', topic: TOP.geom, source: 'generated', slides: [24, 25], difficulty: 3,
    stem: r`Copper is FCC with $a = 3.62$ Å. Calculate the density of copper in g/cm³. ($M_{Cu} = 63.55$ g/mol, $N_A = 6.022\times10^{23}$ mol⁻¹)`,
    answer: 8.90, unit: 'g/cm³', tol: { rel: 0.02 },
    steps: [
      { prompt: r`Atoms per FCC cell`, answer: 4, tol: { abs: 0 } },
      { prompt: r`Cell volume $a^3$ in cm³`, answer: 4.744e-23, unit: 'cm³', tol: { rel: 0.02 } },
    ],
    hints: [
      r`Density = mass of the atoms in one cell ÷ volume of one cell.`,
      r`1 Å = $10^{-8}$ cm. Convert before cubing.`,
    ],
    work: [
      r`FCC: $Z = 4$. Mass of one cell $= \dfrac{4(63.55)}{6.022\times10^{23}} = 4.221\times10^{-22}$ g.`,
      r`$a = 3.62\times10^{-8}$ cm ⇒ $a^3 = 4.744\times10^{-23}$ cm³.`,
      r`$\rho = 4.221\times10^{-22} / 4.744\times10^{-23} = 8.90$ g/cm³.`,
    ],
    explanation: r`$\rho = \dfrac{ZM}{N_A a^3} = \dfrac{4(63.55)}{(6.022\times10^{23})(3.62\times10^{-8})^3} = $ **8.90 g/cm³** (handbook 8.96). The density formula is general knowledge, not on the slides.`,
  },
  {
    kind: 'numeric', topic: TOP.geom, source: 'generated', slides: [5, 14], difficulty: 3,
    stem: r`Aluminium has a cubic unit cell with $a = 404.9$ pm and a density of 2.70 g/cm³ ($M = 26.98$ g/mol). How many atoms are in one unit cell? (Then decide: SC, BCC or FCC?)`,
    answer: 4, tol: { abs: 0.15 },
    steps: [{ prompt: r`Cell volume in cm³`, answer: 6.638e-23, unit: 'cm³', tol: { rel: 0.02 } }],
    hints: [
      r`Rearrange $\rho = \dfrac{Z M}{N_A a^3}$ for $Z$.`,
      r`$a$ in cm: 1 pm = $10^{-10}$ cm.`,
    ],
    work: [
      r`$a = 4.049\times10^{-8}$ cm ⇒ $a^3 = 6.638\times10^{-23}$ cm³.`,
      r`$Z = \dfrac{\rho N_A a^3}{M} = \dfrac{2.70(6.022\times10^{23})(6.638\times10^{-23})}{26.98} = 4.00$.`,
      r`4 atoms per cell → **FCC**.`,
    ],
    explanation: r`$Z = \rho N_A a^3 / M = $ **4**, so aluminium is face-centered cubic (SC would give 1, BCC 2).`,
  },

  // ======================= crystal types =======================
  {
    kind: 'short', topic: TOP.xtal, source: 'generated', slides: [27, 31, 32, 33], difficulty: 2,
    stem: r`Name the type of crystalline solid (ionic, covalent, metallic or molecular) for each.`,
    blanks: [
      { label: 'SiO₂ (quartz)', type: 'text', accept: ['covalent', 'covalent network', 'network', 'network solid', 'covalent crystal'], wrong: [{ match: 'molecular', msg: 'SiO₂ is not like CO₂: Si and O alternate in an endless covalent network (slide 32).' }] },
      { label: 'NaNO₃', type: 'text', accept: ['ionic', 'ionic crystal', 'ionic solid'] },
      { label: 'Fe', type: 'text', accept: ['metallic', 'metal', 'metallic crystal'] },
      { label: 'Solid I₂', type: 'text', accept: ['molecular', 'molecular crystal', 'molecular solid'], wrong: [{ match: 'covalent', msg: 'The I–I bond is covalent, but the crystal is built from separate I₂ molecules held by London forces.' }] },
    ],
    hints: [
      r`Ask what particle sits on each lattice site: ions, atoms joined in a network, metal cations, or whole molecules.`,
      r`Slide 32 lists the covalent network examples; slide 27 the ionic ones.`,
    ],
    work: [
      r`SiO₂: alternating Si and O atoms bonded in all directions → **covalent network** (s32).`,
      r`NaNO₃: Na⁺ and NO₃⁻ ions → **ionic** (s27).`,
      r`Fe: cations in a sea of electrons → **metallic**.`,
      r`I₂: discrete molecules held by London forces → **molecular** (general knowledge example).`,
    ],
    explanation: r`**SiO₂ covalent, NaNO₃ ionic, Fe metallic, I₂ molecular.** Bonds *inside* a molecule do not make a solid "covalent"; it is covalent only when the covalent bonds run through the whole crystal.`,
  },
  {
    kind: 'mcq', topic: TOP.xtal, source: 'generated', slides: [27], difficulty: 1,
    stem: r`Solid NaCl does **not** conduct electricity, but molten NaCl does. Why?`,
    options: [
      'In the solid the ions are locked in the lattice; when molten they are free to move and carry charge',
      'Solid NaCl has no ions; ions form only on melting',
      'Molten NaCl contains free electrons like a metal',
      'Heating breaks covalent bonds in NaCl',
    ],
    answer: [0],
    hints: [r`Conduction needs mobile charged particles. What are the charged particles in NaCl, and can they move in the solid?`],
    work: [
      r`NaCl is made of Na⁺ and Cl⁻ ions held at fixed lattice sites (s27).`,
      r`Melting frees the ions to move, so the liquid conducts.`,
    ],
    explanation: r`The ions exist in both states, but they can **move** only in the melt (or in solution). That is the ionic-solid signature: non-conducting solid, conducting when molten.`,
  },
  {
    kind: 'mcq', topic: TOP.xtal, source: 'generated', slides: [34], difficulty: 2,
    stem: r`According to slide 34, metals have a characteristic **luster** because:`,
    options: [
      'Loosely held electrons vibrate easily when light hits them and re-emit light of essentially the same frequency and intensity',
      'Metal cations absorb all visible light',
      'Metals are covalent networks that reflect light',
      'Metal surfaces are always perfectly smooth',
    ],
    answer: [0],
    hints: [r`Think about the "cloud" of valence electrons in a metal and what light does to it.`],
    work: [r`Slide 34: light makes the loosely held electrons vibrate; they re-emit light with essentially the same frequency and intensity → shiny.`],
    explanation: r`The mobile electrons that make metals conduct also give the luster: they **vibrate and re-emit** the incoming light almost unchanged.`,
  },
  {
    kind: 'order', topic: TOP.xtal, source: 'generated', slides: [27, 31, 36], difficulty: 2,
    stem: r`Rank the expected melting points (general trend by type of solid).`,
    items: ['Ice (molecular, H-bonded)', 'Solid methane, CH₄ (molecular, London only)', 'NaCl (ionic)', 'Diamond (covalent network)'],
    answer: [1, 0, 2, 3], ends: ['lowest m.p.', 'highest m.p.'],
    hints: [
      r`Molecular solids are held by weak IMFs; which IMF does each molecular solid have?`,
      r`Covalent networks have to break covalent bonds to melt (slide 31: "very high melting points").`,
    ],
    work: [
      r`CH₄: London forces only → lowest (about −182 °C, general knowledge).`,
      r`Ice: hydrogen bonds → 0 °C.`,
      r`NaCl: strong ion–ion attraction, high m.p. (801 °C, general knowledge).`,
      r`Diamond: covalent bonds in all directions, very high m.p. (> 3500 °C).`,
    ],
    explanation: r`**CH₄ < ice < NaCl < diamond.** The forces that must be overcome grow from London → H-bonds → ionic → covalent network. (The numerical melting points are general knowledge.)`,
  },
  {
    kind: 'open', topic: TOP.xtal, source: 'generated', slides: [27, 31, 33, 34, 35], difficulty: 2,
    stem: r`You are given three unlabelled white or grey solids: one ionic, one covalent network and one metallic. Describe **two simple tests** that would identify each, and explain each result in terms of the particles and forces in the solid.`,
    answer: r`**Test 1: electrical conductivity of the solid.** Only the metallic solid conducts, because its valence electrons form a mobile cloud through the solid (s33–s34).
**Test 2: melt or dissolve the remaining two and test conductivity again** (or strike them). The ionic solid conducts when molten or dissolved, because its ions are then free to move (s27); it is also brittle and shatters when struck. The covalent network solid stays non-conducting, is very hard and has a very high melting point, because melting means breaking covalent bonds that run in all directions (s31).
(Malleability and luster also flag the metal.)`,
    rubric: [
      'Uses conductivity of the solid: only the metal conducts (mobile electrons)',
      'Ionic solid conducts only when molten or dissolved (ions become mobile)',
      'Covalent network: non-conductor, very hard, very high m.p. (covalent bonds in all directions)',
      'Mentions at least one mechanical clue (metal malleable; ionic brittle; network very hard)',
    ],
    hints: [
      r`Which of the three conducts as a solid? Why?`,
      r`What changes for an ionic solid when it melts or dissolves?`,
    ],
    work: [
      r`Conducts as a solid → metallic (electron cloud).`,
      r`Of the other two: conducts when molten/dissolved → ionic (ions freed).`,
      r`Never conducts, extremely hard, very high m.p. → covalent network.`,
    ],
    explanation: r`Conductivity in two states separates all three: solid-state conduction (metal), conduction only when molten/dissolved (ionic), no conduction at all plus extreme hardness (covalent network).`,
  },

  // ======================= vapor pressure & boiling point =======================
  {
    kind: 'order', topic: TOP.bp, source: 'generated', slides: [39], difficulty: 2,
    stem: r`Rank the boiling points of the Group VIA hydrides (slide 39).`,
    items: ['H₂O', 'H₂S', 'H₂Se', 'H₂Te'],
    answer: [1, 2, 3, 0], ends: ['lowest b.p.', 'highest b.p.'],
    hints: [
      r`Normally b.p. rises with molar mass (London forces grow). Which molecule breaks that rule, and why?`,
    ],
    work: [
      r`H₂S ≈ −60 °C < H₂Se ≈ −41 °C < H₂Te ≈ −2 °C: rising molar mass, stronger London forces.`,
      r`H₂O = 100 °C: far above the trend because of hydrogen bonding.`,
    ],
    explanation: r`**H₂S < H₂Se < H₂Te < H₂O.** Without H-bonding, extrapolating the trend would put water near −80 °C (the dashed "H₂O?" on slide 39). The order matches the slide graph; the °C values are approximate literature values (general knowledge).`,
  },
  {
    kind: 'order', topic: TOP.bp, source: 'generated', slides: [39], difficulty: 2,
    stem: r`Rank the boiling points of the period-2 hydrides on slide 39.`,
    items: ['CH₄', 'NH₃', 'H₂O', 'HF'],
    answer: [0, 1, 3, 2], ends: ['lowest b.p.', 'highest b.p.'],
    hints: [
      r`Which of these can form hydrogen bonds at all?`,
      r`Among the H-bonders, the slide graph puts water at the top. Where do HF and NH₃ sit?`,
    ],
    work: [
      r`CH₄ ≈ −160 °C: no H-bonding, London only.`,
      r`NH₃ ≈ −33 °C < HF ≈ +20 °C < H₂O = 100 °C (the order is the one on the slide graph; values are approximate literature values).`,
    ],
    explanation: r`**CH₄ < NH₃ < HF < H₂O.** NH₃, HF and H₂O all H-bond; water is highest because each molecule makes about twice as many H-bonds (general knowledge).`,
  },
  {
    kind: 'mcq', topic: TOP.bp, source: 'generated', slides: [39], difficulty: 1,
    stem: r`Why are the boiling points of HF, H₂O and NH₃ much higher than expected from their molar masses?`,
    options: ['Hydrogen bonding between their molecules', 'They are ionic compounds', 'They have the largest London forces in their groups', 'They are covalent network solids'],
    answer: [0],
    hints: [r`What do F, O and N have in common when bonded to H?`],
    work: [r`H bonded to the small, very electronegative F, O or N gives strong hydrogen bonds between molecules (slide 39), which must be broken to boil.`],
    explanation: r`**Hydrogen bonding.** These molecules are the lightest in their groups, so London forces predict the lowest b.p.; the extra H-bond attraction lifts them far above the trend.`,
  },
  {
    kind: 'mcq', topic: TOP.bp, source: 'generated', slides: [38], difficulty: 1,
    stem: r`The **normal** boiling point of a liquid is the temperature at which:`,
    options: [
      'Its vapor pressure equals 1 atm (760 torr)',
      'Its vapor pressure equals the external pressure, whatever that is',
      'It starts to evaporate',
      'Its vapor pressure is zero',
    ],
    answer: [0],
    hints: [r`Slide 38 gives two definitions: "boiling point" and "normal boiling point". What does "normal" add?`],
    work: [
      r`Boiling point: vapor pressure = external pressure.`,
      r`Normal boiling point: the special case where the external pressure is **1 atm**.`,
    ],
    explanation: r`The option without a fixed pressure is the general boiling point; "normal" fixes the pressure at 1 atm. Evaporation happens at any temperature.`,
  },
  {
    kind: 'mcq', topic: TOP.bp, source: 'generated', slides: [37], difficulty: 1,
    stem: r`Do solids have a vapor pressure?`,
    options: [
      'Yes: some surface particles have enough KE to escape, and at equilibrium the vapor exerts the solid’s vapor pressure',
      'No: only liquids evaporate',
      'Only above their melting point',
      'Only if they are ionic',
    ],
    answer: [0],
    hints: [r`Particles in a solid have a spread of kinetic energies too. What can the most energetic surface particles do?`],
    work: [r`Slide 37: some particles escape into the vapor, vapor particles hitting the surface are captured; at equilibrium the vapor pressure of the solid is reached.`],
    explanation: r`**Yes.** For example ice at −10 °C has a vapor pressure of 2.15 torr (slide 48), and the smell of solid naphthalene comes from its vapor.`,
  },
  {
    kind: 'short', topic: TOP.bp, source: 'generated', slides: [48, 53], difficulty: 2,
    stem: r`From the water phase diagram (slides 48/53): at what temperature does water boil when the external pressure is **330 torr**?`,
    blanks: [{ label: 'b.p.', type: 'number', accept: ['78'], tol: { abs: 1.5 }, unit: '°C', wrong: [{ match: '100', msg: '100 °C is the normal b.p., at 760 torr. Lower external pressure → lower b.p.' }] }],
    hints: [
      r`Boiling happens where the vapor pressure of the liquid (curve BD) equals the external pressure.`,
      r`Follow the dashed 330 torr line until it meets BD, then read down.`,
    ],
    work: [r`The 330 torr line meets the liquid–vapor curve BD at **78 °C** (dashed line on the slide).`],
    explanation: r`**78 °C.** Lower external pressure means the vapor pressure needed is lower, so the liquid boils at a lower temperature (why food cooks slowly at altitude).`,
  },

  // ======================= heating / cooling =======================
  {
    kind: 'mcq', topic: TOP.heat, source: 'generated', slides: [41], difficulty: 1,
    stem: r`On a heating curve (heat added at a constant rate), what is happening along a **horizontal** segment?`,
    options: [
      'A phase change: the heat breaks intermolecular attractions, so the temperature stays constant',
      'One phase is being heated and its temperature rises',
      'No heat is being absorbed',
      'The substance is supercooling',
    ],
    answer: [0],
    hints: [r`If heat goes in but the temperature does not rise, where is the energy going?`],
    work: [
      r`Horizontal lines = phase changes at the melting point and boiling point (s41).`,
      r`Diagonal lines = heating of the solid, liquid or gas.`,
    ],
    explanation: r`**Phase change.** The heat goes into overcoming IMFs rather than raising kinetic energy, so T stays constant until the change is complete.`,
  },
  {
    kind: 'mcq', topic: TOP.heat, source: 'generated', slides: [42], difficulty: 2,
    stem: r`On a cooling curve, the temperature of a liquid briefly **dips below its freezing point** before rising back to it as crystals form. This is called:`,
    options: ['Supercooling', 'Superheating', 'Sublimation', 'The triple point'],
    answer: [0],
    hints: [r`Slide 42 names this dip on the cooling curve; slide 41 names the opposite overshoot on the heating curve.`],
    work: [r`Slide 42: supercooling = the T of the liquid dips below its freezing point. Superheating (s41) is the overshoot above the b.p. when heating.`],
    explanation: r`**Supercooling.** The liquid needs a nucleus for crystals to start; once freezing begins the released heat brings T back up to the freezing point.`,
  },
  {
    kind: 'order', topic: TOP.heat, source: 'generated', slides: [44], difficulty: 2,
    stem: r`For water, rank the molar enthalpies of the phase changes.`,
    items: [r`ΔH_fus`, r`ΔH_vap`, r`ΔH_sub`],
    answer: [0, 1, 2], ends: ['smallest', 'largest'],
    hints: [
      r`Which change separates molecules completely, and which only loosens them?`,
      r`Sublimation = melting + vaporising in one step (Hess's law).`,
    ],
    work: [
      r`Melting only lets molecules slide past each other: ΔH_fus ≈ 6.01 kJ/mol.`,
      r`Vaporising separates them completely: ΔH_vap ≈ 40.7 kJ/mol (general knowledge).`,
      r`ΔH_sub = ΔH_fus + ΔH_vap ≈ 46.7 kJ/mol, the largest.`,
    ],
    explanation: r`**ΔH_fus < ΔH_vap < ΔH_sub.** This is why the boiling plateau of a heating curve is much longer than the melting plateau. All three increase with stronger IMFs (s44). (ΔH_sub = ΔH_fus + ΔH_vap is general knowledge.)`,
  },
  {
    kind: 'numeric', topic: TOP.heat, source: 'generated', slides: [44], difficulty: 2,
    stem: r`How much heat (kJ) is needed to vaporise **36.04 g** of water at 100 °C? ($\Delta H_{vap} = 40.7$ kJ/mol, $M = 18.02$ g/mol)`,
    answer: 81.4, unit: 'kJ', tol: { rel: 0.01 },
    steps: [{ prompt: 'Moles of water', answer: 2.0, unit: 'mol', tol: { rel: 0.005 } }],
    hints: [
      r`At 100 °C the water is on the boiling plateau: T does not change. Which formula fits a plateau?`,
      r`ΔH is per mole, so convert grams to moles first.`,
    ],
    work: [
      r`$n = 36.04/18.02 = 2.000$ mol.`,
      r`$q = n\Delta H_{vap} = 2.000 \times 40.7 = 81.4$ kJ.`,
    ],
    explanation: r`$q = n\Delta H_{vap} = (2.000)(40.7) = $ **81.4 kJ**. No $mc\Delta T$ term: the temperature stays at 100 °C. (ΔH_vap of water is general knowledge.)`,
  },
  {
    kind: 'numeric', topic: TOP.heat, source: 'generated', slides: [41, 44], difficulty: 3,
    stem: r`How much heat (in J) converts **18.02 g of ice at 0 °C** to liquid water at **25.0 °C**? ($\Delta H_{fus} = 6.010$ kJ/mol, $c_{water} = 4.184$ J/g·K)`,
    answer: 7895, unit: 'J', tol: { rel: 0.01 },
    steps: [
      { prompt: 'Heat to melt the ice', answer: 6010, unit: 'J', tol: { rel: 0.005 } },
      { prompt: 'Heat to warm the water 0 → 25 °C', answer: 1885, unit: 'J', tol: { rel: 0.01 } },
    ],
    hints: [
      r`The ice is already at 0 °C, so there is no ice-warming step. Which two segments remain?`,
      r`Use $q = n\Delta H$ for the plateau and $q = mc\Delta T$ for the sloped part; ΔH must be in J.`,
    ],
    work: [
      r`Melt: $n = 18.02/18.02 = 1.000$ mol; $q_1 = 1.000 \times 6010 = 6010$ J.`,
      r`Warm: $q_2 = (18.02)(4.184)(25.0) = 1885$ J.`,
      r`Total $= 6010 + 1885 = 7895$ J ≈ 7.90 kJ.`,
    ],
    explanation: r`$q = 6010 + 1885 = $ **7895 J**. Melting takes over three times as much heat as warming the water by 25 °C.`,
  },

  // ======================= Le Chatelier =======================
  {
    kind: 'mcq', topic: TOP.lech, source: 'generated', slides: [45, 46], difficulty: 1,
    stem: r`For the equilibrium liquid + heat ⇌ vapor in a closed container, the temperature is **raised**. What happens?`,
    options: [
      'The equilibrium shifts right: more vapor forms at the expense of liquid',
      'The equilibrium shifts left: vapor condenses',
      'Nothing changes; equilibrium is fixed',
      'All the vapor turns to solid',
    ],
    answer: [0],
    hints: [r`Treat heat as a reactant. If you add a reactant, which way does the system shift to use it up?`],
    work: [
      r`Le Chatelier (s45): the system counteracts the disturbance.`,
      r`Adding heat → the system uses it up by the endothermic forward reaction → **shift right**, more vapor (s46).`,
    ],
    explanation: r`**Shift right.** Raising T increases the amount of vapor and decreases the amount of liquid, so the vapor pressure rises.`,
  },
  {
    kind: 'mcq', topic: TOP.lech, source: 'generated', slides: [45, 46], difficulty: 2,
    stem: r`A sealed flask contains liquid water in equilibrium with its vapor. The flask is **cooled**. Which statement is correct once equilibrium is re-established?`,
    options: [
      'Some vapor has condensed and the vapor pressure is lower',
      'More water has evaporated and the vapor pressure is higher',
      'The vapor pressure is unchanged because the liquid is still present',
      'The water must have frozen completely',
    ],
    answer: [0],
    hints: [r`Removing heat is like removing a reactant from liquid + heat ⇌ vapor. Which way does it shift?`],
    work: [
      r`Cooling removes heat; the system replaces it by running the exothermic reverse step (condensation).`,
      r`Less vapor → lower vapor pressure at the new, lower temperature.`,
    ],
    explanation: r`The equilibrium **shifts left**: vapor condenses and the equilibrium vapor pressure falls. It does not stop; it settles at a new position.`,
  },
  {
    kind: 'mcq', topic: TOP.lech, source: 'generated', slides: [48], difficulty: 2,
    stem: r`At constant temperature, increasing the pressure on most substances favours which phase, and why (slide 48)?`,
    options: [
      'The solid, because it is the most compact (densest) phase',
      'The gas, because it has the highest energy',
      'The liquid, always',
      'Pressure never affects the phase',
    ],
    answer: [0],
    hints: [r`Le Chatelier: if you squeeze the system, which side does it shift to in order to relieve the squeeze?`],
    work: [
      r`Slide 48: as P increases (T constant), the solid is most likely, because it is more compact.`,
      r`Raising P favours the phase with the smaller volume (general Le Chatelier argument). Water is the exception: ice is less dense than liquid.`,
    ],
    explanation: r`**The solid**, the most compact phase. Water is the famous exception, which is why its melting line leans left (slide 49) and pressure can melt ice.`,
  },

  // ======================= phase diagrams =======================
  {
    kind: 'mcq', topic: TOP.phase, source: 'generated', slides: [47], difficulty: 1,
    stem: r`The **triple point** on a phase diagram is the temperature and pressure at which:`,
    options: [
      'Solid, liquid and gas are all in equilibrium',
      'A gas can no longer be condensed to a liquid',
      'The liquid boils at 1 atm',
      'The solid melts at 1 atm',
    ],
    answer: [0],
    hints: [r`"Triple" refers to the number of phases. Where on the diagram do all the boundary lines meet?`],
    work: [r`Slide 47: triple point = T and P at which s, l and g are all at equilibrium. "Can no longer be condensed" describes the critical point.`],
    explanation: r`**All three phases at equilibrium** (water: 0.01 °C, 4.58 torr). The critical point is where the liquid–gas line ends; the normal b.p. and m.p. are on the 1 atm line.`,
  },
  {
    kind: 'short', topic: TOP.phase, source: 'generated', slides: [48, 49], difficulty: 1,
    stem: r`Give the triple point of **water** (point B on slides 48–49).`,
    blanks: [
      { label: 'Temperature', type: 'number', accept: ['0.01'], tol: { abs: 0.005 }, unit: '°C', wrong: [{ match: '0', msg: '0 °C is the normal melting point at 760 torr. The triple point is slightly higher.' }] },
      { label: 'Pressure', type: 'number', accept: ['4.58'], tol: { abs: 0.02 }, unit: 'torr', wrong: [{ match: '760', msg: '760 torr is 1 atm, the normal pressure. The triple point is at a much lower pressure.' }, { match: '2.15', msg: '2.15 torr is point F, the vapor pressure of ice at −10 °C.' }] },
    ],
    hints: [r`The triple point is where lines AB, BC and BD meet. Read off the dashed lines through B.`],
    work: [r`Point B: **0.01 °C, 4.58 torr** (slide 48).`],
    explanation: r`Water's triple point is **0.01 °C and 4.58 torr**. Do not confuse it with the normal melting point (0 °C, 760 torr) or point F (−10 °C, 2.15 torr).`,
  },
  {
    kind: 'mcq', topic: TOP.phase, source: 'generated', slides: [49, 51], difficulty: 2,
    stem: r`Water's solid–liquid line (BC) leans to the **left**, while CO₂'s leans to the **right**. What does water's leftward slope mean?`,
    options: [
      'Raising the pressure on ice at constant temperature can melt it, because ice is less dense than liquid water',
      'Ice is denser than liquid water',
      'Water cannot have a triple point',
      'Water sublimes at 1 atm',
    ],
    answer: [0],
    hints: [r`Start in the solid region just left of BC and move straight up (raise P). Where do you end up?`],
    work: [
      r`A vertical path up from just left of BC crosses into the liquid region, so pressure melts ice.`,
      r`Le Chatelier: pressure favours the denser phase; for water that is the liquid (general knowledge: ice floats).`,
    ],
    explanation: r`**Pressure can melt ice** (the ice-necklace effect, slide 50). CO₂'s rightward slope is the typical case (slide 51): its solid is denser than its liquid.`,
  },
  {
    kind: 'mcq', topic: TOP.phase, source: 'generated', slides: [51], difficulty: 2,
    stem: r`A block of dry ice (solid CO₂) is left at 1 atm and room temperature. What happens, and why?`,
    options: [
      'It sublimes directly to gas, because the triple point (5.2 atm) is above 1 atm so liquid CO₂ cannot exist at 1 atm',
      'It melts to liquid CO₂ at −57 °C',
      'It stays solid because the triple point is below room temperature',
      'It becomes a supercritical fluid',
    ],
    answer: [0],
    hints: [r`Draw a horizontal line at 1 atm on the CO₂ diagram. Does it pass through the liquid region?`],
    work: [
      r`CO₂ triple point = −57 °C, 5.2 atm. Liquid exists only above 5.2 atm.`,
      r`At 1 atm, heating the solid crosses straight from solid to gas at −78 °C: **sublimation**.`,
    ],
    explanation: r`**Sublimes at −78 °C.** Because 1 atm < 5.2 atm, the 1 atm line never enters the liquid region of CO₂.`,
  },
  {
    kind: 'mcq', topic: TOP.phase, source: 'generated', slides: [52], difficulty: 2,
    stem: r`Which statement about **supercritical fluids** is correct (slide 52)?`,
    options: [
      'They are above their critical temperature with a density near that of the liquid, and are excellent solvents',
      'They exist below the triple point',
      'They are solids at very high pressure',
      'The critical temperature decreases as intermolecular attractions increase',
    ],
    answer: [0],
    hints: [r`Slide 52 gives a definition, a use, and a trend of $T_C$ with IMF strength.`],
    work: [
      r`Supercritical: T > T_C, density near the liquid's, excellent solvent.`,
      r`T_C **increases** with stronger intermolecular attractions, so the 'decreases' option is reversed.`,
    ],
    explanation: r`Above $T_C$ no amount of pressure liquefies the substance, yet it can be as dense as a liquid, which makes it a good solvent (e.g. supercritical CO₂ for decaffeination, general knowledge). $T_C$ rises with stronger IMFs.`,
  },
  {
    kind: 'mcq', topic: TOP.phase, source: 'generated', slides: [48, 49], difficulty: 2,
    stem: r`Using the water diagram: point F is (−10 °C, 2.15 torr) on line AB. What is the state of water at **−10 °C and 1.0 torr**?`,
    options: ['Gas', 'Solid', 'Liquid', 'Solid and liquid in equilibrium'],
    answer: [0],
    hints: [
      r`Line AB is the vapor-pressure curve of ice. Is 1.0 torr above or below the curve at −10 °C?`,
      r`Lower pressure at the same T favours the less compact phase.`,
    ],
    work: [
      r`At −10 °C the ice–vapor boundary is at 2.15 torr (point F).`,
      r`1.0 torr is below that line, in the region under AB → **gas** (the ice would sublime).`,
    ],
    explanation: r`Below the vapor-pressure curve of ice the stable phase is **gas**. This is how freeze-drying works: ice sublimes at low pressure (general knowledge).`,
  },
  {
    kind: 'mcq', topic: TOP.phase, source: 'generated', slides: [47, 49], difficulty: 2,
    stem: r`What is the **critical point** on a phase diagram?`,
    options: [
      'The end of the liquid–vapor line: above its temperature a gas can no longer be condensed, at any pressure',
      'The point where solid, liquid and gas coexist',
      'The normal boiling point',
      'The lowest pressure at which a solid can exist',
    ],
    answer: [0],
    hints: [r`Slide 47 defines it in terms of whether a gas can still be condensed.`],
    work: [r`Slide 47: critical point = the T and P at which a gas can no longer be condensed; slide 49: D, above which liquid does not exist.`],
    explanation: r`The **critical point** (D for water) ends the liquid–vapor curve. Beyond $T_C$ and $P_C$ the substance is a supercritical fluid; there is no boundary to cross.`,
  },
]

/** Rotate non-slide MCQ options so the key isn't always A (QuestionView shows options in bank order). Slide questions keep the slide's lettering. */
function spread(q: NoId<Question>, i: number): NoId<Question> {
  if (q.kind !== 'mcq' || q.source === 'slide') return q
  const n = q.options.length, k = (i * 3) % n
  const options = q.options.map((_, j) => q.options[(j - k + n) % n])
  return { ...q, options, answer: q.answer.map((a) => (a + k) % n) }
}
export const questions: Question[] = raw.map((q, i) => ({ ...spread(q, i), id: `l12-q${String(i + 1).padStart(2, '0')}`, lecture: 'L12' }) as Question)

const fc: [string, string, string][] = [
  [TOP.types, r`Crystalline vs amorphous solid?`, r`Crystalline: highly regular, repeating arrangement. Amorphous: considerable disorder, no long-range order (e.g. glass, a "supercooled liquid" with ragged edges).`],
  [TOP.types, r`Unit cell vs lattice?`, r`Unit cell: smallest segment that repeats regularly. Lattice: many repeats of it in 3-D, a system of points marking atoms, ions or molecules.`],
  [TOP.types, r`Three factors affecting crystal structure (s17)?`, r`Size of the atoms/ions, stoichiometry of the salt, the materials involved (some never crystallise).`],
  [TOP.cubic, r`Edge length ↔ radius for SC, BCC, FCC?`, r`SC $a = 2r$; BCC $a = 4r/\sqrt3$; FCC $a = 2\sqrt2\,r$.`],
  [TOP.cubic, r`Along which line do atoms touch in SC, BCC, FCC?`, r`SC: the edge. BCC: the body diagonal ($\sqrt3\,a$). FCC: a face diagonal ($\sqrt2\,a$).`],
  [TOP.cubic, r`Atoms per unit cell: SC, BCC, FCC?`, r`1, 2, 4.`],
  [TOP.pack, r`Nearest neighbours in one close-packed layer?`, r`6.`],
  [TOP.pack, r`ABAB vs ABCABC stacking?`, r`3rd layer over 1st-layer spheres → ABAB (hcp). Over holes not covered by layer 2 → ABCABC (ccp = FCC). Names are general knowledge.`],
  [TOP.count, r`Share of an atom at body, face, edge, corner?`, r`Body 1, face ½, edge ¼, corner ⅛ (shared by 1, 2, 4, 8 cells).`],
  [TOP.count, r`A cube has how many corners, edges, faces?`, r`8 corners, 12 edges, 6 faces (+1 body centre).`],
  [TOP.count, r`NaCl count per unit cell?`, r`Cl⁻: 8×⅛ + 6×½ = 4. Na⁺: 12×¼ + 1 = 4. → 4 NaCl per cell (slide 13's "6 of each" is a slip).`],
  [TOP.ionic, r`Rock-salt structure?`, r`FCC lattice of Cl⁻ with Na⁺ in all octahedral holes (edge centres + body centre).`],
  [TOP.ionic, r`Ion counts: CsCl, ZnS, CaF₂ (s16)?`, r`CsCl 1 : 1; ZnS 4 : 4; CaF₂ 4 : 8.`],
  [TOP.ionic, r`Why alternate cations and anions?`, r`Maximises electrostatic attraction and minimises repulsion (s10).`],
  [TOP.bragg, r`Bragg equation and symbols?`, r`$n\lambda = 2d\sin\theta$: n order (1, 2, …), λ X-ray wavelength, d interplane spacing, θ angle of incidence to the planes.`],
  [TOP.bragg, r`Slide 23: Cu, λ = 1.315 Å, θ = 50.5°, n = 1. d = ?`, r`$d = 1.315/(2\sin50.5°) = 0.852$ Å. The slide's 2.83 Å comes from radians mode.`],
  [TOP.bragg, r`Why do diffraction spots appear?`, r`Re-emitted X-rays from successive planes are in phase when the extra path $2d\sin\theta$ is a whole number of wavelengths.`],
  [TOP.geom, r`Cu FCC, a = 3.62 Å: radius?`, r`$\sqrt2(3.62) = 5.12 = 4r$ → r = 1.28 Å = 128 pm.`],
  [TOP.geom, r`Density of a cubic crystal?`, r`$\rho = ZM/(N_A a^3)$, a in cm (1 pm = 10⁻¹⁰ cm). General knowledge.`],
  [TOP.geom, r`Yb FCC, r = 175 pm: edge?`, r`$a = 4r/\sqrt2 = 495$ pm (s29 → A).`],
  [TOP.xtal, r`Ionic crystal properties?`, r`Hard, brittle, high m.p.; do not conduct as solids but conduct when molten or dissolved.`],
  [TOP.xtal, r`Covalent network crystal properties and examples?`, r`Very hard, very high m.p.; diamond, SiO₂ (quartz), SiC.`],
  [TOP.xtal, r`Metallic crystal model and properties?`, r`Cations in a cloud of valence electrons; conduct heat and electricity, luster, malleable.`],
  [TOP.xtal, r`Forces in molecular crystals?`, r`London, dipole–dipole, H-bonding. Never ion–ion electrostatic forces (s36 → B).`],
  [TOP.bp, r`Boiling point vs normal boiling point?`, r`b.p.: vapor pressure = external pressure. Normal b.p.: vapor pressure = 1 atm.`],
  [TOP.bp, r`Which hydrides break the b.p.-vs-molar-mass trend?`, r`NH₃, H₂O, HF: much higher b.p. from hydrogen bonding (s39).`],
  [TOP.heat, r`Heating curve: flat vs sloped segments?`, r`Flat = phase change at constant T (m.p., b.p.). Sloped = heating one phase.`],
  [TOP.heat, r`Supercooling?`, r`Liquid T dips below its freezing point before it crystallises (cooling curve, s42).`],
  [TOP.heat, r`Heat for a multi-step heating problem?`, r`$q = mc\Delta T$ for each sloped segment + $q = n\Delta H$ for each plateau; all in J.`],
  [TOP.lech, r`Le Chatelier's principle?`, r`A disturbed equilibrium shifts to counteract the disturbance. Liquid + heat ⇌ vapor: raise T → more vapor.`],
  [TOP.phase, r`Triple point and critical point?`, r`Triple: s, l, g in equilibrium. Critical: above it a gas can no longer be condensed (end of liquid–vapor line).`],
  [TOP.phase, r`Water's key phase-diagram points?`, r`Triple point 0.01 °C, 4.58 torr; normal b.p. 100 °C, 760 torr; ice at −10 °C: 2.15 torr.`],
  [TOP.phase, r`CO₂ phase diagram facts?`, r`Triple point −57 °C, 5.2 atm (> 1 atm) → dry ice sublimes at −78 °C at 1 atm. Melting line slants right.`],
  [TOP.phase, r`Supercritical fluid?`, r`T above T_C, density near the liquid's, excellent solvent; T_C rises with stronger IMFs.`],
]
export const flashcards: Flashcard[] = fc.map(([topic, front, back], i) => ({ id: `l12-f${String(i + 1).padStart(2, '0')}`, lecture: 'L12', topic, front, back }))
