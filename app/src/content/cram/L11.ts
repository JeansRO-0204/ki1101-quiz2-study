// Rangkuman (cram sheet) part for L11. Source of truth: knowledge/corpus.md (L11 slides).
import type { CramPart } from '../rangkuman'

const r = String.raw

export const part: CramPart = {
  lecture: 'L11',
  title: 'Intermolecular Forces & Liquids',
  blocks: [
    {
      title: 'Which IMFs are present?',
      figure: 'l11-imf-decision',
      md: r`
1. **Ions?** ion + polar molecule → **ion–dipole**; ion + nonpolar → **ion–induced dipole** (I⁻ + benzene).
2. **Polar molecule?** (VSEPR shape + EN; symmetric ⇒ dipoles cancel ⇒ nonpolar.) No → **London only**.
3. **H bonded directly to N, O or F?** Yes → **H-bond + dipole–dipole + London**. No → **dipole–dipole + London**.
4. **London is always there.** List it every time.

EN (slide scale): F 4.1, O 3.5, N 3.1, Cl 2.9, Br 2.8, C 2.5, S 2.4, I 2.2, H 2.1, P 2.1.

**Traps:** CH₃F, CH₃OCH₃, H₂CO have O/F but no H **on** it ⇒ no self H-bond. HCl, H₂S, PH₃ don't H-bond (Cl, S, P are not N/O/F). CO₂, CCl₄, CBr₄ have polar bonds but are nonpolar ⇒ London only.
`,
    },
    {
      title: 'Strength ladder and the numbers',
      md: r`
| Force | Between | Strength | Falls as |
|---|---|---|---|
| Ion–dipole | ion + polar molecule | **strongest** (full charge) | |
| H-bond | N–H, O–H, H–F ··· N/O/F | ~40 kJ/mol, 5–10% of covalent | |
| Dipole–dipole | polar molecules | ~1% (1–5%) of covalent | $1/d^3$ |
| London | **all** substances | weakest per contact, adds up | $1/d^6$ |
| Ion–induced dipole | ion + polarizable molecule | ∝ ion charge, polarizability | |

**s35 order:** ion–dipole > H-bond > dipole–dipole > London.

**Intra vs inter (s5):** H–Cl bond 431 kJ/mol vs ΔH_vap(HCl) 16 kJ/mol. Melting/boiling break **IMFs, not covalent bonds**.

**London grows with:** polarizability, size (more atoms, electrons, molar mass), elongated shape (more contact area).
`,
    },
    {
      title: 'Ranking boiling points',
      figure: 'l11-hbond-bp',
      md: r`
1. Strongest IMF type wins **if sizes are similar**.
2. Same type → **bigger / heavier** wins (London).
3. Isomers → **chain beats compact**.
4. **Size can beat type** if sizes differ a lot.

| Data (°C) | |
|---|---|
| Halogens (s24) | F₂ −188.1 < Cl₂ −34.6 < Br₂ 58.8 < I₂ 184.4 |
| Noble gases (s24) | He −268.6 < Ne −245.9 < Ar −185.7 < Kr −152.3 < Xe −107.1 < Rn −61.8 |
| Alkanes (s25) | CH₄ −161.5, C₂H₆ −88.6, C₃H₈ −42.1, C₄H₁₀ −0.5, C₅H₁₂ 36.1, C₆H₁₄ 68.7, C₂₂H₄₆ 327 |
| C₅H₁₂ isomers (s28) | neopentane 9.5 < *n*-pentane 36.1 |

H-bond anomaly (s16): NH₃, H₂O, HF boil far above their group trend; CH₄ → SiH₄ → GeH₄ follows it. Ice: 4 tetrahedral H-bonds per H₂O ⇒ open structure ⇒ water **expands** on freezing.

**Slide answers:** s23 ethanol → **B** (H-bond, dipole–dipole, London). s29 → **D** (Cl₂ > HCl by size; HF > F₂ by H-bond). s36 → **CH₃OH > H₂S > CBr₄ > Ne** (slide key; real CBr₄ boils ~190 °C, general knowledge).
`,
    },
    {
      title: 'Properties that track IMF strength',
      figure: 'l11-surface-tension',
      md: r`
| Property | Stronger IMF ⇒ | Other notes |
|---|---|---|
| bp, mp | **higher** | |
| Surface tension | **higher** | energy to increase surface by unit area; surface molecules have higher PE |
| Viscosity | **higher** | ↑ with size/length; **↓ as T ↑** |
| Evaporation rate | **lower** | ↑ with T and surface area |
| Compressibility | lower | gas ≫ liquid ≈ solid |
| Diffusion | slower | gas fast, liquid slow, solid ~none at room T |

- **Wetting:** liquid spreads only if liquid–surface attraction ≈ liquid–liquid attraction. Water wets clean glass (H-bonds to SiO₂); beads on grease/wax (London only).
- **Surfactant:** long nonpolar chain + polar/ionic end (soap RCOO⁻Na⁺, detergent ROSO₃⁻Na⁺). **Lowers** surface tension; chain holds grease, polar end holds water.
- **Solubility:** like dissolves like. s52: **CH₄** is the insoluble one (HF, CH₃OH H-bond with water).
- **Viscosity s50 → B:** butanol > butanal, C₁₂H₂₆ > C₆H₁₄, NH₃ > PH₃. s49: ethylene glycol > acetone.
`,
    },
    {
      title: 'Phase changes and evaporation',
      figure: 'l11-ke-distribution',
      md: r`
| Change | Name | ΔH |
|---|---|---|
| l → g | evaporation | endothermic |
| g → l | condensation (dew) | exothermic |
| s → g | sublimation (ice cubes shrinking in a freezer) | endothermic |
| s → l / l → s | melting / freezing | endo / exo |

- Evaporation rate depends on **T, surface area, IMF strength**.
- Only molecules with KE **above the escape KE** leave ⇒ remaining liquid has lower average KE ⇒ **cools**.
- **Higher T** ⇒ bigger fraction above escape KE ⇒ faster evaporation **per unit area** (s56).
- **Weaker IMF** ⇒ lower escape KE ⇒ faster (liquid A, s57).

**Traps:** heating does not lower the escape KE; it shifts the curve. Surface area changes total rate, not rate per area.
`,
    },
    {
      title: 'Dynamic equilibrium',
      md: r`
condensed phase ⇌ separated phase. **Stronger IMF ⇒ larger fraction condensed.**

**Closed container, liquid ⇌ vapour:**
1. Liquid starts to evaporate (rate fixed at fixed T).
2. Vapour builds up ⇒ condensation rate rises.
3. **Equilibrium: rate(evaporation) = rate(condensation).** Both continue (dynamic); amounts constant.

Needs the vapour kept near the surface (closed system); an open beaker just dries up.

- **Melting point:** melting rate = freezing rate, while no heat is added or removed.
- **Sublimation:** subliming rate = condensing-onto-crystal rate.
- Vapour pressure (the pressure at this equilibrium) leads into L12.
`,
    },
  ],
}
