import { eq, plain, readRat, val, type Rat } from '../../lib/rational'

type Result = { ok: boolean; msg?: string }
const no = (msg: string): Result => ({ ok: false, msg })

/** Exactly this rational number. With `form`, it has to be typed as a fraction. */
export const ratIs = (p: number, q = 1, form = false) => (raw: string): Result => {
  const a = readRat(raw)
  if (!a) return no(/\.{2,}|…/.test(raw) ? 'Type the exact number as a fraction p/q.' : 'Type a number like 3, -3/4 or 0.25.')
  if (!eq(a, [p, q])) {
    if (eq(a, [-p, q])) return no('The size is right. Check the sign.')
    return no(Math.abs(val(a) - p / q) < 0.006 ? 'Very close, but this is rounded. Type the exact fraction p/q.' : 'Not quite. Check your working.')
  }
  return form && !raw.includes('/') ? no('The value is right. Now type it as a fraction p/q.') : { ok: true }
}

/** n different rational numbers strictly between a and b. */
export const between = (a: Rat, b: Rat, n: number) => (raw: string): Result => {
  const list = raw.split(/[,;]|\band\b/).map((x) => x.trim()).filter(Boolean)
  const nums = list.map(readRat)
  const bad = nums.findIndex((x) => !x)
  if (bad >= 0) return no(`I cannot read “${list[bad]}”. Type fractions or decimals with commas between them.`)
  const rats = nums as Rat[]
  if (rats.length !== n) return no(`Type ${n} numbers with commas between them. You typed ${rats.length}.`)
  const out = rats.find((x) => !(val(x) > val(a) && val(x) < val(b)))
  if (out) return no(`${plain(out)} does not lie strictly between ${plain(a)} and ${plain(b)}.`)
  if (rats.some((x, i) => rats.some((y, k) => k > i && eq(x, y)))) return no('Two of your numbers are equal. Equivalent fractions count only once.')
  return { ok: true }
}

/** These digits or words, without regard to spaces. */
export const wordIs = (want: string, msg = 'Not quite. Check your working.') => (raw: string): Result =>
  raw.replace(/\s/g, '').toLowerCase() === want.toLowerCase() ? { ok: true } : no(msg)

/** These whole numbers, in any order. */
export const numbersAre = (want: number[]) => (raw: string): Result => {
  const got = raw.split(/[,;\s]+/).filter(Boolean).map(Number)
  if (got.some(isNaN) || got.length !== want.length) return no(`Type ${want.length} whole numbers with commas between them.`)
  return [...got].sort((a, b) => a - b).join() === [...want].sort((a, b) => a - b).join() ? { ok: true } : no('Not quite. Check each number.')
}

/** A number n whose reciprocal has a cyclic repeating block (10 is a primitive root of the prime n). */
export const isCyclic = (n: number) => {
  if (n < 7 || n % 2 === 0 || n % 5 === 0) return false
  let r = 10 % n
  let k = 1
  while (r !== 1 && k < n) { r = (r * 10) % n; k++ }
  return r === 1 && k === n - 1
}
export const cyclicN = (raw: string): Result => {
  const n = Number(raw.trim())
  if (!Number.isInteger(n) || n < 1 || n > 100000) return no('Type a whole number, like 11.')
  if (n === 7) return no('7 is the example from the book. Find another one.')
  return isCyclic(n) ? { ok: true } : no(`For 1/${n} the repeating block does not have ${n - 1} digits. Try another prime number.`)
}
