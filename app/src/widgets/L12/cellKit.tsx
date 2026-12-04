// Small step engine + controls shared by the L12 'unit-cell' and 'bragg' workbenches.
// Learn: steps unlock one by one, hints with every wrong check, "Show answer" after two misses.
// Test: everything open, silent until the final "Check all".
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Mode, WidgetResult } from '../../types'
import { within, parseNum, type Note, type StepStatus } from '../../lib/kit'

export interface StepResult { ok: boolean; notes: Note[] }

export function useSteps(mode: Mode, n: number, evalStep: (i: number) => StepResult, reveal: (i: number) => string) {
  const [res, setRes] = useState<(StepResult | null)[]>(() => Array(n).fill(null))
  const [tries, setTries] = useState<number[]>(() => Array(n).fill(0))
  const [shown, setShown] = useState<boolean[]>(() => Array(n).fill(false))
  const [submitted, setSubmitted] = useState(false)
  const ev = useRef(evalStep); ev.current = evalStep
  const rv = useRef(reveal); rv.current = reveal
  const firstErr = useRef('')
  const noteErr = (r: StepResult) => {
    if (!r.ok && !firstErr.current) firstErr.current = (r.notes.find((x) => x.level === 'err')?.msg ?? '').replace(/[*_`$\\]/g, '')
  }
  const check = (i: number) => {
    const r = ev.current(i)
    setRes((p) => p.map((x, k) => (k === i ? r : x)))
    if (!r.ok) { setTries((p) => p.map((x, k) => (k === i ? x + 1 : x))); noteErr(r) }
  }
  const showAnswer = (i: number) => {
    const msg = rv.current(i)
    setShown((p) => p.map((x, k) => (k === i ? true : x)))
    setRes((p) => p.map((x, k) => (k === i ? { ok: true, notes: [{ level: 'info', msg }] } : x)))
  }
  const checkAll = () => {
    const all = Array.from({ length: n }, (_, i) => ev.current(i))
    all.forEach(noteErr)
    setRes(all)
    setSubmitted(true)
  }
  const status = (i: number): StepStatus => {
    if (mode === 'learn') {
      if (i > 0 && !res[i - 1]?.ok) return 'locked'
      const r = res[i]
      return r ? (r.ok ? 'done' : 'error') : 'active'
    }
    const r = submitted ? res[i] : null
    return r ? (r.ok ? 'done' : 'error') : 'active'
  }
  const finished = mode === 'learn' ? res.every((r) => r?.ok) : submitted
  /** steps that needed a retry, a reveal, or were wrong at the final check */
  const wrong = mode === 'learn'
    ? tries.map((t, i) => t > 0 || shown[i]).filter(Boolean).length
    : res.filter((r) => r && !r.ok).length
  const frozen = (i: number) => (mode === 'learn' ? !!res[i]?.ok : submitted)
  const state = (i: number): 'ok' | 'err' | null => (status(i) === 'done' ? 'ok' : status(i) === 'error' ? 'err' : null)
  return { res, tries, shown, status, state, notes: (i: number) => res[i]?.notes ?? [], check, checkAll, showAnswer, submitted, finished, frozen, wrong, firstErr }
}
export type Steps = ReturnType<typeof useSteps>

/** Check / Show-answer buttons under a learn-mode step. */
export function StepButtons({ st, i, mode }: { st: Steps; i: number; mode: Mode }) {
  if (mode !== 'learn' || st.res[i]?.ok) return null
  return (
    <div className="row cell-stepbtns">
      <button className="btn primary sm" onClick={() => st.check(i)}>Check</button>
      {st.tries[i] >= 2 && <button className="btn ghost sm" onClick={() => st.showAnswer(i)}>Show answer</button>}
    </div>
  )
}

/** Calls onResult exactly once when `finished` first becomes true. */
export function useReportOnce(finished: boolean, onResult: ((r: WidgetResult) => void) | undefined, build: () => WidgetResult) {
  const done = useRef(false)
  const b = useRef(build); b.current = build
  useEffect(() => {
    if (finished && !done.current && onResult) { done.current = true; onResult(b.current()) }
  }, [finished, onResult])
}

/** Row of option buttons (single choice). */
export function Choice<T extends string>({ options, value, onChange, disabled, state }: {
  options: { id: T; label: ReactNode }[]; value: T | ''; onChange: (v: T) => void; disabled?: boolean; state?: 'ok' | 'err' | null
}) {
  return (
    <div className={'cell-choice ' + (state ?? '')}>
      {options.map((o) => (
        <button key={o.id} type="button" disabled={disabled} className={'cell-opt' + (value === o.id ? ' on' : '')} onClick={() => onChange(o.id)}>{o.label}</button>
      ))}
    </div>
  )
}

/** Numeric helpers. */
export const num = (s: string) => parseNum(s.replace(/[−–]/g, '-'))
export const near = (v: number, ans: number, rel = 0.02) => within(v, ans, { rel })
export const blank = (s: string) => !s.trim()
/** 3 significant figures, plain or ×10ⁿ */
export function fmt(x: number, sig = 3): string {
  if (!Number.isFinite(x)) return '—'
  if (x === 0) return '0'
  const e = Math.floor(Math.log10(Math.abs(x)))
  if (e >= -3 && e <= 5) return String(Number(x.toPrecision(sig)))
  const m = x / 10 ** e
  return `${m.toFixed(sig - 1)} × 10^${e}`
}
/** Same as fmt but as TeX (for $…$ in feedback). */
export function fmtTex(x: number, sig = 3): string {
  if (!Number.isFinite(x)) return '—'
  if (x === 0) return '0'
  const e = Math.floor(Math.log10(Math.abs(x)))
  if (e >= -3 && e <= 5) return String(Number(x.toPrecision(sig)))
  const m = x / 10 ** e
  return `${m.toFixed(sig - 1)}\\times10^{${e}}`
}
