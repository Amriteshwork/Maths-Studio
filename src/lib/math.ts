/** Number formatting and answer parsing helpers. */

export function fmt(n: number, maxDp = 2): string {
  if (!isFinite(n)) return '—'
  const r = Math.round(n * 10 ** maxDp) / 10 ** maxDp
  return Object.is(r, -0) ? '0' : String(r)
}

/** Format a number with a sign for use inside a sum: +3, −3 */
export function signed(n: number, maxDp = 2): string {
  return n < 0 ? `- ${fmt(-n, maxDp)}` : `+ ${fmt(n, maxDp)}`
}

/** TeX for a linear expression ax + b, e.g. "2x - 1", "-x", "\\frac{1}{2}x". */
export function linTex(a: number, b: number, v = 'x'): string {
  let s = ''
  if (a !== 0) {
    if (a === 1) s = v
    else if (a === -1) s = '-' + v
    else s = fracTex(a) + v
  }
  if (b !== 0 || a === 0) {
    if (s === '') s = fracTex(b)
    else s += b < 0 ? ' - ' + fracTex(-b) : ' + ' + fracTex(b)
  }
  return s
}

/** Show simple fractions nicely (halves, thirds, quarters, fifths), otherwise decimals. */
export function fracTex(n: number): string {
  if (Number.isInteger(n)) return String(n)
  for (const d of [2, 3, 4, 5, 6, 8, 9, 10, 12]) {
    const num = n * d
    if (Math.abs(num - Math.round(num)) < 1e-9) {
      const k = Math.round(num)
      return (k < 0 ? '-' : '') + `\\frac{${Math.abs(k)}}{${d}}`
    }
  }
  return fmt(n, 3)
}

/** Parse a learner's number: "27", "-1/2", "2.5", "−3", "₹ 750", "1,100". Returns NaN if unreadable. */
export function parseNum(raw: string): number {
  let s = raw
    .trim()
    .replace(/[−–—]/g, '-')
    .replace(/[₹,\s]/g, '')
    .replace(/(cm|m|km|ft|feet|years?|days?|months?|rs\.?|rupees?|°[cf]?|k)$/i, '')
  if (s === '') return NaN
  const mixed = s.match(/^(-?\d+)\s*\(?(\d+)\/(\d+)\)?$/)
  if (mixed && s.includes('(')) {
    const w = Number(mixed[1])
    const f = Number(mixed[2]) / Number(mixed[3])
    return w < 0 ? w - f : w + f
  }
  const frac = s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/)
  if (frac) return Number(frac[1]) / Number(frac[2])
  if (!/^-?\d*\.?\d+$/.test(s)) return NaN
  return Number(s)
}

/**
 * Is the learner's number a equal to the expected answer b?
 * Whole numbers and short decimals (up to 2 places) must match exactly.
 * The tolerance is only for answers like 5/9 that have to be rounded when typed as a decimal.
 */
export function near(a: number, b: number, tol = 1e-6): boolean {
  if (Math.abs(b * 100 - Math.round(b * 100)) < 1e-9) return Math.abs(a - b) < 1e-9
  return Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))
}

/** A univariate polynomial as a map power -> coefficient. */
export type Poly = Map<number, number>

/**
 * Parse a univariate polynomial typed by a learner, e.g. "x^3 - 7x^2 + 2", "5y³+y²-8", "4z - 3".
 * Returns the variable letter and coefficients, or null if it can't be read.
 */
export function parsePoly(raw: string): { v: string | null; p: Poly } | null {
  const sup: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' }
  let s = raw.replace(/[−–—]/g, '-').replace(/\s+/g, '').replace(/\*/g, '')
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + [...m].map((c) => sup[c]).join(''))
  if (s === '') return null
  if (!/^[+-]?[0-9a-z.^+\-/]+$/i.test(s)) return null
  const terms = s.match(/[+-]?[^+-]+/g)
  if (!terms) return null
  let v: string | null = null
  const p: Poly = new Map()
  for (const t of terms) {
    const m = t.match(/^([+-]?)(\d*\.?\d*(?:\/\d+)?)([a-z])?(?:\^(\d+))?$/i)
    if (!m) return null
    const [, sign, coefRaw, letter, powRaw] = m
    if (!letter && powRaw) return null
    if (!letter && coefRaw === '') return null
    if (letter) {
      if (v && v !== letter.toLowerCase()) return null
      v = letter.toLowerCase()
    }
    let c = coefRaw === '' ? 1 : coefRaw.includes('/') ? parseNum(coefRaw) : Number(coefRaw)
    if (!isFinite(c)) return null
    if (sign === '-') c = -c
    const pow = letter ? (powRaw ? Number(powRaw) : 1) : 0
    p.set(pow, (p.get(pow) ?? 0) + c)
  }
  for (const [k, c] of p) if (Math.abs(c) < 1e-12) p.delete(k)
  return { v, p }
}

export function degree(p: Poly): number {
  let d = -Infinity
  for (const k of p.keys()) d = Math.max(d, k)
  return d === -Infinity ? 0 : d
}

export function rand(lo: number, hi: number): number {
  return lo + Math.floor(Math.random() * (hi - lo + 1))
}

export function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}
