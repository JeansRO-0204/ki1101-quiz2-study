// Learn content for L12. Owned by the L12 content agent. Markdown + KaTeX; cite slides via `slides`.
import type { Lecture } from '../types'

const r = String.raw

export const lecture: Lecture = {
  id: 'L12',
  title: 'Solids',
  summary:
    'Crystalline vs amorphous solids, unit cells and lattices, the three cubic cells (edge length ↔ radius), close packing, counting atoms per unit cell, the common ionic lattices (NaCl, CsCl, ZnS, CaF₂), X-ray diffraction and the Bragg equation, radius and density from diffraction data, the four kinds of crystal (ionic, covalent, metallic, molecular), vapor pressure and boiling point, heating/cooling curves and phase-change energies, Le Chatelier, and phase diagrams of water and CO₂ (triple point, critical point, supercritical fluid).',
  sections: [
    {
      id: 'solid-types',
      title: 'Crystalline vs amorphous solids; unit cell and lattice',
      slides: [2, 3, 4, 17, 18],
      md: r`
**Two types of solid (s2)**
- **Crystalline solid**: components (atoms, ions or molecules) in a **highly regular**, repeating arrangement.
- **Amorphous solid**: **considerable disorder**; no long-range order.

**Unit cell (s3)**: the **smallest segment that repeats regularly**, i.e. the smallest repeating unit of the lattice. In 2-D it is a small square (or other shape) that tiles the whole pattern. In slide 3(b) the "hearts" pattern has the same unit cell as the bare lattice points in (a): the unit cell is defined by the **lattice points**, whatever object sits on them.

**Lattice (s4)**: many repeats of the unit cell; a regular, highly symmetrical **3-D system of points** giving the positions of the components (atoms, ions or molecules).

**What decides the crystal structure (s17)**
- the **size** of the atoms or ions,
- the **stoichiometry** of the salt (e.g. 1 : 1 NaCl vs 1 : 2 CaF₂),
- the **materials** involved: some substances do not form crystalline solids at all.

**Amorphous solids (glass, s18)**
- Little order, so they are called **"supercooled liquids"**.
- When broken, the **edges are ragged**, not clean, because there is no order to cleave along.
- Inside, long molecules become **tangled**; the solid lacks the long-range order of a crystal.

| | Crystalline | Amorphous |
|---|---|---|
| Arrangement | regular, repeating (unit cell) | disordered, tangled |
| Broken edge | clean faces | ragged edges |
| Example | NaCl, diamond, ice, metals | glass |

(General knowledge, not on the slides: crystals melt sharply at one temperature, while glasses soften over a range.)
`,
      essentials: [
        '**Crystalline** = regular, repeating arrangement; **amorphous** = considerable disorder (no long-range order).',
        '**Unit cell** = the smallest repeating unit of the lattice; the **lattice** = many repeats of it in 3-D (points marking atoms, ions or molecules).',
        'Glass is amorphous: a "supercooled liquid" that breaks with **ragged** edges.',
        'Crystal structure depends on **ion/atom size**, **stoichiometry**, and the material.',
      ],
      traps: [
        'Glass is a solid, but it is amorphous, not crystalline.',
        'The unit cell is the smallest repeating unit. It is not "one atom", and it is not the whole crystal.',
      ],
    },
    {
      id: 'cubic-cells',
      title: 'Cubic unit cells: simple, body-centered and face-centered',
      slides: [5, 8, 9],
      md: r`
Three cubic unit cells (s5). Edge length $a$, atomic (or ionic) radius $r$.

| Cell | Where the atoms are | Atoms touch along | Edge ↔ radius | Atoms per cell |
|---|---|---|---|---|
| **Simple cubic** | one at each corner | the **edge** | $a = 2r$ | $8\times\tfrac18 = 1$ |
| **Body-centered cubic (BCC)** | corners + one in the centre | the **body diagonal** | $a = \dfrac{4r}{\sqrt3}$ | $8\times\tfrac18 + 1 = 2$ |
| **Face-centered cubic (FCC)** | corners + one centred in each face | a **face diagonal** | $a = 2\sqrt2\,r$ | $8\times\tfrac18 + 6\times\tfrac12 = 4$ |

(The atoms-per-cell column uses the counting rules of slide 14, see *Counting atoms per unit cell*.)

**Where the formulas come from** (geometry)
- Simple cubic: two corner atoms touch along the edge, so $a = r + r = 2r$.
- BCC: the corner, centre and opposite-corner atoms touch along the **body diagonal**, which is $\sqrt3\,a$ long and holds $r + 2r + r = 4r$. So $\sqrt3\,a = 4r$, $a = 4r/\sqrt3$.
- FCC: corner, face-centre and corner touch along the **face diagonal**, $\sqrt2\,a$ long (Pythagoras: $a^2 + a^2 = c^2$). So $\sqrt2\,a = 4r$, $a = 4r/\sqrt2 = 2\sqrt2\,r$.

Slide 8 shows the simple cubic lattice as an open ball-and-stick view and as a space-filling model; slide 9 shows FCC and BCC the same way. In a space-filling model only a **fraction** of each corner atom lies inside the cell.

*Worked (radius → edge, BCC)*: an atom with $r = 124$ pm in a BCC cell: $a = 4(124)/\sqrt3 = 496/1.732 = 286$ pm.
*Worked (edge → radius, simple cubic)*: $a = 336$ pm ⇒ $r = a/2 = 168$ pm.

(General knowledge, not on the slides: each atom has 6, 8 and 12 nearest neighbours in SC, BCC and FCC; the space filled is about 52%, 68% and 74%.)
`,
      essentials: [
        '**SC: $a = 2r$, 1 atom/cell. BCC: $a = 4r/\\sqrt3$, 2 atoms/cell. FCC: $a = 2\\sqrt2\\,r$, 4 atoms/cell.**',
        'Find the line along which atoms **touch**: edge (SC), body diagonal $\\sqrt3\\,a$ (BCC), face diagonal $\\sqrt2\\,a$ (FCC). That line equals $4r$ (or $2r$ for SC).',
        'Radius ↔ edge length is pure geometry: draw the diagonal, then use Pythagoras.',
      ],
      formulas: [
        { name: 'Simple cubic', tex: r`a = 2r`, where: 'a = edge length of the cube, r = radius of the atom or ion (same units).' },
        { name: 'Body-centered cubic', tex: r`\sqrt3\,a = 4r \;\Rightarrow\; a = \frac{4r}{\sqrt3}`, where: 'Atoms touch along the body diagonal (length √3·a).' },
        { name: 'Face-centered cubic', tex: r`\sqrt2\,a = 4r \;\Rightarrow\; a = 2\sqrt2\,r`, where: 'Atoms touch along a face diagonal (length √2·a).' },
      ],
      figures: ['l12-cubic-cells'],
      widgets: ['unit-cell'],
      traps: [
        'In FCC the corner atoms do NOT touch each other along the edge, so a ≠ 2r. Use the face diagonal.',
        'In BCC use the body diagonal (√3·a), not the face diagonal (√2·a).',
        'Keep √2 and √3 straight: face diagonal = √2·a, body diagonal = √3·a.',
      ],
    },
    {
      id: 'close-packing',
      title: 'Close packing of spheres',
      slides: [6, 7],
      md: r`
**One layer (s6)**
- The **most efficient arrangement** of spheres in 2-D: each sphere touches **6 nearest neighbours** in its layer.
- The 2nd layer sits in the **hollows** of the 1st layer (only half of the hollows can be used).

**Two ways to put on the 3rd layer (s7)**
1. **Directly above the spheres in the 1st layer**: the pattern repeats every two layers, ABAB… (general knowledge: this is **hexagonal close packing, hcp**).
2. **Above the holes in the 1st layer** that the 2nd layer did not cover: the pattern repeats every three layers, ABCABC… (general knowledge: this is **cubic close packing, ccp**, which is the same as the **FCC** unit cell).

Both ways fill space equally well (general knowledge: about 74%, each sphere has 12 nearest neighbours: 6 in its own layer, 3 above and 3 below).

**How to tell them apart**: look at whether the 3rd layer sits over the **1st-layer spheres** (ABA) or over **holes that go all the way through** both layers (ABC).
`,
      essentials: [
        'In a close-packed layer each sphere has **6 nearest neighbours** in that layer.',
        '3rd layer **directly over the 1st** → ABAB (hcp). 3rd layer **over holes not covered by the 2nd** → ABCABC (ccp = FCC). The names hcp/ccp are general knowledge.',
      ],
      traps: [
        'Slide 6 labels the layer "square lattice", but the drawn layer is the close-packed hexagonal one (6 neighbours). A truly square layer gives only 4 neighbours (general knowledge).',
        'ccp (ABC) is the same structure as FCC. hcp (ABA) is not cubic.',
      ],
    },
    {
      id: 'counting-atoms',
      title: 'Counting atoms per unit cell',
      slides: [13, 14, 15],
      md: r`
An atom on the surface of a unit cell is **shared** with the neighbouring cells, so only a fraction of it belongs to this cell (s14).

| Site | Counts as | Shared by |
|---|---|---|
| **Body** (centre) | 1 | 1 cell |
| **Face** | ½ | 2 cells |
| **Edge** | ¼ | 4 cells |
| **Corner** | ⅛ | 8 cells |

A cube has **8 corners, 12 edges, 6 faces and 1 body centre**.

**Procedure**
1. For each kind of particle, list how many sit at each type of site.
2. Multiply by the fraction and add up.
3. Check that the ratio matches the formula (charge balance for an ionic solid).

*Worked (NaCl, s15)*: Cl⁻ forms an FCC cell; Na⁺ fills the spaces between them (s13).

| Site | # Na⁺ | # Cl⁻ |
|---|---|---|
| Body | 1 | 0 |
| Face | 0 | $6\times\tfrac12 = 3$ |
| Edge | $12\times\tfrac14 = 3$ | 0 |
| Corner | 0 | $8\times\tfrac18 = 1$ |
| **Total** | **4** | **4** |

So one unit cell holds **4 Na⁺ and 4 Cl⁻ = 4 formula units of NaCl**, a 1 : 1 ratio.

*Worked (metal cells)*: SC $= 8\times\frac18 = 1$; BCC $= 1 + 1 = 2$; FCC $= 1 + 3 = 4$ atoms.
`,
      essentials: [
        '**Body 1, face ½, edge ¼, corner ⅛.** A cube has 8 corners, 12 edges, 6 faces, 1 centre.',
        'NaCl: Cl⁻ = 8×⅛ + 6×½ = **4**; Na⁺ = 12×¼ + 1 = **4** → 4 NaCl per unit cell.',
        'The counted ratio must match the formula: that is the check.',
      ],
      formulas: [
        {
          name: 'Particles per unit cell',
          tex: r`N = 1\cdot n_{body} + \tfrac12\,n_{face} + \tfrac14\,n_{edge} + \tfrac18\,n_{corner}`,
          where: 'n = number of that particle sitting at each kind of site (at most 1 body, 6 faces, 12 edges, 8 corners).',
        },
      ],
      figures: ['l12-site-sharing'],
      widgets: ['unit-cell'],
      traps: [
        'Slide 13 says NaCl has "6 of each". The count per unit cell is 4 of each (slide 15). 6 is the number of nearest neighbours each ion has (general knowledge), not the count per cell.',
        'An edge atom counts ¼, not ½: an edge is shared by 4 cubes.',
        'There are 12 edges, not 8. Don\'t mix up the number of edges and corners.',
      ],
    },
    {
      id: 'ionic-lattices',
      title: 'Ionic solids: NaCl, CsCl, ZnS and CaF₂',
      slides: [10, 11, 12, 13, 16],
      md: r`
**Ionic solids (s10)** are lattices of **alternating charges**. Cations sit next to anions, which:
- **maximises** the electrostatic attractions, and
- **minimises** the electrostatic repulsions.

They are based on one of the three basic lattices: simple cubic, FCC or BCC.

**Rock salt, NaCl (s11, s13)**: an **FCC lattice of Cl⁻** (the larger ion), with Na⁺ in **all the octahedral holes** (the edge centres and the body centre).

**The other common ionic solids (s12, Learning Check s16)**. Count each ion with the site rules:

| Solid | Ion on the corners/faces (the lattice) | Where the other ion sits | Count | Ratio |
|---|---|---|---|---|
| **NaCl** | Cl⁻, FCC | 12 edges + 1 body | Na⁺ 4, Cl⁻ 4 | 1 : 1 |
| **CsCl** | Cs⁺ at the 8 corners | Cl⁻ at the body centre | Cs⁺ $8\times\tfrac18 = 1$, Cl⁻ 1 | **1 : 1** |
| **ZnS** (zinc sulfide) | S²⁻, FCC | 4 Zn²⁺ fully inside the cell | Zn²⁺ 4, S²⁻ $8\times\tfrac18 + 6\times\tfrac12 = 4$ | **4 : 4** |
| **CaF₂** (calcium fluoride) | Ca²⁺, FCC | 8 F⁻ fully inside the cell | Ca²⁺ 4, F⁻ 8 | **4 : 8** = 1 : 2 |

Always check the count against the formula and the charges: CaF₂ needs twice as many F⁻ as Ca²⁺ (4 × (+2) + 8 × (−1) = 0).

(General knowledge, not on the slides: CsCl is **not** BCC, because the body-centre ion is a different particle from the corner ions; it is two interpenetrating simple cubic lattices. In ZnS the Zn²⁺ fill half of the tetrahedral holes; in CaF₂ the F⁻ fill all of them.)
`,
      essentials: [
        'Ionic lattices put **cations next to anions**: maximum attraction, minimum repulsion.',
        '**NaCl**: Cl⁻ FCC + Na⁺ in all octahedral holes → 4 : 4.',
        '**CsCl** 1 : 1 (8 corners × ⅛ + 1 centre); **ZnS** 4 : 4; **CaF₂** 4 : 8 (s16).',
        'The ion count per cell must reproduce the **formula** and **charge balance**.',
      ],
      figures: ['l12-site-sharing'],
      widgets: ['unit-cell'],
      traps: [
        'CsCl has 1 Cs⁺ and 1 Cl⁻ per cell (corners give only 8 × ⅛ = 1), not 8 : 1.',
        'CaF₂ is 4 : 8, not 4 : 4: the formula needs two F⁻ per Ca²⁺.',
        'CsCl looks like BCC, but it is not, because the centre ion differs from the corner ions (general knowledge).',
      ],
    },
    {
      id: 'xray-bragg',
      title: 'X-ray diffraction and the Bragg equation',
      slides: [19, 20, 21, 22, 23],
      md: r`
**X-ray crystallography (s19–s20)**
- X-rays are passed through a crystalline solid.
- Some are absorbed; most are **re-emitted in all directions** by the atoms.
- Some emissions are **in phase** (they reinforce each other), others **out of phase** (they cancel).
- The in-phase beams are recorded on film as a **diffraction pattern** of spots.

**Interpreting the data (s21)**: as X-rays hit the atoms in the lattice they are deflected. The **angles of deflection depend on the lattice spacing**, so we can work out **atomic and ionic radii** from the distances.

**Bragg equation (s22)**
$$n\lambda = 2d\sin\theta$$
- $n$ = integer (1, 2, …), the **order** of the reflection
- $\lambda$ = wavelength of the X-rays
- $d$ = **spacing between the planes** of atoms in the crystal
- $\theta$ = angle of incidence (= angle of reflection) of the X-rays **to the crystal planes**

**Why it works**: the ray reflected from the lower plane travels an extra $2d\sin\theta$. The two beams are in phase only when that extra path is a whole number of wavelengths.

*Worked (Cu, s23)*: $\lambda = 1.315$ Å, first order ($n = 1$), $\theta = 50.5°$. Find $d$.
$$d = \frac{n\lambda}{2\sin\theta} = \frac{1(1.315\ \text{\AA})}{2\sin 50.5°} = \frac{1.315}{2(0.7716)} = 0.852\ \text{\AA}$$

**Slide check**: slide 23 prints **d = 2.83 Å**. That is the result of taking sin(50.5) in **radians** (sin 50.5 rad = 0.232). With the calculator in degrees the answer is **0.852 Å**. Set your calculator to **DEG** in the exam.

**Rearrangements you will need**
- $d = \dfrac{n\lambda}{2\sin\theta}$, $\quad \lambda = \dfrac{2d\sin\theta}{n}$, $\quad \sin\theta = \dfrac{n\lambda}{2d}$.
- Keep $\lambda$ and $d$ in the **same unit** (1 Å = 10⁻¹⁰ m = 100 pm).
`,
      essentials: [
        '**$n\\lambda = 2d\\sin\\theta$**: n = order (1, 2, …), λ = X-ray wavelength, d = interplanar spacing, θ = angle between the beam and the planes.',
        'Diffraction spots appear only where the reflected waves are **in phase** (extra path 2d sin θ = nλ).',
        'From $d$ we get the lattice spacing, and from that the **atomic/ionic radii**.',
        'Calculator in **degrees**: the slide 23 answer (2.83 Å) is a radians slip; the correct value is 0.852 Å.',
      ],
      formulas: [
        {
          name: 'Bragg equation',
          tex: r`n\lambda = 2d\sin\theta`,
          where: 'n = order of reflection (1, 2, …); λ = X-ray wavelength; d = spacing between crystal planes (same unit as λ); θ = angle between the incoming beam and the plane.',
        },
      ],
      figures: ['l12-bragg'],
      widgets: ['bragg'],
      traps: [
        'θ is measured from the plane of atoms, not from the normal. The total deflection of the beam is 2θ (general knowledge).',
        'Don\'t forget the 2 in 2d sin θ: d = nλ / (2 sin θ).',
        'For "first order" use n = 1. Higher orders (n = 2, 3, …) from the same planes appear at larger θ.',
        'Calculator in radians mode gives nonsense (slide 23\'s 2.83 Å). Use degrees.',
      ],
    },
    {
      id: 'cell-geometry',
      title: 'From diffraction data to atomic radius and density',
      slides: [24, 25, 26, 28, 29, 30],
      md: r`
Once diffraction gives the **unit-cell edge** $a$, the rest is **geometry** (s24).

**Recipe: radius from edge length**
1. Identify the cell (SC, BCC, FCC) and the line along which atoms touch.
2. Write that line in terms of $a$ (edge $a$, face diagonal $\sqrt2\,a$, body diagonal $\sqrt3\,a$) and set it equal to the right number of radii.
3. Solve for $r$; convert units (1 Å = 10⁻¹⁰ m, 1 pm = 10⁻¹² m, so **1 Å = 100 pm**).

*Worked (Cu, FCC, a = 3.62 Å; s24–s25)*
- Pythagoras on one face: $a^2 + a^2 = c^2$ ⇒ $c = \sqrt2\,a = \sqrt2(3.62) = 5.12$ Å.
- The face diagonal holds $4r$: $4r = 5.12$ Å ⇒ $r_{Cu} = 1.28$ Å = **128 pm**.

*Learning Check (Ag, FCC, a = 4.07 Å; s26)*
$$a = 2\sqrt2\,r \;\Rightarrow\; r = \frac{4.07}{2\sqrt2} = \frac{4.07}{2.828} = 1.44\ \text{\AA}\ (144\ \text{pm})$$
**Slide check**: slide 26 prints **r = 0.536 Å**, which does not satisfy its own equation ($2\sqrt2 \times 0.536 = 1.52 \ne 4.07$). The correct value is **1.44 Å**.

*Your Turn (Yb, FCC, r = 175 pm; s29–s30)*: face diagonal $= 4r = \sqrt2\,a$
$$a = \frac{4r}{\sqrt2} = \frac{4(175)}{1.414} = 495\ \text{pm} \quad\textbf{(A)}$$

**Density of a crystal** (needed for the s28 homework; the formula is general knowledge, not written on the slides)
$$\rho = \frac{\text{mass of one cell}}{\text{volume of one cell}} = \frac{Z \times M}{N_A \times a^3}$$
$Z$ = formula units (or atoms) per cell, $M$ = molar mass, $N_A = 6.022\times10^{23}$ mol⁻¹. Convert $a$ to **cm** (1 pm = 10⁻¹⁰ cm) to get g/cm³.

*Worked (KCl, rock-salt structure; s28)*: X-rays of $\lambda = 154$ pm are diffracted by the layers that form the **faces of the unit cell** (so $d = a$) at $\theta = 6.97°$.
1. $a = d = \dfrac{\lambda}{2\sin\theta} = \dfrac{154}{2\sin 6.97°} = \dfrac{154}{2(0.1213)} = 634.5$ pm $= 6.345\times10^{-8}$ cm.
2. $a^3 = (6.345\times10^{-8})^3 = 2.555\times10^{-22}$ cm³.
3. Rock salt has $Z = 4$ KCl per cell (like NaCl); $M = 74.55$ g/mol. Mass $= \dfrac{4(74.55)}{6.022\times10^{23}} = 4.952\times10^{-22}$ g.
4. $\rho = \dfrac{4.952\times10^{-22}}{2.555\times10^{-22}} = $ **1.94 g/cm³**.

*Extra (Cu, FCC, a = 3.62 Å)*: $\rho = \dfrac{4(63.55)}{(6.022\times10^{23})(3.62\times10^{-8})^3} = 8.90$ g/cm³ (close to the handbook 8.96 g/cm³).
`,
      essentials: [
        'Diffraction gives $d$ (often $= a$); geometry turns $a$ into $r$: FCC $4r = \\sqrt2\\,a$, BCC $4r = \\sqrt3\\,a$, SC $2r = a$.',
        'Cu FCC, a = 3.62 Å → r = **1.28 Å = 128 pm** (s25). Yb FCC, r = 175 pm → a = **495 pm** (s30).',
        'Ag FCC, a = 4.07 Å → r = **1.44 Å** (slide 26 prints 0.536 Å, an arithmetic slip).',
        'Density: $\\rho = ZM/(N_A a^3)$ with $a$ in cm; Z = 1 (SC), 2 (BCC), 4 (FCC, NaCl type).',
      ],
      formulas: [
        { name: 'FCC radius', tex: r`r = \frac{a}{2\sqrt2} = \frac{\sqrt2\,a}{4}`, where: 'a = unit-cell edge from diffraction.' },
        { name: 'BCC radius', tex: r`r = \frac{\sqrt3\,a}{4}`, where: 'Atoms touch along the body diagonal.' },
        {
          name: 'Density of a cubic crystal (general knowledge)',
          tex: r`\rho = \frac{Z\,M}{N_A\,a^3}`,
          where: 'Z = atoms or formula units per cell; M = molar mass (g/mol); N_A = 6.022×10²³ mol⁻¹; a = edge length in cm → ρ in g/cm³.',
        },
        { name: 'Length units', tex: r`1\ \text{\AA} = 10^{-10}\ \text{m} = 100\ \text{pm} = 10^{-8}\ \text{cm}`, where: '1 pm = 10⁻¹² m = 10⁻¹⁰ cm.' },
      ],
      figures: ['l12-cubic-cells'],
      widgets: ['unit-cell', 'bragg'],
      traps: [
        'Use 4r along a diagonal, not 2r: the diagonal passes through the centre atom (or face atom) plus two half atoms.',
        'For density, a must be in cm (pm × 10⁻¹⁰), and a³ is in cm³. Cube the converted value.',
        'Z for NaCl-type (rock salt) salts is 4 formula units, not 8 ions.',
        'Slide 26\'s 0.536 Å is wrong; plug it back into a = 2√2 r to see that it fails.',
      ],
    },
    {
      id: 'crystal-types',
      title: 'Ionic, covalent, metallic and molecular crystals',
      slides: [27, 31, 32, 33, 34, 35, 36],
      md: r`
Crystalline solids are classed by **what sits on the lattice sites** and **what holds them together**.

| Type | Lattice particles | Attraction | Properties | Examples |
|---|---|---|---|---|
| **Ionic** (s27) | cations and anions | strong electrostatic attraction between ions | relatively **hard**, **high m.p.**, **brittle**; do **not** conduct as solids, **conduct well when molten** (or dissolved, s35) | NaCl, NaNO₃ |
| **Covalent** = network (s31–s32) | atoms | covalent bonds to the neighbours, an interlocking network in **all directions** | **very hard**, **very high m.p.** | diamond (all C), SiO₂ (alternating Si and O; basis of quartz and glass), SiC |
| **Metallic** (s33–s34) | positive ions | a "**cloud**" (sea) of valence electrons through the whole solid | conduct **heat and electricity**, **luster**, malleable (s35) | Cu, Fe, Ag |
| **Molecular** (s35–s36) | molecules | intermolecular forces: London, dipole–dipole, H-bonding | soft, **pulverise when struck**, low m.p., **non-conductors** | ice, sugar, I₂, dry ice (general knowledge) |

**Why metals behave like metals (s34)**
- **Conduction**: the mobile electrons move through the solid and carry kinetic energy (heat) and charge rapidly.
- **Luster**: light makes the loosely held electrons vibrate easily, and they **re-emit light** of essentially the same frequency and intensity.

**Learning Check (s35)**: classify the most likely type of solid.
- X: pulverises when struck; does not conduct heat or electricity → **molecular**
- Y: white crystalline solid that conducts when molten or dissolved → **ionic**
- Z: shiny, conductive, malleable, high melting point → **metallic**

**Your Turn (s36)**: molecular crystals can contain all of these forces **except**: A dipole–dipole, **B electrostatic forces** (ion–ion attraction, which belongs to ionic crystals), C London, D H-bonding. **Answer: B.**

**Decision path**: conducts as a solid → metallic. Conducts only molten/dissolved → ionic. Very hard, very high m.p., non-conductor → covalent network. Soft, low m.p., non-conductor → molecular.
`,
      essentials: [
        '**Ionic**: ions; hard, brittle, high m.p.; conducts only when **molten or dissolved**.',
        '**Covalent network**: atoms joined by covalent bonds in all directions; **very hard, very high m.p.** (diamond, SiO₂, SiC).',
        '**Metallic**: cations in an electron cloud → conducts heat and electricity, luster, malleable.',
        '**Molecular**: molecules held by IMFs (London, dipole–dipole, H-bond) → soft, low m.p., non-conducting. No ion–ion (electrostatic) forces (s36 → B).',
      ],
      traps: [
        'Ionic solids do NOT conduct as solids, because their ions are locked in place. They conduct when molten or dissolved.',
        'SiO₂ (quartz) is a covalent network, not molecular like CO₂.',
        'Molecular crystals have no ion–ion forces; "electrostatic forces" in s36 means ionic attraction.',
        'Hard + high m.p. does not by itself mean ionic: check conductivity and brittleness (covalent networks are also hard).',
      ],
    },
    {
      id: 'vapor-pressure-bp',
      title: 'Vapor pressure of solids, boiling point and hydrogen bonding',
      slides: [37, 38, 39, 40],
      md: r`
**Do solids have a vapor pressure? Yes (s37).**
- At a given T, some particles at the surface of the solid have enough KE to **escape into the vapor**.
- Vapor particles that hit the surface can be **captured** again.
- When the two rates are equal: **equilibrium vapor pressure of the solid** = the pressure of the vapor in equilibrium with the solid.
- Example from the water phase diagram (s48): ice at −10 °C has a vapor pressure of **2.15 torr**.

**Boiling point (s38)**
- **b.p.** = the temperature at which the **vapor pressure of the liquid = the atmospheric (external) pressure**.
- **Normal boiling point** = the temperature at which the vapor pressure = **1 atm** (760 torr).
- **b.p. rises as the strength of the IMFs rises.**

**Effect of hydrogen bonding (s39)**: boiling points of the H compounds of Groups IVA–VIIA (°C; approximate literature values, general knowledge. The slide graph shows the same pattern, but some of its plotted points differ by 10–15 °C, e.g. CH₄ is drawn at about −150 °C):

| Period | IVA | VA | VIA | VIIA |
|---|---|---|---|---|
| 2 | CH₄ ≈ −160 | **NH₃ ≈ −33** | **H₂O = 100** | **HF ≈ +20** |
| 3 | SiH₄ ≈ −110 | PH₃ ≈ −88 | H₂S ≈ −60 | HCl ≈ −85 |
| 4 | GeH₄ ≈ −88 | AsH₃ ≈ −62 | H₂Se ≈ −41 | HBr ≈ −67 |
| 5 | – | SbH₃ ≈ −17 | H₂Te ≈ −2 | HI ≈ −35 |

- Normally **b.p. rises with molar mass** (bigger electron cloud → stronger London forces), as in CH₄ < SiH₄ < GeH₄.
- **NH₃, H₂O and HF break this rule**: their b.p.s are far **higher than expected** (the dashed extrapolation on the slide puts "H₂O?" near −80 °C) because they form **hydrogen bonds**.
- CH₄ has no H-bonding, so Group IVA follows the trend all the way.

**Your Turn (s40)**: what affects the boiling point of a substance? A molecular mass, B intermolecular attractions, C external pressure → **D, all of these**.
- Molecular mass → London forces; IMFs → how hard it is to escape; external pressure → the vapor pressure that has to be reached.
`,
      essentials: [
        '**Solids have a vapor pressure** too: the pressure of the vapor in equilibrium with the solid.',
        '**b.p.** = T where vapor pressure = external pressure; **normal b.p.** = at 1 atm.',
        'Stronger IMFs → higher b.p. Within a group b.p. rises with molar mass (London), **except** H₂O, HF and NH₃, which are much higher because of **H-bonding**.',
        'b.p. depends on molar mass, IMFs **and** external pressure (s40 → D).',
      ],
      traps: [
        'b.p. is not a fixed property: lower the external pressure (e.g. on a mountain) and the b.p. drops. 330 torr → water boils at 78 °C (s48 graph).',
        'H₂O has the highest b.p. of the period-2 hydrides (100 °C), above HF (~20 °C), even though HF has the stronger single H-bond (general knowledge: water forms more H-bonds per molecule).',
        'CH₄ has the lowest b.p. of its group: no H-bonding and the smallest London forces.',
      ],
    },
    {
      id: 'heating-cooling',
      title: 'Heating and cooling curves; energies of phase changes',
      slides: [41, 42, 43, 44],
      md: r`
**Heating curve (s41)**: heat is added at a constant rate.
- **Diagonal (sloped) lines**: heating one phase (solid, liquid or gas); T rises.
- **Horizontal (flat) lines**: **phase changes** at the **melting point** and **boiling point**; T stays constant because the heat goes into overcoming the IMFs, not into raising KE.
- The slide also marks **superheating**: the liquid briefly rises above its b.p. before boiling starts.

**Cooling curve (s42)**: heat is removed at a constant rate; the same segments in reverse (gas cools, condensation, liquid cools, freezing, solid cools).
- **Supercooling**: the T of the liquid **dips below its freezing point** before crystals start to form, then rises back to the freezing point while it freezes.

**Energies of phase changes (s44)**: expressed **per mole**.
- **Molar heat of fusion, ΔH_fus**: heat absorbed when 1 mol of solid **melts** to liquid at the same T and P.
- **Molar heat of vaporization, ΔH_vap**: heat absorbed when 1 mol of liquid becomes 1 mol of vapor at constant T and P.
- **Molar heat of sublimation, ΔH_sub**: heat absorbed when 1 mol of solid **sublimes** to 1 mol of vapor at constant T and P.
- **All three increase as the intermolecular forces increase.**
- (General knowledge: ΔH_sub = ΔH_fus + ΔH_vap by Hess's law, and ΔH_vap ≫ ΔH_fus, which is why the boiling plateau is longer than the melting plateau. For water ΔH_vap ≈ 40.7 kJ/mol.)

**Heat for a multi-step change** (the q equations are general knowledge, used by s43)
- Warming or cooling a single phase: $q = m\,c\,\Delta T$ ($c$ = specific heat, J g⁻¹ K⁻¹).
- Phase change at constant T: $q = n\,\Delta H$ ($n$ = moles).
- Add the steps; keep every step in **J** (ΔH is usually in kJ/mol).

*Your Turn (s43)*: heat to turn 10.00 g of ice at −10.00 °C into water at 50.00 °C. c(ice) = 2.108 J/g·K, ΔH_fus = 6.010 kJ/mol.
1. Warm the ice −10 → 0 °C: $q_1 = (10.00)(2.108)(10.00) = 210.8$ J
2. Melt at 0 °C: $n = 10.00/18.02 = 0.5549$ mol; $q_2 = 0.5549 \times 6010 = 3335$ J
3. Warm the water 0 → 50 °C: $q_3 = (10.00)(4.184)(50.00) = 2092$ J
4. Total $= 210.8 + 3335 + 2092 = 5638$ J ≈ **5643 J (B)**

**Slide check**: the slide gives c(water) = **1.487** J/g·K. That must be a typo for about **4.187** (water's real specific heat, general knowledge): with 1.487 the total is 4289 J, which is not an option. With c = 4.187 and M = 18.0 g/mol the total comes to exactly 5643 J.
`,
      essentials: [
        '**Flat = phase change (T constant); sloped = one phase changing T.** The first plateau is the m.p., the second the b.p.',
        '**Supercooling**: the liquid dips below its freezing point before it crystallises (cooling curve).',
        '**ΔH_fus, ΔH_vap, ΔH_sub** are per mole and **all increase with stronger IMFs**.',
        'Multi-step heat: **q = m c ΔT** for each sloped segment + **q = n ΔH** for each plateau; units J.',
      ],
      formulas: [
        { name: 'Heating one phase', tex: r`q = m\,c\,\Delta T`, where: 'm = mass (g); c = specific heat (J g⁻¹ K⁻¹) of that phase; ΔT in K or °C (same size). General knowledge, used in s43.' },
        { name: 'Phase change', tex: r`q = n\,\Delta H_{fus}\ \text{or}\ n\,\Delta H_{vap}`, where: 'n = mol = mass / molar mass; ΔH in J/mol (convert from kJ).' },
        { name: 'Sublimation (Hess)', tex: r`\Delta H_{sub} = \Delta H_{fus} + \Delta H_{vap}`, where: 'General knowledge, not on the slides.' },
      ],
      figures: ['l12-heating-curve'],
      widgets: ['phase'],
      traps: [
        'During a plateau T does not change, so you cannot use mcΔT there. Use nΔH.',
        'Use the right specific heat for each phase (ice ≠ liquid water).',
        'ΔH is in kJ/mol: convert to J (× 1000) before adding to the mcΔT terms.',
        'Slide 43\'s c(water) = 1.487 is a typo; the intended answer (B, 5643 J) needs c ≈ 4.187 J/g·K.',
      ],
    },
    {
      id: 'le-chatelier',
      title: "Le Chatelier's principle and the liquid–vapor equilibrium",
      slides: [45, 46],
      md: r`
**Le Chatelier's principle (s45)**
- Equilibria are often **disturbed**.
- When a dynamic equilibrium is upset, the system **responds in the direction that counteracts the disturbance** and, if possible, restores equilibrium.
- **Position of equilibrium**: the relative amounts of substance on each side of the double (equilibrium) arrows.

**Liquid–vapor equilibrium (s46)**
$$\text{liquid} + \text{heat} \rightleftharpoons \text{vapor}$$
- **Raising T** (adding heat) → more vapor, less liquid. The equilibrium **shifts right**: more vapor is produced at the expense of the liquid.
- Lowering T → shifts left: vapor condenses.
- These temperature–pressure relationships are summarised in a **phase diagram**.

**Treat heat as a reactant**: vaporization, melting and sublimation are all **endothermic**, so heating pushes each one forward (towards the higher-energy phase).

**Pressure** (application, general knowledge): increasing the pressure favours the **more compact (denser) phase**, the side with the smaller volume. That is why slide 48 says that raising P at constant T makes the solid most likely, and why water is the exception: ice is less dense than liquid water, so pressure favours the liquid (see *Phase diagrams*).
`,
      essentials: [
        'Le Chatelier: a disturbed equilibrium **shifts to counteract** the disturbance.',
        'Liquid + heat ⇌ vapor: **raise T → shift right** (more vapor, less liquid).',
        'Phase changes towards the gas are endothermic, so heating pushes them forward; raising P favours the denser phase.',
      ],
      widgets: ['phase'],
      traps: [
        'Raising T does not "stop" the equilibrium. It moves to a new position with more vapor (and a higher vapor pressure).',
        'For water, extra pressure favours the liquid (denser than ice), not the solid.',
      ],
    },
    {
      id: 'phase-diagrams',
      title: 'Phase diagrams: water, CO₂, triple point, critical point, supercritical fluid',
      slides: [47, 48, 49, 50, 51, 52, 53],
      md: r`
**What a phase diagram shows (s47)**: the effect of **both pressure and temperature** on the phase.
- **X axis = temperature**, **Y axis = pressure** (s48); **each point is one (T, P)**.
- **Boundary lines = equilibrium** between two phases.
- **Triple point**: the T and P at which **s, l and g are all at equilibrium**.
- **Critical point**: the T and P **above which a gas can no longer be condensed** (no liquid exists); $T_C$ and $P_C$ are its temperature and pressure.
- At constant T, **raising P** favours the **solid** (more compact). At constant P, **raising T** favours the **gas** (higher energy) (s48).

**Water (s48–s49)**

| Label | Meaning | Value |
|---|---|---|
| **AB** | vapor-pressure curve of **ice** (sublimation line) | – |
| **BD** | vapor-pressure curve of **liquid water** | – |
| **BC** | **melting-point** line | – |
| **B** | **triple point** | **0.01 °C, 4.58 torr** |
| **D** | **critical point** | (general knowledge: 374 °C, 218 atm) |
| **E** | normal boiling point (on BD) | **100 °C, 760 torr** |
| **F** | vapor pressure of ice (on AB) | **−10 °C, 2.15 torr** |

Also from the graph: at 330 torr water boils at **78 °C**; at 760 torr ice melts at **0 °C**.

**Water's odd feature**: line **BC leans to the left** (negative slope). Ice is less dense than liquid water, so **raising the pressure on ice can melt it** (general knowledge for the density reason).

**Case study, the ice necklace (s50)**: press a string onto an ice cube and it sinks in and becomes embedded. *Why?* (The slide asks; the answer is general knowledge.) The string puts high pressure on the ice beneath it. Because BC leans left, at that pressure the ice just below 0 °C lies in the **liquid** region and melts. The water flows over the string, and once the pressure is released it **refreezes** above the string, locking it in.

**CO₂ (s51)**
- The solid–liquid line **slants to the right**: this is the **more typical** case (the solid is denser than the liquid).
- **Triple point: −57 °C, 5.2 atm.** That is above 1 atm, so **liquid CO₂ cannot exist at 1 atm**: dry ice **sublimes** at **−78 °C**.
- Critical point: not labelled on the slide (general knowledge: about 31 °C, 73 atm).

**Supercritical fluid (s52)**
- A substance **above its critical temperature** $T_C$ with a **density near that of its liquid**.
- Has unique properties that make it an **excellent solvent** (general knowledge example: supercritical CO₂ to decaffeinate coffee).
- **$T_C$ increases as the intermolecular attractions increase.**

**Your Turn (s53)**: at 89 °C and 760 mmHg, what is the physical state of water? On the 760 torr line, water is liquid between 0 °C and 100 °C, so 89 °C is **B, liquid**.

**How to read a state from a phase diagram**
1. Locate T on the x axis and P on the y axis; find the point.
2. The region it lands in is the stable phase. On a line → two phases at equilibrium; at the triple point → all three.
3. Moving horizontally = changing T at constant P (heating curve); moving vertically = changing P at constant T.
`,
      essentials: [
        'Axes: **x = T, y = P**. Lines = two-phase equilibrium. **Triple point** = s, l, g together; **critical point** = above it no liquid exists.',
        'Water: **triple point 0.01 °C, 4.58 torr**; normal b.p. 100 °C, 760 torr; ice at −10 °C has vapor pressure 2.15 torr.',
        'Water\'s melting line **leans left** (pressure melts ice: ice necklace); CO₂\'s **leans right** (typical).',
        'CO₂ triple point **−57 °C, 5.2 atm** > 1 atm → dry ice **sublimes** at −78 °C at 1 atm.',
        '**Supercritical fluid**: T > T_C, liquid-like density, excellent solvent; **T_C rises with stronger IMFs**.',
      ],
      figures: ['l12-phase-water', 'l12-phase-co2'],
      widgets: ['phase'],
      traps: [
        'The triple point of water is 0.01 °C and 4.58 torr, not 0 °C and 1 atm. The normal melting point (0 °C) is at 760 torr on line BC.',
        'The critical point is where the liquid–vapor line ENDS; beyond it there is no boundary (supercritical fluid), not a "gas only" region.',
        'The 760 torr line crosses BD at the normal b.p. (100 °C), not at the triple point.',
        'At 1 atm CO₂ never melts. It goes straight from solid to gas because its triple-point pressure (5.2 atm) is above 1 atm.',
        'Don\'t mix units: the water diagram is in torr (760 torr = 1 atm), CO₂\'s in atm.',
      ],
    },
  ],
}
