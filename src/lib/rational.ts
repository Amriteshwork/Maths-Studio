/** Exact fractions [p, q] with q > 0, and their decimal expansions. */
export type Rat = [number, number]

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

/** Lowest terms, with the sign in the numerator. */
export function rat(p: number, q = 1): Rat {
  const g = (gcd(p, q) || 1) * (q < 0 ? -1 : 1)
  return [p / g || 0, q / g]
}
export const add = (a: Rat, b: Rat) => rat(a[0] * b[1] + b[0] * a[1], a[1] * b[1])
export const sub = (a: Rat, b: Rat) => add(a, [-b[0], b[1]])
export const mul = (a: Rat, b: Rat) => rat(a[0] * b[0], a[1] * b[1])
export const div = (a: Rat, b: Rat) => rat(a[0] * b[1], a[1] * b[0])
export const val = (a: Rat) => a[0] / a[1]
export const eq = (a: Rat, b: Rat) => a[0] * b[1] === b[0] * a[1]
export const mean = (a: Rat, b: Rat) => mul(add(a, b), [1, 2])

/** TeX of p/q exactly as given, without reducing. */
export const pq = (p: number, q: number) => (q === 1 ? String(p) : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`)
export const tex = (a: Rat) => pq(a[0], a[1])
/** In brackets if negative, for use after an operation sign. */
export const texIn = (a: Rat) => (a[0] < 0 ? `\\left(${tex(a)}\\right)` : tex(a))
/** Plain text such as −3/4. */
export const plain = (a: Rat) => `${a[0] < 0 ? '−' : ''}${Math.abs(a[0])}${a[1] === 1 ? '' : `/${a[1]}`}`

/** Read "3/4", "-3/4", "1 1/2", "3.1415" or "7" exactly. Null if it cannot be read. */
export function readRat(raw: string): Rat | null {
  const s = raw.trim().replace(/[−–—]/g, '-').replace(/\s*\/\s*/g, '/').replace(/^([+-])\s+/, '$1')
  const mixed = s.match(/^([+-]?)(\d+)\s+(\d+)\/(\d+)$/)
  if (mixed) {
    const [w, a, b] = mixed.slice(2).map(Number)
    return b ? rat((mixed[1] === '-' ? -1 : 1) * (w * b + a), b) : null
  }
  const f = s.match(/^([+-]?\d+)(?:\/(-?\d+))?$/)
  if (f) {
    const q = Number(f[2] ?? 1)
    return q ? rat(Number(f[1]), q) : null
  }
  const d = s.match(/^([+-]?)(\d*)\.(\d{1,12})$/)
  return d ? rat((d[1] === '-' ? -1 : 1) * Number(d[2] + d[3]), 10 ** d[3].length) : null
}

export interface Row {
  /** Remainder before this step, the digit, and the remainder after it. */
  from: number
  digit: number
  to: number
}
export interface Decimal {
  int: number
  /** Digits that do not repeat, and the repeating block ("" if the decimal ends). */
  pre: string
  rep: string
  rows: Row[]
  /** Index of the row where the loop begins, or -1. */
  loop: number
}

/** Long division of p by q (p ≥ 0), until the remainder is 0 or comes back. */
export function expand(p: number, q: number): Decimal {
  const int = Math.floor(p / q)
  const rows: Row[] = []
  let r = p % q
  while (r !== 0 && !rows.some((x) => x.from === r)) {
    const digit = Math.floor((10 * r) / q)
    const to = (10 * r) % q
    rows.push({ from: r, digit, to })
    r = to
  }
  const loop = r === 0 ? -1 : rows.findIndex((x) => x.from === r)
  const digits = rows.map((x) => x.digit).join('')
  return { int, pre: loop < 0 ? digits : digits.slice(0, loop), rep: loop < 0 ? '' : digits.slice(loop), rows, loop }
}

/** TeX such as 0.1\overline{6}. */
export const decTex = (d: { int: number | string; pre: string; rep: string }) => `${d.int}${d.pre || d.rep ? '.' : ''}${d.pre}${d.rep ? `\\overline{${d.rep}}` : ''}`

export function factors(n: number): number[] {
  const out: number[] = []
  for (let d = 2; d * d <= n; d++) while (n % d === 0) { out.push(d); n /= d }
  return n > 1 ? [...out, n] : out
}
/** TeX such as 2^3 \times 5. */
export function factorTex(n: number): string {
  const f = factors(n)
  return f.length ? [...new Set(f)].map((p) => { const k = f.filter((x) => x === p).length; return k > 1 ? `${p}^{${k}}` : String(p) }).join(' \\times ') : '1'
}
