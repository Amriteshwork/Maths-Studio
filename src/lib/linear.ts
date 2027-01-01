/** Linear equations in two variables, with exact fractions. */

export const igcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : igcd(b, a % b))

/** A fraction in lowest terms with a positive denominator. */
export interface Frac {
  n: number
  d: number
}
export const frac = (n: number, d = 1): Frac => {
  const g = igcd(n, d) || 1
  const s = d < 0 ? -1 : 1
  return { n: (s * n) / g || 0, d: (s * d) / g }
}
export const mul = (a: Frac, b: Frac) => frac(a.n * b.n, a.d * b.d)
export const minus = (a: Frac, b: Frac) => frac(a.n * b.d - b.n * a.d, a.d * b.d)
export const val = (f: Frac) => f.n / f.d
export const ftex = (f: Frac) => (f.d === 1 ? `${f.n}` : `${f.n < 0 ? '-' : ''}\\frac{${Math.abs(f.n)}}{${f.d}}`)
export const ftext = (f: Frac) => (f.d === 1 ? `${f.n}` : `${f.n}/${f.d}`)

/** ax + by = c */
export type Eq = [number, number, number]

/** TeX for ax + by, leaving out zero terms. */
export function lhs(a: number, b: number, x = 'x', y = 'y'): string {
  const term = (k: number, v: string) => (Math.abs(k) === 1 ? '' : Math.abs(k)) + v
  let s = a === 0 ? '' : (a < 0 ? '-' : '') + term(a, x)
  if (b !== 0) s += (s ? (b < 0 ? ' - ' : ' + ') : b < 0 ? '-' : '') + term(b, y)
  return s || '0'
}
export const etex = ([a, b, c]: Eq, x = 'x', y = 'y') => `${lhs(a, b, x, y)} = ${c}`

export type Outcome = { kind: 'one'; x: Frac; y: Frac } | { kind: 'none' } | { kind: 'many' }

/** Solve a pair of equations with whole-number coefficients. */
export function solve([a, b, c]: Eq, [d, e, f]: Eq): Outcome {
  const D = a * e - b * d
  if (D !== 0) return { kind: 'one', x: frac(c * e - b * f, D), y: frac(a * f - c * d, D) }
  return c * e - b * f === 0 && a * f - c * d === 0 ? { kind: 'many' } : { kind: 'none' }
}

/** Read an equation such as "2x + 3y = 850" or "y = 3x - 1". Returns a, b, c for a·v + b·w = c. */
export function parseEq(raw: string, v: string, w: string): Eq | null {
  const sides = raw.replace(/[−–—]/g, '-').replace(/[₹*×·\s]/g, '').replace(/(\d),(\d)/g, '$1$2').toLowerCase().split('=')
  if (sides.length !== 2) return null
  const out: Eq = [0, 0, 0]
  for (const [i, side] of sides.entries()) {
    const terms = side.match(/[+-]?[^+-]+/g)
    if (!terms || terms.join('') !== side) return null
    for (const t of terms) {
      const m = t.match(/^([+-]?)(\d*\.?\d*)(?:\/(\d+))?([a-z])?(?:\/(\d+))?$/)
      if (!m || (!m[2] && !m[4])) return null
      let k = (m[2] ? Number(m[2]) : 1) / Number(m[3] ?? 1) / Number(m[5] ?? 1)
      if (!isFinite(k)) return null
      if (m[1] === '-') k = -k
      if (i === 1) k = -k
      if (!m[4]) out[2] -= k
      else if (m[4] === v) out[0] += k
      else if (m[4] === w) out[1] += k
      else return null
    }
  }
  return out
}

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b))
/** Do two equations have the same line (one is a multiple of the other)? */
export const sameLine = ([a, b, c]: Eq, [d, e, f]: Eq) => near(a * e, b * d) && near(a * f, c * d) && near(b * f, c * e) && (a !== 0 || b !== 0) && (d !== 0 || e !== 0)
