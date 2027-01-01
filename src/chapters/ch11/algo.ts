/** The chapter's algorithms, written so that widgets can show every step. */

export type Pair = [number, number]

export const divisors = (n: number) => {
  const small: number[] = []
  const large: number[] = []
  for (let j = 1; j * j <= n; j++) {
    if (n % j === 0) {
      small.push(j)
      if (j * j !== n) large.unshift(n / j)
    }
  }
  return [...small, ...large]
}

export const gcd = (m: number, n: number): number => (n === 0 ? m : gcd(n, m % n))

/** Every problem met by Euclid's algorithm, larger number first. Each step to the next pair is one reduction. */
export function euclid(m: number, n: number, mode: 'subtract' | 'divide', limit = 5000): Pair[] {
  let [a, b] = m >= n ? [m, n] : [n, m]
  const out: Pair[] = [[a, b]]
  while (b !== 0 && out.length <= limit) {
    const r = mode === 'divide' ? a % b : a - b
    ;[a, b] = b >= r ? [b, r] : [r, b]
    out.push([a, b])
  }
  return out
}

/** Number of reductions, without listing them. */
export function reductions(m: number, n: number, mode: 'subtract' | 'divide'): number {
  let [a, b] = m >= n ? [m, n] : [n, m]
  let k = 0
  while (b !== 0) {
    k += mode === 'divide' ? 1 : Math.floor(a / b)
    ;[a, b] = [b, a % b]
  }
  return k
}

export function primeFactors(n: number): number[] {
  const out: number[] = []
  let f = 2
  while (n > 1) {
    if (n % f === 0) {
      out.push(f)
      n /= f
    } else f++
  }
  return out
}

export interface Column {
  /** Digits of the two numbers; null when that number has no digit here. */
  x: number | null
  y: number | null
  carryIn: number
  sum: number
  digit: number
  carryOut: number
}

/** Columns of an addition, from right to left. */
export function addColumns(a: number, b: number): Column[] {
  const A = String(a).split('').reverse().map(Number)
  const B = String(b).split('').reverse().map(Number)
  let carry = 0
  return Array.from({ length: Math.max(A.length, B.length) }, (_, i) => {
    const sum = (A[i] ?? 0) + (B[i] ?? 0) + carry
    const c = { x: A[i] ?? null, y: B[i] ?? null, carryIn: carry, sum, digit: sum % 10, carryOut: sum >= 10 ? 1 : 0 }
    carry = c.carryOut
    return c
  })
}
