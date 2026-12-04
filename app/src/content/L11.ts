// Learn content for L11. Owned by the L11 content agent. Markdown + KaTeX; cite slides via `slides`.
import type { Lecture } from '../types'

const r = String.raw

export const lecture: Lecture = {
  id: 'L11',
  title: 'Intermolecular Forces & Liquids',
  summary:
    'Why substances are gases, liquids or solids: kinetic energy versus intermolecular forces (IMFs). The four IMF types (dipole–dipole, hydrogen bonds, London dispersion, ion–dipole and ion–induced dipole), how size, polarizability and shape change them, and how to rank boiling points. Then the properties that IMFs control (compressibility, diffusion, surface tension, wetting, surfactants, viscosity, solubility), evaporation and the kinetic-energy distribution, and the dynamic equilibria of vaporization, melting and sublimation.',
  sections: [
    // ───────────────────────────── 1 ─────────────────────────────
    {
      id: 'states-and-imf',
      title: 'States of matter: kinetic energy vs intermolecular forces',
      slides: [1, 2, 3, 4, 5, 9, 10],
      md: r`
**Gases, liquids and solids** (s2)

| State | Keeps its volume? | Keeps its shape? | Packing | Intermolecular attractions |
|---|---|---|---|---|
| Gas | no (expands to fill the container) | no | far apart | weakest |
| Liquid | **yes** | no | close, but molecules move past each other | intermediate |
| Solid | **yes** | **yes** | closest, fixed positions | strongest |

**What decides the state?** (s3) Two things compete:
- **Average kinetic energy** of the particles, which pulls them apart. $KE_{avg} \propto T$.
- **Intermolecular forces (IMFs)**, the energy of attraction between particles, which holds them together.

So the physical properties of gases, liquids and solids depend on **how tightly the molecules are packed** and **how strongly they attract each other**.

**Changing state** (s4)
- Gas → liquid or solid: the molecules must get **closer together**, so **cool or compress**.
- Liquid or solid → gas: the molecules must move **farther apart**, so **heat or reduce the pressure**.
- As $T$ falls, $KE$ falls; at a certain $T$ the molecules no longer have enough energy to break away from each other's attraction, and the gas condenses.

**Intramolecular vs intermolecular** (s5)

| | Intramolecular force | Intermolecular force |
|---|---|---|
| What | covalent bond **within** a molecule | attraction **between** molecules |
| Strength | strong | weak |
| HCl example | $\Delta H_{bond}$(H–Cl) = **431 kJ/mol** | $\Delta H_{vap}$(HCl) = **16 kJ/mol** |

*Worked*: for HCl, the energy to boil it (pull molecules apart) is 16 kJ/mol, while breaking the H–Cl bond takes 431 kJ/mol. $16/431 \approx 0.037$, so the IMF is only about **4%** of the covalent bond.

**What IMFs are responsible for** (s9)
- When a substance **melts or boils, IMFs are broken, not covalent bonds**.
- IMFs cause the **non-ideal behaviour of gases**, the **existence of liquids and solids** (condensed states), and **bulk properties**: boiling and melting points reflect the strength of the IMFs.

**The important types of IMF** (s10)
1. **Dipole–dipole** forces, with **hydrogen bonds** as a special (very strong) case.
2. **London dispersion** forces.
3. **Ion–dipole** forces, with **ion–induced dipole** forces as a related case.
`,
      essentials: [
        'State = **kinetic energy (∝ T, pulls apart)** vs **intermolecular attraction (holds together)**.',
        'Gas: keeps nothing. Liquid: keeps volume, not shape. Solid: keeps volume and shape.',
        '**Intra**molecular = covalent bond (strong, HCl 431 kJ/mol). **Inter**molecular = between molecules (weak, ΔH_vap HCl 16 kJ/mol).',
        'Melting and boiling break **IMFs, not covalent bonds**. Higher bp/mp ⇒ stronger IMFs.',
        'To liquefy a gas: **cool or compress**. To vaporise: **heat or lower the pressure**.',
      ],
      traps: [
        'Boiling water does NOT break O–H bonds: the H₂O molecules stay intact; only the attractions between them are overcome.',
        'Do not mix up the two HCl numbers: 431 kJ/mol is the H–Cl bond, 16 kJ/mol is vaporisation (IMFs).',
        '"Inter" = between (like international); "intra" = within.',
      ],
    },

    // ───────────────────────────── 2 ─────────────────────────────
    {
      id: 'dipole-dipole',
      title: 'Polar molecules and dipole–dipole attractions',
      slides: [6, 7, 8, 11, 12, 13],
      md: r`
**Electronegativity (EN)** (s6): a measure of how strongly an atom in a covalent bond attracts the bonding electrons. Values on the slide's table (same scale as L8):

| H | C | N | O | F | P | S | Cl | Br | I |
|---|---|---|---|---|---|---|---|---|---|
| 2.1 | 2.5 | 3.1 | 3.5 | 4.1 | 2.1 | 2.4 | 2.9 | 2.8 | 2.2 |

**Bond dipoles** (s7): two atoms with different EN share electrons unequally, so electron density is uneven and builds up around the more electronegative atom. Show it with **δ notation**: in H–F, H is δ+ and F is δ−. (ΔEN = 4.1 − 2.1 = 2.0, very polar.)

**Net (molecular) dipoles** (s8)
- **Symmetrical** molecules are **nonpolar** even if they have polar bonds, because the bond dipoles cancel (CO₂, CCl₄, BF₃).
- **Asymmetrical** molecules are **polar**: the bond dipoles do not cancel, so the molecule has a **permanent net dipole** (H₂O, NH₃, HCl, CH₂Cl₂).
- Molecular dipoles make molecules interact; the closer the molecules, the stronger the interaction.

To decide polar or nonpolar use the L10 procedure: Lewis structure → VSEPR shape → bond dipoles → do they cancel?

**Dipole–dipole attractions** (s11–s13)
- Occur **only between polar molecules** (molecules that have a dipole moment), and only when the molecules are close together.
- Polar molecules tend to **line up** their partial charges, δ+ next to δ−.
- In a liquid the molecules **tumble**, so there is a mixture of attractions and repulsions, but the **attractions win**: a **net attraction** (s12).
- Strength: about **1% of a covalent bond** (s12–s13; the summary on s33 says 1–5%). Mid-range among IMFs.
- Falls off quickly with distance, as $1/d^3$ ($d$ = distance between the dipoles).
- **Bigger dipole moment (more polar) → stronger dipole–dipole force.**

*Worked*: HCl vs HBr. ΔEN(H–Cl) = 2.9 − 2.1 = 0.8 and ΔEN(H–Br) = 2.8 − 2.1 = 0.7, so HCl is the more polar and has the stronger dipole–dipole attraction. Yet HBr boils higher (about −67 °C vs −85 °C, read from the s16 graph) because HBr is bigger and has stronger **London** forces. Dipole–dipole strength alone does not settle a boiling-point comparison.
`,
      essentials: [
        'δ+ / δ− sit on the less / more electronegative atom. EN (slide scale): **F 4.1 > O 3.5 > N 3.1 > Cl 2.9 > Br 2.8 > C 2.5 > I 2.2, H 2.1**.',
        'Symmetrical molecule ⇒ bond dipoles cancel ⇒ **nonpolar** (CO₂, CCl₄). Asymmetrical ⇒ **polar**, permanent dipole.',
        'Dipole–dipole: **only between polar molecules**; δ+ lines up with δ−; net attraction even while tumbling.',
        'About **1% (1–5%) of a covalent bond**; falls as **1/d³**; stronger with a **bigger dipole moment**.',
      ],
      formulas: [
        {
          name: 'Distance dependence of dipole–dipole attraction',
          tex: r`\text{dipole–dipole} \propto \frac{1}{d^{3}}`,
          where: 'd = distance between the dipoles (s13). Doubling d cuts the attraction to 1/8.',
        },
      ],
      traps: [
        'Polar bonds do not guarantee a polar molecule: CO₂ and CCl₄ have polar bonds but are nonpolar, so they have NO dipole–dipole forces.',
        'The more polar molecule does not always boil higher: HBr (less polar, bigger) boils above HCl.',
      ],
    },

    // ───────────────────────────── 3 ─────────────────────────────
    {
      id: 'hydrogen-bonds',
      title: 'Hydrogen bonds',
      slides: [14, 15, 16, 17],
      md: r`
**What it is** (s14): a **special, very strong dipole–dipole attraction**, about **40 kJ/mol** (s14), or **5–10% of a covalent bond** (s33).

**When it occurs**: between an **H atom bonded directly to O, N or F** in one molecule and a **lone pair on O, N or F** in a neighbouring molecule. Molecules must contain an **N–H, O–H or H–F** bond (s33).

**Why these three?** (s14)
- H–F, H–O and H–N bonds are **very polar** (ΔEN on the slide scale: 2.0, 1.4, 1.0): the bonding electrons sit close to X, giving large partial charges.
- H has **only one electron**, so δ+H is almost a **bare proton**.
- δ−X carries almost a full −1 charge, and F, O, N are **small**, so the charge density is high.
- The small δ+H can get **very close** to the negative end of a neighbour.

**Examples of H-bonds** (s15), drawn as **X–H···Y** (dotted = H-bond):

| Donor (H on N, O, F) | Acceptor (lone pair on N, O, F) | Drawn as |
|---|---|---|
| H₂O | H₂O | H–O–H ··· O(H)H |
| NH₃ | NH₃ | H₂N–H ··· NH₃ |
| H₂O | NH₃ | HO–H ··· NH₃ |
| NH₃ | H₂O | H₂N–H ··· OH₂ |
| H₂O | HF | HO–H ··· F–H |
| NH₃ | HF | H₂N–H ··· F–H |

**Evidence: boiling points of the hydrides** (s16). Down groups IVA–VIIA the boiling point normally **rises with molar mass** (bigger molecules, stronger London forces). Group IVA (CH₄ < SiH₄ < GeH₄) follows the rule. But **NH₃, H₂O and HF** (period 2) boil **far higher** than the trend predicts: extrapolating the period 3–5 lines gives H₂O about −80 °C, while it actually boils at 100 °C. The extra attraction is hydrogen bonding.

**Hydrogen bonds in water and ice** (s17)
- H-bonding gives strong attractions in liquid water.
- In **ice**, each water molecule is held by **four H-bonds in a tetrahedral arrangement**. This open network takes up more space than the liquid, which is why **water expands when it freezes** (ice is less dense and floats).

*Worked*: which of CH₄, CH₃F, CH₃OH and HF can H-bond with themselves? Look for H **on** O, N or F. CH₄: no. CH₃F: has F, but every H is on C, so **no** (only dipole–dipole). CH₃OH: O–H, **yes**. HF: H–F, **yes**.
`,
      essentials: [
        'H-bond = **X–H ··· Y** with X, Y = **N, O or F**. The H must be bonded **directly** to N, O or F.',
        'Strongest dipole–dipole: about **40 kJ/mol**, **5–10% of a covalent bond**.',
        'Why: very polar bond + H is almost a bare proton + small, high-charge-density N/O/F ⇒ very close approach.',
        '**NH₃, H₂O, HF boil far above the trend** of their group (s16 graph); group IVA hydrides (no H-bond) follow it.',
        'Ice: each H₂O makes **4 tetrahedral H-bonds** ⇒ open structure ⇒ **water expands on freezing**.',
      ],
      figures: ['l11-hbond-bp'],
      widgets: ['imf'],
      traps: [
        'CH₃F, CH₂O (formaldehyde) or CH₃OCH₃ have O or F but no H ON the O/F, so they cannot H-bond with themselves (they can still accept an H-bond from water; general knowledge).',
        'HCl does not H-bond: Cl is not one of N, O, F (it is too big, so its charge density is low). HCl has dipole–dipole + London.',
        'A hydrogen bond is an intermolecular attraction, NOT a covalent bond to hydrogen.',
      ],
    },

    // ───────────────────────────── 4 ─────────────────────────────
    {
      id: 'london-dispersion',
      title: 'London dispersion forces and polarizability',
      slides: [18, 19, 20, 21, 22, 24, 25],
      md: r`
**Mechanism** (s18–s19): even two **neutral, nonpolar** atoms (e.g. two He atoms) affect each other.
1. The nucleus of one atom attracts the electrons of its neighbour, and the electron clouds repel each other.
2. The electron cloud **distorts**: for an instant the electrons are on one side, giving a **temporary (instantaneous) dipole**.
3. This instantaneous dipole **induces** a dipole in the neighbouring atom or molecule.
4. The two dipoles attract: a **net attractive force**.

Also called **instantaneous dipole–induced dipole** attractions, **London forces** or **dispersion forces** (s20).

**Key facts** (s20)
- Act between **all** molecules: neutral or charged, nonpolar or polar. They are the **only** IMF in nonpolar substances.
- Very short range: decrease as $1/d^6$.
- Individually the **weakest** IMF, but they add up and **can lead to large net attractions** in big molecules (s34).

**What makes London forces stronger** (s21–s22)
1. **Polarizability**: how easily the electron cloud of an atom or molecule can be distorted.
2. **Molecular size**: more atoms, larger molar mass, more electrons.
3. **Molecular shape** (next section).

Larger molecules are **more polarizable**: more electrons, held less tightly (further from the nuclei), so the cloud distorts more easily and the partial charges are bigger. London forces **↑ as molar mass ↑** and **↑ as the electron-cloud volume ↑**.

**Data: bigger molecule, higher boiling point** (s24)

| Group 7A | bp (°C) | Group 8A | bp (°C) |
|---|---|---|---|
| F₂ | −188.1 | He | −268.6 |
| Cl₂ | −34.6 | Ne | −245.9 |
| Br₂ | 58.8 | Ar | −185.7 |
| I₂ | 184.4 | Kr | −152.3 |
| | | Xe | −107.1 |
| | | Rn | −61.8 |

**Number of atoms: the alkanes** (s25)

| Formula | bp at 1 atm (°C) | Formula | bp at 1 atm (°C) |
|---|---|---|---|
| CH₄ | −161.5 | C₅H₁₂ | 36.1 |
| C₂H₆ | −88.6 | C₆H₁₄ | 68.7 |
| C₃H₈ | −42.1 | ⋮ | ⋮ |
| C₄H₁₀ | −0.5 | C₂₂H₄₆ | 327 |

*Worked*: why is Br₂ a liquid at room temperature (25 °C) but Cl₂ a gas? Both are nonpolar, so only London forces act. Br₂ (35 electrons per atom, larger cloud) is more polarizable than Cl₂, so its London forces are stronger and its bp (58.8 °C) is above room temperature, while Cl₂ boils at −34.6 °C.
`,
      essentials: [
        'London = **instantaneous dipole – induced dipole**. Present in **every** substance; the only IMF in nonpolar ones.',
        'Falls as **1/d⁶**. Weakest per contact, but large molecules add up to big attractions.',
        'Stronger with **polarizability**, **size** (more atoms, more electrons, higher molar mass) and **elongated shape**.',
        'Data to quote: F₂ −188.1 < Cl₂ −34.6 < Br₂ 58.8 < I₂ 184.4 °C; He −268.6 … Rn −61.8 °C; CH₄ −161.5 … C₆H₁₄ 68.7 °C.',
      ],
      formulas: [
        {
          name: 'Distance dependence of London forces',
          tex: r`\text{London} \propto \frac{1}{d^{6}}`,
          where: 'd = distance between molecules (s20). Doubling d cuts the attraction to 1/64, much steeper than dipole–dipole (1/d³).',
        },
      ],
      figures: ['l11-london'],
      widgets: ['imf'],
      traps: [
        'Do not say "nonpolar molecules have no IMFs": they all have London forces.',
        'Polar molecules have London forces too. Always list London in "all IMFs present" answers.',
        'Polarizability goes UP with size: a big, diffuse electron cloud (I₂, Rn) is easier to distort, not harder.',
      ],
    },

    // ───────────────────────────── 5 ─────────────────────────────
    {
      id: 'shape-effect',
      title: 'Molecular shape: contact area and London forces',
      slides: [26, 27, 28],
      md: r`
London forces act where the surfaces of two molecules touch, so **more surface area available for contact = stronger London forces** (s27).

**Longer chain, more contact sites** (s26): hexane C₆H₁₄ (bp **68.7 °C**) has many more H atoms along its chain (the * sites on the slide) where it can attract neighbours than propane C₃H₈ (bp **−42.1 °C**).

**Same formula, different shape** (s28): the two C₅H₁₂ isomers have the same molar mass (72 g/mol) and the same number of electrons, so only the **shape** differs.

| Isomer | Shape | Contact area | bp |
|---|---|---|---|
| neopentane, (CH₃)₄C | compact, nearly spherical | small | **9.5 °C** |
| *n*-pentane, CH₃CH₂CH₂CH₂CH₃ | long chain | large | **36.1 °C** |

Why (s27): in a **compact** molecule the H atoms are tucked in and cannot reach the H atoms of other molecules well; in a **less compact** (chain-like) molecule the H atoms have more chance to interact. **More compact → lower bp; less compact → higher bp.**

*Worked*: rank by boiling point: neopentane, *n*-pentane, *n*-hexane. All nonpolar, so London only. Hexane is biggest (C₆) → highest. Of the two C₅H₁₂ isomers the chain beats the sphere. **neopentane (9.5) < *n*-pentane (36.1) < *n*-hexane (68.7 °C).**
`,
      essentials: [
        '**More contact area → stronger London forces → higher bp.**',
        'Chain-like (less compact) molecules beat spherical (compact) ones of the **same formula**: *n*-pentane 36.1 °C > neopentane 9.5 °C.',
        'Ranking London forces: compare **size/molar mass first**, then **shape** for isomers.',
      ],
      widgets: ['imf'],
      traps: [
        'Isomers have the same molar mass, so "heavier boils higher" cannot separate them: use shape.',
        'Branching makes a molecule more compact, so a branched isomer boils LOWER than the straight chain.',
      ],
    },

    // ───────────────────────────── 6 ─────────────────────────────
    {
      id: 'ion-dipole',
      title: 'Ion–dipole and ion–induced dipole attractions',
      slides: [30, 31, 32],
      md: r`
**Ion–dipole** (s30): the attraction between an **ion** and the **oppositely charged end of a polar molecule**. It can be **quite strong**, because the ion carries a **full** charge (not a partial one). It is the **strongest** of the intermolecular attractions (s34).

How water arranges itself around ions (s30):
- (a) **Cation** (e.g. Na⁺): water molecules point their **negative ends (δ− O)** at it.
- (b) **Anion** (e.g. Cl⁻): water molecules point their **positive ends (δ+ H)** at it.

**Hydrates** (s31): in **AlCl₃·6H₂O**, the Al³⁺ ion attracts the δ− oxygen of six water molecules. Ion–dipole attractions hold the water to the metal ion; the six O atoms sit at the **vertices of an octahedron** around Al³⁺.

**Ion–induced dipole** (s32): an ion **induces** a dipole in a neighbouring (often nonpolar) molecule and then attracts it.
- Strength depends on the **ion's charge** **and** the **polarizability of the neighbour**.
- Can be quite strong because the ion's charge **does not flicker on and off** like the instantaneous dipoles of ordinary London forces.
- Example (s32): **I⁻ and benzene**.

*Worked*: Na⁺ in water vs Na⁺ in benzene. Water is polar → **ion–dipole** (O end towards Na⁺). Benzene is nonpolar → only **ion–induced dipole**, which is weaker. (This is one reason salts dissolve in water but not in benzene; general knowledge.)

*Worked*: which holds its water molecules more strongly, Na⁺ or Al³⁺? Al³⁺, because its charge is higher (+3 vs +1), and ion–dipole strength grows with the ion charge. (Its smaller size also helps; general knowledge.)
`,
      essentials: [
        '**Ion–dipole**: ion + polar molecule. **Strongest IMF** (full charge on the ion).',
        'Cation ← δ− end (O of water). Anion ← δ+ end (H of water).',
        'AlCl₃·6H₂O: six H₂O around Al³⁺ at the **corners of an octahedron**, held by ion–dipole forces.',
        '**Ion–induced dipole**: ion + nonpolar molecule (I⁻ + benzene); depends on **ion charge** and **neighbour polarizability**; stronger than London because the ion\'s charge does not flicker.',
      ],
      traps: [
        'Ion–dipole needs an ION and a POLAR molecule. Ion + nonpolar molecule is ion–INDUCED dipole.',
        'Around a cation, water points O (δ−) inward, not H.',
        'An ionic bond inside a crystal (e.g. NaCl) is not an "intermolecular force"; ion–dipole is the attraction between a dissolved ion and solvent molecules.',
      ],
    },

    // ───────────────────────────── 7 ─────────────────────────────
    {
      id: 'imf-ranking',
      title: 'Identify the forces and rank boiling points',
      slides: [23, 29, 33, 34, 35, 36],
      md: r`
**Summary of the forces** (s33–s35)

| Force | Between | Strength (s33–s35) | Distance |
|---|---|---|---|
| Ion–dipole | ion + polar molecule | **strongest** | |
| Hydrogen bond | molecules with N–H, O–H, H–F | 5–10% of a covalent bond (~40 kJ/mol) | |
| Dipole–dipole | polar molecules (permanent dipoles) | 1–5% of a covalent bond, mid-range | $1/d^3$ |
| London dispersion | **all** substances | weakest per contact, but can add up to large attractions | $1/d^6$ |
| Ion–induced dipole | ion + polarizable (nonpolar) molecule | depends on ion charge and polarizability | |

**Strength order used for predictions** (s35): **ion–dipole > hydrogen bonding > dipole–dipole > London**. Larger, longer, heavier molecules have stronger IMFs; smaller, more compact, lighter molecules have weaker IMFs.

**Procedure: which IMFs are present?**
1. **Ions present?** Ion + polar molecule → ion–dipole. Ion + nonpolar molecule → ion–induced dipole.
2. **Polar molecule?** (VSEPR shape + EN.) If no → **London only**.
3. **H bonded directly to N, O or F?** If yes → **H-bonding + dipole–dipole + London**. If no → **dipole–dipole + London**.
4. **London is always present.**

**Procedure: rank boiling points**
1. Find the **strongest** IMF in each substance.
2. If the molecules are of **similar size**, the one with the stronger IMF type boils higher.
3. If the IMF type is the **same**, compare **size** (molar mass, number of electrons/atoms): bigger → higher bp.
4. Same formula (isomers)? Compare **shape**: chain > compact.
5. Watch for **size beating type**: a much bigger nonpolar molecule can out-boil a small polar one.

**Your Turn (s23)**: all IMFs in ethanol, CH₃CH₂OH. It has an O–H (H-bonding), it is polar (dipole–dipole) and, like everything, has London forces. **Answer B: H-bonding, dipole–dipole, London.**

**Your Turn (s29)**: higher bp, Cl₂ or HCl; F₂ or HF?
- Cl₂ vs HCl: HCl is polar (dipole–dipole), but Cl₂ (71 g/mol, 34 electrons) is much bigger than HCl (36.5 g/mol, 18 electrons), so its London forces win: Cl₂ −34.6 °C (s24) vs HCl about −85 °C (s16 graph). **Cl₂.**
- F₂ vs HF: HF hydrogen-bonds. HF about +20 °C (s16 graph) vs F₂ −188.1 °C (s24). **HF.**
- **Answer D: Cl₂; HF.**

**Learning Check (s36)**: identify the IMFs in H₂S, CH₃OH, CBr₄ and Ne and rank by boiling point.
- H₂S: bent, polar → **dipole–dipole** (+ London).
- CH₃OH: O–H → **hydrogen bonding** (+ dipole–dipole + London).
- CBr₄: tetrahedral, symmetric → nonpolar → **London**, MM = 331.6.
- Ne: atom → **London**, MM = 20.2.
- Slide answer, ranking by force type then by molar mass: **CH₃OH > H₂S > CBr₄ > Ne** (so in increasing order Ne < CBr₄ < H₂S < CH₃OH).

*Reality check (general knowledge, not on the slides)*: CBr₄ actually boils at about 190 °C, far above CH₃OH (65 °C) and H₂S (−60 °C), because its 146 electrons make its London forces enormous: a case of size beating type, like Cl₂ vs HCl on s29. In the exam, give the slide's ranking for this exact question, and mention the size effect if you are asked to justify.

*Extra worked*: rank HF, HCl, HBr, HI by bp. HF hydrogen-bonds → highest (about +20 °C). The rest are dipole–dipole + London, and London grows with size: HCl (−85) < HBr (−67) < HI (−35 °C) (s16 graph). **HCl < HBr < HI < HF.**
`,
      essentials: [
        'Strength order (s35): **ion–dipole > H-bond > dipole–dipole > London**.',
        '"All IMFs present": London **always**; + dipole–dipole if polar; + H-bonding if H is on N/O/F; + ion–dipole if ions meet polar molecules.',
        'Rank bp: strongest IMF type first (similar sizes), then **size/molar mass**, then **shape**.',
        'Size can beat type: **Cl₂ (−34.6 °C) > HCl (≈ −85 °C)** even though only HCl is polar.',
        'Slide answers: s23 **B** (ethanol: H-bond, dipole–dipole, London); s29 **D** (Cl₂; HF); s36 **CH₃OH > H₂S > CBr₄ > Ne**.',
      ],
      figures: ['l11-imf-decision'],
      widgets: ['imf'],
      traps: [
        'A substance that H-bonds also has dipole–dipole and London forces: list all three (s23 answer B, not A or E).',
        '"Increasing" order means lowest first. The s36 slide writes its answer with ">" (decreasing); flip it if asked for increasing.',
        'Do not apply "H-bond always wins" blindly when the molecules differ hugely in size (Cl₂ > HCl; real CBr₄ > CH₃OH).',
      ],
    },

    // ───────────────────────────── 8 ─────────────────────────────
    {
      id: 'packing-properties',
      title: 'Compressibility, shape retention and diffusion',
      slides: [37, 38, 39, 40],
      md: r`
Some physical properties depend mainly on **how tightly the molecules pack**, which in turn depends on the IMFs.

**Compressibility** (s37): the ability of a substance to be forced into a smaller volume.
- **Gases** are highly compressible: molecules far apart, weak IMFs.
- **Liquids and solids** are nearly incompressible: molecules very close together, stronger IMFs.

**Retention of volume and shape** (s38)
- **Solids** keep volume **and** shape: strongest attractions, molecules closest.
- **Liquids** keep volume but **not** shape: intermediate attractions.
- **Gases** keep **nothing**: weakest attractions, molecules farthest apart.

**Diffusion** (s39–s40): the spontaneous intermingling of one substance's molecules with another's until they are spread uniformly.

| Phase | Why | Diffusion |
|---|---|---|
| Gas | molecules travel long distances between collisions | **rapid** |
| Liquid | molecules close together, many collisions, slow to move from place to place | **slow** |
| Solid | molecules locked in place | **essentially none at room T**, increases at high T |

*Worked*: why does the smell of perfume cross a room in minutes, while a drop of dye in still water takes hours to spread? In air (a gas) the molecules travel far between collisions; in water (a liquid) every molecule collides with neighbours constantly, so it diffuses much more slowly.
`,
      essentials: [
        'Gases: compressible, keep nothing, diffuse fast. Liquids: nearly incompressible, keep volume, diffuse slowly. Solids: incompressible, keep volume and shape, almost no diffusion at room T.',
        'All three trends come from **packing + IMF strength**.',
      ],
      traps: [
        'Diffusion in solids is not exactly zero: it becomes noticeable at high temperature (s40).',
      ],
    },

    // ───────────────────────────── 9 ─────────────────────────────
    {
      id: 'surface-tension-wetting',
      title: 'Surface tension, wetting and surfactants',
      slides: [41, 42, 43, 44, 45, 46],
      md: r`
**Why surface tension exists** (s41): inside the liquid a molecule is pulled **equally in all directions** by its neighbours. A molecule **at the surface** has neighbours only **beside and below** it, so it has fewer attractions and is pulled inward.

**Definition** (s42)
- Surface molecules have **higher potential energy** than those in the bulk, so a liquid tends to take the **shape that minimizes its surface area** (drops are round).
- **Surface tension** = the **energy required to expand or increase the surface by a unit area**.

**Surface tension and IMFs** (s43): liquids with **strong IMFs** have **high surface tension**. **Surface tension ↑ as IMF ↑.**
- Water can be piled **above the rim** of a glass: the surface acts like a **skin** that resists expansion and pushes back, giving a rounded surface. Water striders can stand on it.
- Water **beads** on a freshly waxed car (s41–s42): wax is nonpolar, water is polar, so water pulls itself into beads to **maximize its own attractions**.

**Wetting** (s44–s45): the ability of a liquid to spread across a surface as a thin film.
- Happens only if the **liquid–surface attraction is about as strong as the attractions within the liquid**. The more similar the attractive forces, the better the wetting.
- Water **wets clean glass**: it forms **H-bonds to the SiO₂ surface**.
- Water does **not** wet **greasy glass**: grease interacts with water only by **London forces**, so the water forms beads.

**Surfactants** (s45–s46): added to detergents to **lower the surface tension of water**, so water can reach the surface to be cleaned.
- Molecules with **both polar and nonpolar parts**: a **long hydrocarbon chain** with a **polar (ionic) end**. The slide shows a carboxylate soap (R–COO⁻ Na⁺) and an alkyl sulfate detergent (R–O–SO₃⁻ Na⁺).
- The **nonpolar end interacts with grease**; the **polar end interacts with water**. This **increases the solubility of grease in water**.
- The slide calls the polar part the "polar tail"; many books call it the "head" (general knowledge). Either way: chain = nonpolar, charged end = polar.
`,
      essentials: [
        'Surface molecules have fewer neighbours ⇒ **higher potential energy** ⇒ liquid **minimizes surface area**.',
        '**Surface tension = energy needed to increase the surface by unit area**; it **↑ as IMF ↑**.',
        '**Wetting** needs liquid–surface attraction ≈ liquid–liquid attraction. Water wets clean glass (H-bonds to SiO₂), beads on grease or wax.',
        '**Surfactant** = long nonpolar chain + polar/ionic end. Chain grabs grease, polar end grabs water ⇒ grease dissolves; also **lowers water\'s surface tension**.',
      ],
      figures: ['l11-surface-tension'],
      traps: [
        'Surfactants LOWER surface tension; they do not raise it.',
        'Beading means poor wetting: the liquid\'s own attractions beat its attraction to the surface.',
      ],
    },

    // ───────────────────────────── 10 ─────────────────────────────
    {
      id: 'viscosity-solubility',
      title: 'Viscosity and solubility',
      slides: [47, 48, 49, 50, 51, 52],
      md: r`
**Viscosity** (s47–s48): a fluid's **resistance to flow** (or to changing form), also called **internal friction**.
- Depends on **intermolecular attractions** and **molecular shape**: larger molecules collide and interact (tangle) more often, which impedes flow.
- **Viscosity ↓ when temperature ↑** (molecules have more KE to overcome the attractions).
- **For molecules of the same size, viscosity ↑ as IMF strength ↑.**
- Liquids are the familiar case (molasses is more viscous than water), but **gases** have viscosity too (they respond almost instantly to forces), and **solids** such as rocks respond very slowly to forces that change their shape.

**Acetone vs ethylene glycol** (s49): both polar. Acetone, (CH₃)₂C=O, has dipole–dipole + London. Ethylene glycol, HO–CH₂–CH₂–OH, has **hydrogen bonding** (two O–H groups) + dipole–dipole + London. **Ethylene glycol is more viscous.**

**Your Turn (s50)**: which is more viscous in each pair?
- CH₃CH₂CH₂CH₂OH vs CH₃CH₂CH₂CHO: similar size; the alcohol has O–H (H-bonding), the aldehyde only dipole–dipole. **Butanol.**
- C₆H₁₄ vs C₁₂H₂₆: both nonpolar; the longer chain has stronger London forces and tangles more. **C₁₂H₂₆.**
- NH₃(l) vs PH₃(l): NH₃ H-bonds (N–H); PH₃ cannot (P is not N, O, F). **NH₃.**
- **Answer B: CH₃CH₂CH₂CH₂OH; C₁₂H₂₆; NH₃(l).**

**Solubility** (s51): **"like dissolves like"**.
- Polar substances dissolve in polar solvents; nonpolar substances dissolve in nonpolar solvents.
- Similar polarity → the molecules can interact with each other → they mix. Different polarity → they do not interact and just move past each other.
- **Surfactants**, having both polar and nonpolar parts, are used to **increase solubility**.

**Your Turn (s52)**: which are not expected to be soluble in water? HF (polar, H-bonds with water) dissolves; CH₃OH (O–H, H-bonds with water) dissolves; **CH₄** is nonpolar (London only) and does not. **Answer B: CH₄.**
`,
      essentials: [
        'Viscosity = resistance to flow (internal friction). **↑ with IMF strength**, **↑ with molecular size/length**, **↓ as T ↑**.',
        'H-bonding liquids are viscous: ethylene glycol > acetone; butanol > butanal; NH₃ > PH₃.',
        '**Like dissolves like**: polar ↔ polar, nonpolar ↔ nonpolar. Surfactants increase solubility.',
        'Slide answers: s50 **B**; s52 **B (CH₄)**.',
      ],
      traps: [
        'Viscosity falls when you heat a liquid (warm honey flows more easily).',
        'PH₃ does not H-bond: P is not N, O or F (and the P–H bond has ΔEN = 0 on the slide scale).',
        'CH₃OH dissolves in water because of its O–H group even though it also has a CH₃ part.',
      ],
    },

    // ───────────────────────────── 11 ─────────────────────────────
    {
      id: 'phase-changes-evaporation',
      title: 'Phase changes and the rate of evaporation',
      slides: [53, 54, 55, 56, 57],
      md: r`
**Phase changes** (s53–s54) are changes of physical state; they come from the motion of the molecules as the temperature changes.

| Change | Name | Energy | Example (slides) |
|---|---|---|---|
| liquid → gas | **evaporation** (vaporization) | **endothermic** (needs heat) | heating water gives steam |
| gas → liquid | **condensation** | **exothermic** | dew: water vapour condensing on cooler ground |
| solid → gas | **sublimation** | **endothermic** | ice cubes left long in a freezer disappear |
| solid → liquid | melting (fusion) | endothermic | |
| liquid → solid | freezing | exothermic | |
| gas → solid | deposition | exothermic | |

(Melting, freezing and deposition are general knowledge here; s61 covers melting. Breaking attractions always costs energy; forming them releases it.)

**Rate of evaporation depends on** (s55): **temperature**, **surface area**, and **strength of the IMFs**.

**The kinetic-energy distribution** (s55): at any temperature the molecules have a spread of kinetic energies. Only molecules with KE above a **minimum escape KE** (much larger than the average) can break free from the surface.
- The escaping molecules have **larger than average KE**.
- When they leave, the **average KE of the molecules left behind falls**, so the **liquid's temperature falls** (evaporative cooling).

**Effect of temperature** (s56): for a given liquid, the **rate of evaporation per unit surface area increases as T increases**. At higher T the curve flattens and shifts right, so the **fraction of molecules with KE above the escape energy is larger**.

**Effect of IMFs** (s57): compare liquids A and B at the same T.
- A: **smaller IMFs** → lower KE needed to escape → bigger shaded fraction → **A evaporates faster**.
- B: **larger IMFs** → higher KE needed to escape → smaller fraction → **B evaporates slower**.

*Worked*: why does sweating cool you? The fastest water molecules on the skin evaporate; the remaining liquid has a lower average KE, so it is cooler and takes heat from the skin. (Example is general knowledge; the principle is s55.)
`,
      essentials: [
        'Evaporation and sublimation are **endothermic**; condensation is **exothermic**.',
        'Evaporation rate depends on **T, surface area, IMF strength**.',
        'Only molecules with KE **above the escape energy** leave ⇒ remaining liquid has lower average KE ⇒ **it cools**.',
        'Higher T ⇒ larger fraction above the escape KE ⇒ faster evaporation **per unit area**.',
        'Weaker IMFs ⇒ lower escape KE ⇒ faster evaporation (liquid A on s57).',
      ],
      figures: ['l11-ke-distribution'],
      widgets: ['vapor-eq'],
      traps: [
        'Raising T does not lower the escape energy; it shifts the KE distribution so more molecules exceed it.',
        'A larger surface area increases the total evaporation rate, but not the rate per unit area (that depends on T and IMFs).',
        'Evaporation cools the liquid left behind: the escaping molecules are the high-KE ones.',
      ],
    },

    // ───────────────────────────── 12 ─────────────────────────────
    {
      id: 'dynamic-equilibrium',
      title: 'Dynamic equilibrium: vaporization, melting and sublimation',
      slides: [58, 59, 60, 61, 62],
      md: r`
**Changes of state involve equilibria** (s58):

$$\text{condensed phase} \;\rightleftharpoons\; \text{separated phase}$$

- IMFs must be overcome to separate the particles, while the separated particles are **simultaneously attracted** back to one another, so both directions happen at once.
- The **fraction of molecules in the condensed state is higher when the IMFs are stronger**.

**Liquid ⇌ vapour in a closed container**
1. **Before equilibrium** (s59): liquid is placed in an empty container and **begins to evaporate**. Once in the gas phase, molecules can **condense** by striking the liquid surface and giving up some kinetic energy. At first evaporation is faster than condensation, so the amount of vapour grows.
2. As vapour builds up, more molecules strike the surface, so the **condensation rate rises** while the evaporation rate stays the same (fixed T).
3. **At equilibrium** (s60): **rate of evaporation = rate of condensation**. Both processes keep going (dynamic), but the amount of liquid and vapour no longer changes.
- This can only happen where the vapour molecules are **constrained to stay close to the liquid surface**, i.e. a **closed** container. In an open container the vapour escapes and the liquid eventually evaporates completely.

**Melting equilibrium** (s61): at the **melting point** solid begins to turn into liquid as heat is added. A **dynamic equilibrium** exists between solid and liquid: **melting and freezing occur at the same rate**, as long as **no heat is added to or removed from** the mixture (ice + water at 0 °C stays ice + water).

**Sublimation equilibrium** (s62): molecules **sublime** (leave the solid) and **condense back onto the crystal** at the **same rate**.

The pressure of the vapour at liquid ⇌ vapour equilibrium is the **vapour pressure** (general bridge to L12, which covers vapour pressure, boiling and phase diagrams).

*Worked*: a sealed flask of water at 25 °C has been standing for a day. Is evaporation still happening? **Yes**: evaporation and condensation both continue at equal rates. Nothing changes macroscopically, which is what "dynamic" equilibrium means.
`,
      essentials: [
        'Condensed phase ⇌ separated phase. **Stronger IMFs ⇒ larger fraction condensed.**',
        'Closed container: evaporation starts, condensation catches up; **equilibrium when rate(evap) = rate(cond)**; both continue (**dynamic**).',
        'Needs the vapour to stay near the surface (**closed** system).',
        'Melting point: **melting rate = freezing rate** while no heat is added or removed. Sublimation: **subliming rate = condensing (deposition) rate**.',
      ],
      widgets: ['vapor-eq'],
      traps: [
        'At equilibrium the processes have NOT stopped: they run at equal rates.',
        'An open beaker never reaches liquid–vapour equilibrium; the vapour escapes.',
        'Before equilibrium, the evaporation rate stays constant (at fixed T); it is the condensation rate that rises.',
      ],
    },
  ],
}
