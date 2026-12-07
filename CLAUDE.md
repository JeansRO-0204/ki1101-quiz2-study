# KI1101 study site: project guide

This is an interactive study site for ITB KI1101 General Chemistry 1. It was built for Quiz 2 (10 Nov 2026, L7–L10) and now targets the **final exam (UAS)**, which covers L7–L12:
- L7 atomic structure
- L8 bonding basics
- L9 Lewis/molecular structure
- L10 VSEPR/hybridisation/MO
- L11 intermolecular forces & liquids
- L12 solids

The final's date isn't set yet (`EXAM` in `practice/Practice.tsx`).
- Live site: https://jeansro-0204.github.io/ki1101-quiz2-study/
- Repo: `JeansRO-0204/ki1101-quiz2-study`, which is **public**.

## Run / build / deploy
- `cd app && npm install && npm run dev` serves at http://localhost:5180. `.claude/launch.json` has a config named `chem`.
- `cd app && npx tsc -b && npm run build`. Typecheck and build before every commit.
- Deploy: pushing to `main` triggers `.github/workflows/pages.yml`, which builds `app/` and publishes `app/dist`. Watch it with `gh run watch`.
- Commit and push only when the user says so.

## Stack and layout
- Vite + React 19 + TypeScript (strict). Hash routes: `#/learn/L9/<section>`, `#/practice/<sub>/<arg>`, `#/workspace`. `base: './'`, fully static, no backend.
- Don't add npm deps without strong need. In use: react-markdown, remark-math/gfm, rehype-katex, katex, three.
- `app/src/`:
  - `App.tsx`: shell. Lazy-loads Learn, Practice and Workspace, so each page is its own chunk.
  - `types.ts`: all contracts:
    - `LectureId`/`LECTURES` (L7–L12; adding a lecture also means `SLIDE_COUNT` in kit.tsx), `WidgetDef` (lecture is `LectureId | 'tool' | 'quiz'`), `Tasks`
    - `Question` = MCQ | NumericQ | WidgetQ | OpenQ | ShortQ | OrderQ, plus `Blank`, `QIndo`
    - `PastPaper` / `PastProblem`
  - `lib/`:
    - `kit.tsx`: Md, Tex, Step, Feedback, Verdict, NumInput, SlideCtx/SlideLightbox, `SLIDE_COUNT`, useLocalState, `PanelIdCtx`, openInWorkspace
    - `icons.tsx`: SF-style SVG icons, AppIcon
    - `ink.tsx`: pressure ink engine, palette, history
    - `scripts.tsx`: `_`/`^` sub/superscript typing
    - `chem/elements.ts`: uses the slides' EN scale
  - `content/L7..L12.ts`: Materials text. `content/cram/L11|L12.ts` hold the L11/L12 Rangkuman parts. `learn/Learn.tsx` has the collapsible sidebar; `learn/SlidesModal.tsx` is the slide browser.
  - `practice/`:
    - `QuestionView.tsx`: renders every question kind, the "answer on paper" fallback, and `KeysCtx`
    - `Hints.tsx`: hint ladder, EN/ID `useLang`/`loc`
    - `answerCheck.ts`: tolerant checkers for config, formula, equation, number, text and order
    - `Past.tsx` / `PastFigures.tsx` / `PanelViews.tsx` / `panels.ts`: past papers and the Workspace quiz panels
  - `practice/bank/`:
    - `L7..L12.ts`: question bank and flashcards
    - `past/p2021..p2025.ts`: Quiz 2 past papers (L7–L10); `past/uas25s1.ts` / `uas25s2.ts`: the 2025 final (UAS), both sessions (L7–L12). `past/uasLatihan.ts` (`uas-2026-latihan`): a predicted-questions practice final written from the kisi-kisi (not an official paper; chip "Latihan UAS"; its blank-axes crop is `ul26-axes.png`). All bilingual, with hints and work. Papers sort newest first, finals before quizzes.
    - `pastMeta.ts`: titles only; keep in sync with `past/`
    - `pastFigures.ts`: cropped figures in `public/past/`
  - `practice/kisi.ts`: the UAS kisi-kisi from the SF lecturer (8 items → bank topics + generators). Mock's "Kisi-kisi UAS" blueprint (timed) and `KisiPractice.tsx` (Practice → Kisi-kisi: learn mode, no timer, optional drawing questions, per-item accuracy) both build from it; `KisiList.tsx` is the shared checklist. Keep the page file name distinct from `kisi.ts`: macOS treats `Kisi.tsx` and `kisi.ts` as the same file.
  - `practice/gen/L11|L12.ts` and `practice/topicRefs/L11|L12.ts`: per-lecture generators and topic→section links, merged into `generators.ts` and `refs.ts`.
  - `widgets/L7..L12, tools/`: workbenches, registered in each folder's `index.ts` → `registry.ts`. Tools: ptable, notepad, equations, sketch, scratch (Scratchpad).
  - `workspace/Workspace.tsx`:
    - pan/zoom canvas and panels with macOS window buttons
    - one-line scrolling toolbar
    - ink layer that always sits above panels; Draw mode (D) lets mouse, trackpad and Sidecar draw
    - pinch over a panel zooms the Workspace
