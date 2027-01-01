import { pq, rat } from '../../lib/rational'

/** TeX of a polynomial from [coefficient, letters], e.g. [[9, 'x^2'], [-24, 'xy']]. */
export function polyTex(terms: [number, string][]): string {
  let s = ''
  for (const [c, v] of terms) {
    if (c === 0) continue
    const a = Math.abs(c)
    const num = v && a === 1 ? '' : a.toString()
    s += (s ? (c < 0 ? ' - ' : ' + ') : c < 0 ? '-' : '') + (num + v || '1')
  }
  return s || '0'
}
/** The same for typing: 9x^2-24xy. */
export const polyText = (terms: [number, string][]) => polyTex(terms).replace(/\s/g, '')
/** TeX of (px + a), with the letter and the constant. */
export const lin = (p: number, a: number, v = 'x', w = '') => polyTex([[p, v], [a, w]])
export const fracTex = (p: number, q: number) => pq(...rat(p, q))

export const factorPairs = (n: number): [number, number][] => {
  const out: [number, number][] = []
  for (let d = 1; d * d <= Math.abs(n); d++) {
    if (n % d) continue
    const e = Math.abs(n) / d
    if (n > 0) out.push([d, e], [-d, -e])
    else out.push([d, -e], [-d, e])
  }
  return out
}
