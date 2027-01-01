import type { Pt } from '../../lib/geo'

/** Number and triangle helpers for the propositions chapter. */

export function smallestFactor(n: number): number {
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return d
  return n
}

export const isPrime = (n: number) => Number.isInteger(n) && n > 1 && smallestFactor(n) === n

export function factorPairs(n: number): [number, number][] {
  const out: [number, number][] = []
  for (let d = 1; d * d <= n; d++) if (n % d === 0) out.push([d, n / d])
  return out
}

export const factorCount = (n: number) => factorPairs(n).reduce((t, [a, b]) => t + (a === b ? 1 : 2), 0)

export const isSquare = (n: number) => n >= 0 && Number.isInteger(Math.sqrt(n))

const rad = (deg: number) => (deg * Math.PI) / 180

/** Triangle with BC = 10 on the x-axis and the given angles (degrees) at B and C. */
export function triangleFromAngles(B: number, C: number) {
  const A = 180 - B - C
  const AB = (10 * Math.sin(rad(C))) / Math.sin(rad(A))
  const AC = (10 * Math.sin(rad(B))) / Math.sin(rad(A))
  const pts: { A: Pt; B: Pt; C: Pt } = { B: [0, 0], C: [10, 0], A: [AB * Math.cos(rad(B)), AB * Math.sin(rad(B))] }
  return { A, AB, AC, pts }
}

/** Incentre I, and the points E (on AC) and F (on AB) where the bisectors from B and C meet the opposite sides. */
export function bisectorPoints(B: number, C: number) {
  const { A, AB, AC, pts } = triangleFromAngles(B, C)
  const on = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  const E = on(pts.A, pts.C, AB / (AB + 10)) // AE : EC = AB : BC
  const F = on(pts.A, pts.B, AC / (AC + 10)) // AF : FB = AC : BC
  const sum = AB + AC + 10
  const I: Pt = [(AC * pts.B[0] + AB * pts.C[0] + 10 * pts.A[0]) / sum, (10 * pts.A[1]) / sum]
  const d = (p: Pt, q: Pt) => Math.hypot(p[0] - q[0], p[1] - q[1])
  return { A, AB, AC, pts: { ...pts, E, F, I }, IE: d(I, E), IF: d(I, F) }
}
