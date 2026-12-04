// Rangkuman (cram sheet) part for L12.
import type { CramPart } from '../rangkuman'

const r = String.raw

export const part: CramPart = {
  lecture: 'L12',
  title: 'Solids',
  blocks: [
    {
      title: 'Unit cells: counting and edge ↔ radius',
      figure: 'l12-cubic-cells',
      md: r`
- **Crystalline** = regular repeating pattern; **unit cell** = smallest repeating unit; **lattice** = its 3-D repeat. **Amorphous** (glass) = disordered, "supercooled liquid", ragged edges.
- **Site fractions:** body **1**, face **½**, edge **¼**, corner **⅛**. A cube has 8 corners, 12 edges, 6 faces, 1 centre.

| Cell | Atoms/cell | Touch along | Relation |
|---|---|---|---|
| Simple cubic | $8\cdot\frac18 = 1$ | edge | $a = 2r$ |
| BCC | $1 + 1 = 2$ | body diagonal $\sqrt3\,a$ | $a = 4r/\sqrt3$ |
| FCC | $1 + 3 = 4$ | face diagonal $\sqrt2\,a$ | $a = 2\sqrt2\,r$ |

- **Close packing:** 6 neighbours in a layer; 3rd layer over the 1st → ABA (hcp); over the holes → ABC (ccp = FCC). hcp/ccp names are general knowledge.

**Traps:** FCC atoms do not touch along the edge (a ≠ 2r). Edge = ¼, not ½.
`,
    },
    {
      title: 'Ionic lattices',
      figure: 'l12-site-sharing',
      md: r`
Cations next to anions → maximum attraction, minimum repulsion.

| Solid | Arrangement | Count per cell | Ratio |
|---|---|---|---|
| NaCl (rock salt) | Cl⁻ FCC; Na⁺ in all octahedral holes (12 edges + body) | Na⁺ $12\cdot\frac14 + 1 = 4$; Cl⁻ $8\cdot\frac18 + 6\cdot\frac12 = 4$ | 4 : 4 |
| CsCl | Cs⁺ at corners, Cl⁻ at the centre | 1 and 1 | 1 : 1 |
| ZnS | S²⁻ FCC, 4 Zn²⁺ inside | 4 and 4 | 4 : 4 |
| CaF₂ | Ca²⁺ FCC, 8 F⁻ inside | 4 and 8 | 4 : 8 |

- Check: the count must match the formula and the charges.
- Structure depends on **ion size**, **stoichiometry** and the material.

**Traps:** NaCl has **4** of each per cell (slide 13's "6" is the number of neighbours). CsCl is not BCC (two different ions; general knowledge).
`,
    },
    {
      title: 'Bragg, radius and density',
      figure: 'l12-bragg',
      md: r`
- **Bragg:** $n\lambda = 2d\sin\theta$, so $d = \dfrac{n\lambda}{2\sin\theta}$. θ is measured from the **plane**; first order means n = 1.
- **Radius from a:** FCC $r = \dfrac{a}{2\sqrt2}$; BCC $r = \dfrac{\sqrt3\,a}{4}$; SC $r = \dfrac a2$.
- **Density** (general knowledge): $\rho = \dfrac{Z\,M}{N_A\,a^3}$, with $a$ in **cm**. Z = 1 / 2 / 4 (SC / BCC / FCC, NaCl type = 4).
- Units: 1 Å = 100 pm = 10⁻¹⁰ m = 10⁻⁸ cm.

| Slide | Data | Answer |
|---|---|---|
| s23 Cu | λ = 1.315 Å, θ = 50.5°, n = 1 | d = **0.852 Å** (slide's 2.83 Å = radians slip) |
| s25 Cu | FCC, a = 3.62 Å | r = **1.28 Å = 128 pm** |
| s26 Ag | FCC, a = 4.07 Å | r = **1.44 Å** (slide's 0.536 Å is wrong) |
| s30 Yb | FCC, r = 175 pm | a = 4r/√2 = **495 pm** (A) |
| s28 KCl | rock salt, λ = 154 pm, θ = 6.97°, d = a | a = 634.5 pm → ρ = **1.94 g/cm³** |

**Traps:** calculator in **DEG**; don't drop the 2 in 2d sin θ; cube $a$ only after converting it to cm.
`,
    },
    {
      title: 'Four kinds of crystal',
      md: r`
| Type | Particles | Held by | Tell-tale properties |
|---|---|---|---|
| **Ionic** | ions | ion–ion attraction | hard, brittle, high m.p.; conducts only **molten/dissolved** |
| **Covalent network** | atoms | covalent bonds in all directions | **very** hard, **very** high m.p.; diamond, SiO₂, SiC |
| **Metallic** | cations in an e⁻ cloud | metallic bonding | conducts heat and electricity, luster, malleable |
| **Molecular** | molecules | London, dipole–dipole, H-bond | soft, pulverises, low m.p., non-conductor |

- s35: pulverises + non-conductor → **molecular**; conducts molten/dissolved → **ionic**; shiny, malleable, conductive → **metallic**.
- s36: molecular crystals have every listed force **except electrostatic (ionic) forces → B**.
- Metal luster: loosely held e⁻ vibrate and re-emit light of the same frequency.

**Traps:** ionic solids do not conduct as solids. SiO₂ is a network solid, not molecular.
`,
    },
    {
      title: 'Boiling point, heating curves and phase-change heat',
      figure: 'l12-heating-curve',
      md: r`
- **Solids have a vapor pressure** (vapor in equilibrium with the solid).
- **b.p.** = T where the vapor pressure equals the external pressure; **normal b.p.** at 1 atm. It rises with IMF strength and molar mass, and changes with external pressure (s40 → **D, all of these**).
- **H-bonding**: H₂O, HF and NH₃ boil far above the molar-mass trend of their groups (s39).
- **Heating curve:** sloped = one phase warming ($q = mc\Delta T$); flat = phase change at m.p./b.p. ($q = n\Delta H$). **Cooling curve:** supercooling dips below the f.p. first.
- ΔH_fus, ΔH_vap, ΔH_sub: per mole, **all increase with stronger IMFs**. ΔH_sub = ΔH_fus + ΔH_vap (general knowledge).
- **Le Chatelier:** liquid + heat ⇌ vapor; raise T → shift right (more vapor).

**s43 (10.00 g ice, −10 → 50 °C):** 210.8 J + 3335 J + 2092 J = 5638 J ≈ **5643 J (B)** (c = 4.187 and M = 18.0 give exactly 5643 J). Use c(water) ≈ 4.18–4.19 J/g·K; the slide's "1.487" is a typo.

**Traps:** no mcΔT on a plateau; convert kJ → J; use the right c for each phase.
`,
    },
    {
      title: 'Phase diagrams',
      figure: 'l12-phase-water',
      md: r`
- **x = T, y = P.** Lines = two phases at equilibrium. **Triple point** = s + l + g. **Critical point** = end of the l–g line; above $T_C$ no liquid, only a **supercritical fluid** (liquid-like density, excellent solvent; $T_C$ rises with IMFs).
- Raise P at constant T → denser phase (usually the solid). Raise T at constant P → gas.

| | Water (torr) | CO₂ (atm) |
|---|---|---|
| Triple point | **0.01 °C, 4.58 torr** | **−57 °C, 5.2 atm** |
| s–l line | leans **left** (ice less dense) | leans **right** (typical) |
| At 1 atm | melts 0 °C, boils 100 °C | **sublimes −78 °C** |
| Critical point | 374 °C, 218 atm* | 31 °C, 73 atm* |

\*general knowledge, not on the slides.
- Water labels: AB = vapor pressure of ice, BD = vapor pressure of liquid, BC = melting line, B = triple point, D = critical point. Ice at −10 °C: 2.15 torr. Water boils at 78 °C at 330 torr.
- **Ice necklace (s50):** the string's pressure melts the ice under it (BC leans left), and the water refreezes above the string.
- **s53:** 89 °C, 760 mmHg → **liquid (B)**.

**Traps:** the triple point is not the normal m.p.; liquid CO₂ can't exist at 1 atm.
`,
    },
  ],
}
