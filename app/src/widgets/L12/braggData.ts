// Bragg's-law problems for the L12 'bragg' widget (slides 22–23, 28) plus extra practice.

export type BraggFind = 'd' | 'theta' | 'lambda'
export interface BraggProblem {
  id: string
  group: 'slide' | 'extra' | 'random'
  title: string
  stem: string
  slides?: number[]
  unit: 'Å' | 'pm'
  n: number
  lambda?: number
  theta?: number
  d?: number
  find: BraggFind
  slidePrinted?: { value: number; why: string }
  note?: string
}

export const rad = (deg: number) => (deg * Math.PI) / 180
export const deg = (r: number) => (r * 180) / Math.PI
export const sinD = (x: number) => Math.sin(rad(x))

/** Full set of values (the unknown filled in). */
export function solveBragg(p: BraggProblem): { d: number; lambda: number; theta: number; sin: number } {
  if (p.find === 'd') { const s = sinD(p.theta!); return { d: (p.n * p.lambda!) / (2 * s), lambda: p.lambda!, theta: p.theta!, sin: s } }
  if (p.find === 'lambda') { const s = sinD(p.theta!); return { d: p.d!, lambda: (2 * p.d! * s) / p.n, theta: p.theta!, sin: s } }
  const s = (p.n * p.lambda!) / (2 * p.d!)
  return { d: p.d!, lambda: p.lambda!, theta: deg(Math.asin(s)), sin: s }
}

export const BRAGG_PROBLEMS: BraggProblem[] = [
  {
    id: 's23-cu', group: 'slide', title: 'Cu: λ = 1.315 Å, θ = 50.5° → d (s23)', slides: [22, 23], unit: 'Å', n: 1, lambda: 1.315, theta: 50.5, find: 'd',
    stem: 'The diffraction pattern of copper metal was measured with X-rays of wavelength **1.315 Å**. The first-order ($n = 1$) Bragg peak was found at **θ = 50.5°**. Calculate the spacing between the diffracting planes.',
    slidePrinted: {
      value: 2.83,
      why: 'Slide 23 prints d = 2.83 Å, but that comes from a calculator in **radians** (sin 50.5 rad = 0.232). In degrees sin 50.5° = 0.772, so d = **0.852 Å**.',
    },
  },
  {
    id: 's28-kcl', group: 'slide', title: 'KCl: λ = 154 pm, θ = 6.97° → d (s28)', slides: [28], unit: 'pm', n: 1, lambda: 154, theta: 6.97, find: 'd',
    stem: 'Potassium chloride (rock salt structure) is bathed in X-rays of **λ = 154 pm**. The layers of atoms that form the surfaces of the unit cell give a diffracted beam at **θ = 6.97°** (take $n = 1$). Find the spacing d between these layers.',
    note: 'These layers are the cube faces, so d is the edge length a. The density part of slide 28 is in the Unit-cell widget.',
  },
  {
    id: 'x-nacl-1', group: 'extra', title: 'd = 282 pm, λ = 154 pm, n = 1 → θ', unit: 'pm', n: 1, lambda: 154, d: 282, find: 'theta',
    stem: 'X-rays of wavelength **154 pm** strike a crystal whose planes are **282 pm** apart. At what angle θ is the first-order ($n = 1$) reflection seen?',
  },
  {
    id: 'x-nacl-2', group: 'extra', title: 'Same crystal, n = 2 → θ', unit: 'pm', n: 2, lambda: 154, d: 282, find: 'theta',
    stem: 'Same crystal (**d = 282 pm**, **λ = 154 pm**). At what angle θ is the **second-order** ($n = 2$) reflection seen?',
  },
  {
    id: 'x-cu-lambda', group: 'extra', title: 'd = 2.087 Å, θ = 21.7°, n = 1 → λ', unit: 'Å', n: 1, d: 2.087, theta: 21.7, find: 'lambda',
    stem: 'A first-order ($n = 1$) reflection from planes **2.087 Å** apart is observed at **θ = 21.7°**. What is the X-ray wavelength?',
  },
  {
    id: 'x-d-n2', group: 'extra', title: 'λ = 1.54 Å, θ = 38.2°, n = 2 → d', unit: 'Å', n: 2, lambda: 1.54, theta: 38.2, find: 'd',
    stem: 'With **λ = 1.54 Å**, a **second-order** ($n = 2$) reflection appears at **θ = 38.2°**. Find the interplanar spacing d.',
  },
]

