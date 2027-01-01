/** The value of a typed formula in n, such as 3n − 1, 2·5^(n−1), (3/4)^n or n(n+1)/2. NaN if it cannot be read. */
export function formulaAt(raw: string, n: number): number {
  const s = raw
    .toLowerCase()
    .replace(/[−–—]/g, '-')
    .replace(/[×·*]/g, '*')
    .replace(/÷/g, '/')
    .replace(/[{[]/g, '(')
    .replace(/[}\]]/g, ')')
    .replace(/²/g, '^2')
    .replace(/sqrt/g, '√')
    .replace(/\s/g, '')
  let i = 0
  const sum = (): number => {
    let v = product()
    while (s[i] === '+' || s[i] === '-') v = s[i++] === '+' ? v + product() : v - product()
    return v
  }
  const product = (): number => {
    let v = signed()
    for (;;) {
      if (s[i] === '*') { i++; v *= signed() }
      else if (s[i] === '/') { i++; v /= signed() }
      else if (i < s.length && /[\d.n(√]/.test(s[i])) v *= power()
      else return v
    }
  }
  const signed = (): number => (s[i] === '-' ? (i++, -signed()) : s[i] === '+' ? (i++, signed()) : power())
  const power = (): number => {
    const v = atom()
    if (s[i] !== '^') return v
    i++
    return v ** signed()
  }
  const atom = (): number => {
    if (s[i] === '√') { i++; return Math.sqrt(atom()) }
    if (s[i] === 'n') { i++; return n }
    if (s[i] === '(') { i++; const v = sum(); if (s[i++] !== ')') return NaN; return v }
    const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/)
    if (!m) { i = Infinity; return NaN }
    i += m[0].length
    return Number(m[0])
  }
  const v = sum()
  return i === s.length ? v : NaN
}

/** The first n terms of an AP and of a GP. */
export const ap = (a: number, d: number, n: number) => Array.from({ length: n }, (_, i) => a + i * d)
export const gp = (a: number, r: number, n: number) => Array.from({ length: n }, (_, i) => a * r ** i)
/** The sums of the first 1, 2, 3, … terms. */
export const sums = (t: number[]) => t.reduce<number[]>((s, x) => [...s, (s[s.length - 1] ?? 0) + x], [])
/** All rhythms with n beats, made of short (1 beat) and long (2 beats) syllables. */
export const rhythms = (n: number): number[][] => (n < 0 ? [] : n === 0 ? [[]] : [...rhythms(n - 1).map((r) => [...r, 1]), ...rhythms(n - 2).map((r) => [...r, 2])])
/** Regions of a circle when n points on it are joined in the most general way. */
export const regions = (n: number) => 1 + (n * (n - 1)) / 2 + (n * (n - 1) * (n - 2) * (n - 3)) / 24
