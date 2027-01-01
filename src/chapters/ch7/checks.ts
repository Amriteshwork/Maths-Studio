import { readRat, val, type Rat } from '../../lib/rational'

type Result = { ok: boolean; msg?: string }
const no = (msg: string): Result => ({ ok: false, msg })

/** A probability: a fraction, a decimal (rounded to two or more places) or a percentage. */
export const prob = (p: number, q = 1) => (raw: string): Result => {
  const s = raw.trim().replace(/\s/g, '').replace(',', '.')
  const percent = s.endsWith('%')
  const a = readRat(percent ? s.slice(0, -1) : s)
  if (!a) return no('Type a fraction like 3/8, a decimal like 0.375, or a percentage like 37.5%.')
  const x = val(a) / (percent ? 100 : 1)
  if (x > 1) return no(x <= 100 && !s.includes('/') ? 'A probability is never greater than 1. Did you forget the % sign?' : 'A probability is never greater than 1.')
  if (x < 0) return no('A probability is never negative.')
  const d = Math.abs(x - p / q)
  if (d < 1e-9) return { ok: true }
  const rounded = !s.includes('/') && (percent || (s.split('.')[1] ?? '').length >= 2)
  if (rounded && d <= 0.0051) return { ok: true }
  return no(!s.includes('/') && d < 0.051 ? 'Close. Keep two or three decimals, or type a fraction.' : 'Not quite. Count the outcomes again.')
}
export const probOf = (r: Rat) => prob(r[0], r[1])

/** A list of outcomes in any order, such as HH, HT. With `loose`, the order inside one outcome does not matter (H1 = 1H). */
export const outcomesAre = (want: string[], loose = false) => (raw: string): Result => {
  const key = (t: string) => { const u = t.toUpperCase().replace(/[^A-Z0-9−-]/g, '').replace(/−/g, '-'); return loose ? [...u].sort().join('') : u }
  const got = raw.replace(/[{}]/g, '').split(/[,;]+/).map(key).filter(Boolean)
  const W = new Set(want.map(key))
  if (!got.length) return no(`Type the outcomes with commas between them.`)
  const bad = got.find((t) => !W.has(t))
  if (bad) return no(`${bad} does not belong to the list.`)
  if (new Set(got).size < got.length) return no('One outcome is in your list two times.')
  return got.length === W.size ? { ok: true } : no(`${got.length} outcomes are correct, but some are missing.`)
}
