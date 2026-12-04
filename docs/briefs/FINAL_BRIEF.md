# Final-exam extension brief: L11 and L12

The site now targets the **KI1101 final exam (UAS)**, which covers L7–L12. L7–L10 are already built. Your job is the two new lectures by Rino R. Mukti:
- **L11 Intermolecular Forces & Liquids** (62 slides): inter vs intramolecular forces, dipoles, dipole–dipole, hydrogen bonds, London dispersion and polarizability, molecular size/shape effects, ion–dipole and ion–induced dipole, IMF-dependent properties (diffusion, compressibility, surface tension, wetting, surfactants, viscosity, solubility), phase changes, evaporation rate and KE distribution, dynamic equilibria (vaporization, melting, sublimation).
- **L12 Solids** (53 slides): types of solids, crystalline lattices and unit cells (simple, body-centred, face-centred cubic), close packing (hcp/ccp), ionic solids (NaCl, CsCl, ZnS, CaF₂), counting atoms per unit cell, amorphous solids, X-ray diffraction (Bragg), ionic/covalent/metallic/molecular crystals, vapor pressure of solids, boiling point and H-bonding, heating and cooling curves, energies of phase changes, Le Chatelier, phase diagrams (water, CO₂), supercritical fluids.

## Source of truth
- The slide text is in `knowledge/corpus.md`, with each slide headed `## [L11 s14] Title`.
- Slide images are `app/public/slides/L11/s-01.jpg` … `s-62.jpg` and `L12/s-01.jpg` … `s-53.jpg`.
- Read the images with the Read tool whenever the text is thin. Many of these slides are diagrams, tables, graphs, or "Your Turn!" / "Learning Check" questions whose options or answers are only in the image.
- Follow the slides' values and conventions. Label any general knowledge that goes beyond the slides, e.g. "(general knowledge, not on the slides)".

## Follow the existing lectures exactly
Mirror the L7–L10 files. Read one or two of them before writing:
- `app/src/content/L8.ts` / `L10.ts`: `Lecture`/`Section` with `essentials`, `formulas`, `traps`, `figures` and `widgets`, plus a `slides` citation on every section.
- `app/src/widgets/L8/figures.tsx`: static SVG diagrams registered by id and drawn like the slides.
- `app/src/content/rangkuman.ts`: cram blocks. Yours go in `app/src/content/cram/L11.ts` / `L12.ts`, which export `part: CramPart`.
- `app/src/practice/bank/L8.ts`: question bank. It uses the `NoId` raw list with ids added afterwards, `source: 'slide'` for "Your Turn!"/"Learning Check" slides, a mix of `mcq` / `numeric` / `short` / `order` / `open` (with rubric), `hints`, `work` steps and `difficulty`, plus flashcards.
- `app/src/practice/refs.ts`: topic → Materials section. Yours go in `app/src/practice/topicRefs/L11.ts` / `L12.ts`, as an exported `REFS`. Every topic string used in the bank must map to at least one existing section id.
- `app/src/practice/generators.ts`: parameterised generators. Yours go in `app/src/practice/gen/L11.ts` / `L12.ts`, as an exported `generators: Generator[]`.
  - Import **only** `type Generator` from `../generators`. Copy any small helpers you need (random int, shuffle, number → TeX) into your own file, because a value import from generators.ts would create a cycle.
  - Ids look like `gen:<genId>:<unique>`, `source: 'generated'`.
- `app/src/types.ts`: all contracts. **Do not edit it.** `ShortQ` blanks are checked by `app/src/practice/answerCheck.ts` (text / number / formula types).
- `app/src/lib/kit.tsx`: UI kit for widgets (`Workbench`, `Step`, `Feedback`, `Verdict`, `NumInput`, `Tex`, `Md`, `useMode`…).

## Widget ids (agreed in advance, so content can embed them before they exist)
- L11: `imf` (IMF identifier and boiling-point ranking workbench) and `vapor-eq` (evaporation, KE distribution and dynamic-equilibrium explorer).
- L12: `unit-cell` (3D cubic unit cells: counting atoms, edge ↔ radius, density), `bragg` (X-ray diffraction, nλ = 2d sin θ) and `phase` (phase diagram + heating/cooling curve explorer).

## Design principle: "interactive working"
- The learner does each step and the site checks it. Learn mode gives a hint per step and lets them retry before revealing the answer. Test mode stays silent until the final Check.
- Error messages name the specific mistake and the rule behind it.

## Parallel-work rules
- Edit **only** the files your task names. Never touch `types.ts`, `kit.tsx`, `styles.css`, `registry.ts`, `App.tsx`, the index files, or another agent's files.
- Typecheck with `cd app && npx tsc -b`. Fix errors in your own files only and ignore other agents' work in progress. Do not start a dev server or a browser.
- Style: calm Apple look (white cards, `#007aff`, SF fonts, CSS tokens from `styles.css`), no backdrop blur. It must work at about 380 px width.
