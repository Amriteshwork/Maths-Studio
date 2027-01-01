import { eq, plain, rat, readRat, type Rat } from '../../lib/rational'
import { formulaAt } from '../../lib/sequence'

type Result = { ok: boolean; msg?: string }
const no = (msg: string): Result => ({ ok: false, msg })

/** These numbers in this order, with commas between them. Fractions may be written as p/q or as decimals. */
export const listIs = (want: (number | Rat)[]) => (raw: string): Result => {
  const W = want.map((x) => (typeof x === 'number' ? rat(Math.round(x * 1000), 1000) : x))
  const got = raw.split(/[,;]/).map((x) => x.trim()).filter((x) => x && !/^(…|\.{2,})$/.test(x))
  const nums = got.map(readRat)
  const bad = nums.findIndex((x) => !x)
  if (bad >= 0) return no(`I cannot read “${got[bad]}”. Type numbers with commas between them.`)
  const off = nums.findIndex((x, i) => i < W.length && !eq(x!, W[i]))
  if (off >= 0) return no(`Check number ${off + 1} in your list: ${plain(nums[off]!)}.`)
  return nums.length === W.length ? { ok: true } : no(`Type ${W.length} numbers. You typed ${nums.length}.`)
}

/** A formula in n with the same values as f for n = from, from + 1, …. */
export const ruleIs = (f: (n: number) => number, from = 1) => (raw: string): Result => {
  const s = raw.includes('=') ? raw.slice(raw.lastIndexOf('=') + 1) : raw
  const N = Array.from({ length: 7 }, (_, i) => from + i)
  const v = N.map((n) => formulaAt(s, n))
  const near = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b))
  if (v.some(isNaN)) return no('I cannot read this. Write a formula with n, like 3n − 1 or 2·5^(n−1).')
  const off = N.findIndex((n, i) => !near(v[i], f(n)))
  if (off < 0) return { ok: true }
  if (/\^n-1/.test(s.replace(/\s/g, '').replace(/[−–]/g, '-')) && N.every((n) => near(formulaAt(s.replace(/\s/g, '').replace(/[−–]/g, '-').replace(/\^n-1/g, '^(n-1)'), n), f(n)))) return no('Put the exponent in brackets: ^(n−1).')
  if (N.every((n, i) => near(v[i], f(n + 1)) || near(v[i], f(n - 1)))) return no(`Your rule is off by one place. For n = ${from} it must give the first term.`)
  return no(`Test it: for n = ${N[off]} your rule gives ${+v[off].toFixed(4)}, but it should give ${+f(N[off]).toFixed(4)}.`)
}