- `knowledge/corpus.md`: the slide text, which is the **source of truth** for chemistry. `app/public/slides/`: slide images.
- `docs/briefs/`: past sub-agent briefs (design principles, past-paper schema, answer formats, `FINAL_BRIEF.md` for L11/L12). `docs/mcp-integration.md`: parked MCP idea.

## Conventions
- **Interactive working.** The learner does each step and gets it checked. Learn mode gives hints per step and allows retry before revealing the answer. Test mode stays silent until the end, with live aids hidden.
- **Chemistry.** Use the slides' conventions: EN scale, MO ordering, formal-charge formula. Flag anything that goes beyond the slides.
- **Design.** Calm Apple style: near-white background, white cards, SF fonts, iOS blue `#007aff`, no backdrop blur (it's expensive and invisible on white). Must work at phone width; the toolbar must not wrap.
- **Privacy.** Never commit past-quiz PDFs or full-page scans; only tight figure crops, with no names or handwritten answers. The L7–L10 lecture PDFs in `materials_7-10/` are already in the public repo (the L11/L12 PDFs were deliberately not added; only slide images and corpus text); the user hasn't decided whether to remove them.
- **Commits** end with a `Co-Authored-By` line for the current model.

## Open items / known doubts
- Checker-flagged chemistry judgement calls:
  - SO₂ π count
  - NO MO ordering vs slide s129
  - MgO lattice energy derived as −3891
  - photoelectric work functions not taken from the slides
- UAS 2025 papers: the answer key was student-written (OneNote); neither it nor the question PDFs are in the repo, only figure crops. Known issues in them:
  - Both sessions' 2C print "H₂ → 2H, +218" (really per H atom). The checker accepts both readings.
  - S2 6 prints ΔHf = −0.151 kJ/mol (probably −151). It is solved as printed and flagged.
  - Student-key errors are corrected and flagged: S1 4C viscosity matching; S2 4D(iii) sign, 5C radius, 3E slip.
  - Z_eff (1E) uses Slater's rules, which go beyond the slides. The simple core count is also accepted.
  - 3D/3E (complexes, crystal-field Δ) go beyond the slides and are flagged.
- 2021 Q7 guanine hybridisation was inferred from grading. 2022's Ru answer accepts both configurations.
- L11/L12 slide errors, corrected on the site (each flagged where it appears):
  - L12 s23 Bragg d = 2.83 Å is from radians mode; the correct value is 0.852 Å.
  - L12 s26 r(Ag) = 0.536 Å should be 1.44 Å.
  - L12 s43 c(water) 1.487 is a typo for ≈ 4.18, giving answer B (5643 J).
  - L12 s13 "6 of each" for NaCl is the coordination number; the unit cell holds 4 of each.
- L11/L12 judgement calls:
  - L11 s36 slide key CH₃OH > H₂S > CBr₄ > Ne contradicts real b.p.s (CBr₄ ≈ 190 °C); the site follows the slide and notes this.
  - L12 s28 KCl takes d = a, per the slide's wording.
  - Slide "Your Turn" answers without a key slide were derived.
- L11/L12 non-slide MCQs have their options rotated by `spread()` in the bank, so explanations must not cite option letters.
- Real-device Apple Pencil feel (latency, palm rejection) has not been checked yet.
