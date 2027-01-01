import type { Check, QuestionData } from '../../components/Question'
import { M } from '../../components/Tex'
import type { Pt } from '../../lib/geo'
import { pick, rand } from '../../lib/math'
import { co, dist2, quadrant, rootTex, where } from '../../lib/points'
import { pointIs, rootIs } from './checks'

export type Topic = 'quadrant' | 'mirror' | 'distance' | 'midpoint' | 'end' | 'line'

let counter = 0
const nz = (lo: number, hi: number): number => rand(lo, hi) || nz(lo, hi)
const pt = (k = 9): Pt => [rand(-k, k), rand(-k, k)]
const same = (a: Pt, b: Pt) => a[0] === b[0] && a[1] === b[1]
const point = (label: string, p: Pt): Check => ({ kind: 'custom', fields: [{ label, placeholder: 'like (3, -4)', check: pointIs(...p) }] })
const PLACES = ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV', 'on the x-axis', 'on the y-axis']

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen1-${topic}-${counter++}`, noTrack: true }
  switch (topic) {
    case 'quadrant': {
      const p = pick<Pt>([[nz(-9, 9), nz(-9, 9)], [nz(-9, 9), nz(-9, 9)], [nz(-9, 9), nz(-9, 9)], [nz(-9, 9), 0], [0, nz(-9, 9)]])
      const correct = quadrant(p) ? quadrant(p) - 1 : p[1] === 0 ? 4 : 5
      const sign = (v: number) => (v === 0 ? '0' : v > 0 ? 'positive' : 'negative')
      return { ...base, text: `Where does the point ${co(p)} lie?`, check: { kind: 'mcq', options: PLACES, correct }, hints: ['Look at the signs. Is one of the numbers 0?'], steps: [`x is ${sign(p[0])}, and y is ${sign(p[1])}.`, `So the point lies ${where(p)}.`] }
    }
    case 'mirror': {
      const p: Pt = [nz(-9, 9), nz(-9, 9)]
      const axis = pick(['x', 'y'])
      const q: Pt = axis === 'x' ? [p[0], -p[1]] : [-p[0], p[1]]
      return { ...base, text: `The point P ${co(p)} is reflected in the ${axis}-axis. Find its image.`, check: point('P′ =', q), hints: [`In the ${axis}-axis, only the ${axis === 'x' ? 'y' : 'x'}-coordinate changes its sign.`], steps: [`The ${axis}-coordinate stays the same: ${axis === 'x' ? p[0] : p[1]}.`, `The other one changes its sign. So P′ = ${co(q)}.`] }
    }
    case 'distance': {
      const a = pt(7)
      const [dx, dy] = pick<Pt>([[3, 4], [4, 3], [6, 8], [5, 12], [8, 6], [rand(1, 9), rand(1, 9)], [rand(1, 9), rand(1, 9)], [nz(1, 9), 0]])
      const b: Pt = [a[0] + dx * pick([1, -1]), a[1] + dy * pick([1, -1])]
      const n = dist2(a, b)
      return {
        ...base,
        text: `Find the distance between A ${co(a)} and B ${co(b)}.`,
        check: { kind: 'custom', fields: [{ label: 'AB =', placeholder: 'like √29 or 5.39', check: rootIs(n) }] },
        hints: ['How much does x change? How much does y change?', 'Square both, add, and take the square root.'],
        steps: [`x changes by ${Math.abs(b[0] - a[0])}, and y changes by ${Math.abs(b[1] - a[1])}.`, <M key="2" tex={`AB = \\sqrt{${dx}^2 + ${dy}^2} = \\sqrt{${n}}${rootTex(n) === `\\sqrt{${n}}` ? '' : ` = ${rootTex(n)}`}${Number.isInteger(Math.sqrt(n)) ? '' : ` \\approx ${Math.sqrt(n).toFixed(2)}`}`} />],
      }
    }
    case 'midpoint': {
      const [a, b] = [pt(), pt()]
      if (same(a, b)) return generate(topic)
      const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      return { ...base, text: `Find the midpoint M of A ${co(a)} and B ${co(b)}.`, check: point('M =', m), hints: ['Take the average of the two x-coordinates, and the average of the two y-coordinates.'], steps: [`The x-coordinates add up to ${a[0] + b[0]}. Half of this is ${m[0]}.`, `The y-coordinates add up to ${a[1] + b[1]}. Half of this is ${m[1]}.`, `M = ${co(m)}`] }
    }
    case 'end': {
      const [a, m] = [pt(8), pt(8)]
      if (same(a, m)) return generate(topic)
      const b: Pt = [2 * m[0] - a[0], 2 * m[1] - a[1]]
      return { ...base, text: `M ${co(m)} is the midpoint of AB, and A is ${co(a)}. Find B.`, check: point('B =', b), hints: ['The step from A to M is the same as the step from M to B.'], steps: [`From A to M, x changes by ${m[0] - a[0]}, and y changes by ${m[1] - a[1]}.`, `Do the same step from M: B = ${co(b)}.`] }
    }
    case 'line': {
      const a = pt(5)
      const [dx, dy] = [nz(-3, 3), nz(-3, 3)]
      const [j, k] = [rand(1, 2), rand(1, 3)]
      const off = pick([0, 0, 1, -1])
      const b: Pt = [a[0] + j * dx, a[1] + j * dy]
      const c: Pt = [b[0] + k * dx, b[1] + k * dy + off]
      const d = [dist2(a, b), dist2(b, c), dist2(a, c)]
      const f = d.map((x) => Math.sqrt(x).toFixed(4))
      return {
        ...base,
        text: `Do the points A ${co(a)}, B ${co(b)} and C ${co(c)} lie on one line?`,
        check: { kind: 'mcq', options: ['Yes', 'No'], correct: off === 0 ? 0 : 1 },
        hints: ['Find AB, BC and AC.', 'Is the sum of the two shorter distances equal to the longest one? Use four decimals.'],
        steps: [<M key="1" tex={`AB = ${rootTex(d[0])} \\approx ${f[0]}, \\; BC = ${rootTex(d[1])} \\approx ${f[1]}, \\; AC = ${rootTex(d[2])} \\approx ${f[2]}`} />, off === 0 ? 'AB + BC = AC, so the points lie on one line.' : 'The two shorter distances do not add up to the longest one. So the points do not lie on one line.', `From A to B: ${b[0] - a[0]} in x and ${b[1] - a[1]} in y. From B to C: ${c[0] - b[0]} in x and ${c[1] - b[1]} in y. ${off === 0 ? 'These steps have the same direction.' : 'These steps have different directions.'}`],
      }
    }
  }
}