export function randomBragg(): BraggProblem {
  const lambda = Math.random() < 0.5 ? 1.54 : 0.71
  for (;;) {
    const d = Math.round((1.4 + Math.random() * 2.8) * 100) / 100
    const n = 1 + Math.floor(Math.random() * 3)
    const s = (n * lambda) / (2 * d)
    if (s > 0.92 || s < 0.12) continue
    const theta = Math.round(deg(Math.asin(s)) * 10) / 10
    const find: BraggFind = (['d', 'theta', 'lambda'] as BraggFind[])[Math.floor(Math.random() * 3)]
    const ord = n === 1 ? 'first' : n === 2 ? 'second' : 'third'
    const base = { id: `rand-${Date.now()}`, group: 'random' as const, title: 'Random Bragg problem', unit: 'Å' as const, n, find, note: 'Generated practice values.' }
    if (find === 'd') return { ...base, lambda, theta, stem: `X-rays of **λ = ${lambda} Å** give a ${ord}-order ($n = ${n}$) reflection at **θ = ${theta}°**. Find the interplanar spacing d.` }
    if (find === 'lambda') return { ...base, d, theta, stem: `A ${ord}-order ($n = ${n}$) reflection from planes **${d} Å** apart is observed at **θ = ${theta}°**. Find the X-ray wavelength λ.` }
    return { ...base, d, lambda, stem: `X-rays of **λ = ${lambda} Å** hit planes **${d} Å** apart. At what angle θ is the ${ord}-order ($n = ${n}$) reflection?` }
  }
}

/** Rearrangement options per unknown: first is right; `why` explains the wrong ones. */
export const REARRANGE: Record<BraggFind, { id: string; tex: string; why?: string }[]> = {
  d: [
    { id: 'ok', tex: 'd = \\dfrac{n\\lambda}{2\\sin\\theta}' },
    { id: 'inv', tex: 'd = \\dfrac{2\\sin\\theta}{n\\lambda}', why: 'Upside down. From $n\\lambda = 2d\\sin\\theta$, divide both sides by $2\\sin\\theta$.' },
    { id: 'no2', tex: 'd = \\dfrac{n\\lambda}{\\sin\\theta}', why: 'The factor 2 went missing: the extra path is $2d\\sin\\theta$ (down **and** back up).' },
    { id: 'mul', tex: 'd = 2n\\lambda\\sin\\theta', why: 'You multiplied by $2\\sin\\theta$; it has to be divided out.' },
  ],
  theta: [
    { id: 'ok', tex: '\\theta = \\sin^{-1}\\!\\left(\\dfrac{n\\lambda}{2d}\\right)' },
    { id: 'inv', tex: '\\theta = \\sin^{-1}\\!\\left(\\dfrac{2d}{n\\lambda}\\right)', why: 'Upside down: $\\sin\\theta = n\\lambda / 2d$. (The flipped ratio is usually > 1, which no sine can be.)' },
    { id: 'nosin', tex: '\\theta = \\dfrac{n\\lambda}{2d}', why: 'That ratio is $\\sin\\theta$, not θ. Take the inverse sine.' },
    { id: 'sin', tex: '\\theta = \\sin\\!\\left(\\dfrac{n\\lambda}{2d}\\right)', why: 'You need the **inverse** sine, $\\sin^{-1}$, to get an angle back.' },
  ],
  lambda: [
    { id: 'ok', tex: '\\lambda = \\dfrac{2d\\sin\\theta}{n}' },
    { id: 'inv', tex: '\\lambda = \\dfrac{n}{2d\\sin\\theta}', why: 'Upside down: divide $2d\\sin\\theta$ by n.' },
    { id: 'mul', tex: '\\lambda = 2dn\\sin\\theta', why: 'n multiplies λ on the left, so it must **divide** on the right.' },
    { id: 'no2', tex: '\\lambda = \\dfrac{d\\sin\\theta}{n}', why: 'The factor 2 went missing: path difference is $2d\\sin\\theta$.' },
  ],
}

/** Stable shuffle so options don't always put the right one first. */
export function orderFor<T>(xs: T[], key: string): T[] {
  let h = 0
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
