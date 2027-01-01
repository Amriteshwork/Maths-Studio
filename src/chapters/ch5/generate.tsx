import type { ReactNode } from 'react'
import type { Check, QuestionData } from '../../components/Question'
import { numIs } from '../../lib/checkers'
import { pick, rand } from '../../lib/math'
import { Circ, Parallel } from './figures'

export type Topic = 'chords' | 'parallel' | 'arcs' | 'semicircle' | 'cyclic' | 'centre'

let counter = 0
const field = (label: string, v: number): Check => ({ kind: 'custom', fields: [{ label, placeholder: 'a number', check: numIs(v) }] })
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]
/** Half chords that fit into one circle: [radius, a, b]. */
const PAIRS = [[5, 3, 4], [10, 6, 8], [13, 5, 12], [15, 9, 12], [17, 8, 15], [20, 12, 16], [25, 7, 24], [25, 15, 20], [25, 7, 15], [25, 20, 24], [26, 10, 24]]

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen5-${topic}-${counter++}`, noTrack: true }
  const q = (text: ReactNode, check: Check, hints: string[], steps: ReactNode[], visual?: ReactNode): QuestionData => ({ ...base, text, check, hints, steps, visual })
  switch (topic) {
    case 'chords': {
      const k = rand(1, 3)
      const t = pick(TRIPLES).map((x) => x * k)
      const r = t[2]
      const [d, h] = rand(0, 1) ? [t[0], t[1]] : [t[1], t[0]]
      const hint = 'Radius, distance and half chord form a right-angled triangle. The radius is the hypotenuse.'
      switch (rand(0, 2)) {
        case 0: return q(`The radius of a circle is ${r} cm. A chord is ${d} cm away from the centre. How long is the chord?`, field('Length in cm:', 2 * h), [hint, 'First find half of the chord.'], [`Half chord: √(${r}² − ${d}²) = √${h * h} = ${h}`, `Chord: 2 × ${h} = ${2 * h}`])
        case 1: return q(`The diameter of a circle is ${2 * r} cm. A chord is ${2 * h} cm long. How far is it from the centre?`, field('Distance in cm:', d), [hint, 'Take half of the diameter and half of the chord.'], [`Radius: ${r}. Half chord: ${h}.`, `Distance: √(${r}² − ${h}²) = √${d * d} = ${d}`])
        default: return q(`A chord of length ${2 * h} cm is ${d} cm away from the centre. Find the radius.`, field('Radius in cm:', r), [hint, 'Now the hypotenuse is missing. So add the squares.'], [`Half chord: ${h}`, `Radius: √(${h}² + ${d}²) = √${r * r} = ${r}`])
      }
    }
    case 'parallel': {
      const [r, a, b] = pick(PAIRS)
      const [p, s] = [Math.sqrt(r * r - a * a), Math.sqrt(r * r - b * b)]
      const same = rand(0, 1) === 1
      const res = same ? p - s : p + s
      return q(
        `In a circle with the radius ${r} cm, two parallel chords are ${2 * a} cm and ${2 * b} cm long. They are on ${same ? 'the same side' : 'different sides'} of the centre. How far are they from each other?`,
        field('Distance in cm:', res),
        ['Find the distance of each chord from the centre.', same ? 'Same side: subtract the distances.' : 'Different sides: add the distances.'],
        [`Chord ${2 * a}: √(${r}² − ${a}²) = ${p}`, `Chord ${2 * b}: √(${r}² − ${b}²) = ${s}`, `${p} ${same ? '−' : '+'} ${s} = ${res}`],
        <Parallel r={r} a={b} b={a} same={same} />,
      )
    }
    case 'arcs': {
      const half = rand(20, 80)
      const turn = rand(0, 359)
      const [A, B] = [turn, turn + 2 * half]
      const major = B + rand(25, 335 - 2 * half)
      const fig = (D: number, lines: string, arcs: string) => <Circ title="Arc AB, the centre O and a point D on the circle" on={{ A, B, D }} sweep={[[A, B, '#d97706']]} lines={lines} arcs={arcs} />
      const both = fig(major, 'OA OB DA1 DB1', 'AOB2 ADB1')
      switch (rand(0, 2)) {
        case 0: return q(`The coloured arc AB subtends ${2 * half}° at the centre. How big is ∠ADB?`, field('∠ADB in degrees:', half), ['The angle on the circle is half of the angle at the centre.'], [`∠ADB = ${2 * half}° ÷ 2 = ${half}`], both)
        case 1: return q(`∠ADB = ${half}°. How big is the angle AOB at the centre?`, field('∠AOB in degrees:', 2 * half), ['The angle at the centre is double.'], [`∠AOB = 2 × ${half}° = ${2 * half}`], both)
        default: return q(`The coloured arc AB subtends ${2 * half}° at the centre. D lies on this arc. How big is ∠ADB?`, field('∠ADB in degrees:', 180 - half), ['D is outside the other arc AB. How big is that arc?'], [`The other arc: 360° − ${2 * half}° = ${360 - 2 * half}°`, `∠ADB = ${360 - 2 * half}° ÷ 2 = ${180 - half}`], fig(A + Math.round(half * (0.6 + 0.2 * rand(0, 4))), 'OA OB DA1 DB1', 'ADB1'))
      }
    }
    case 'semicircle': {
      const a = rand(15, 75)
      const fig = <Circ title="Triangle ABC on the diameter AB" on={{ A: 180, B: 0, C: 2 * a }} lines="AB AC1 BC1" areas="ABC1" arcs="BAC2" />
      if (rand(0, 1)) return q(`AB is a diameter, and C is on the circle. ∠BAC = ${a}°. How big is ∠ABC?`, field('∠ABC in degrees:', 90 - a), ['How big is ∠ACB?'], ['∠ACB = 90°, because AB is a diameter.', `∠ABC = 180° − 90° − ${a}° = ${90 - a}`], fig)
      return q(`AB is a diameter, O is the centre, and C is on the circle. ∠BAC = ${a}°. How big is ∠AOC?`, field('∠AOC in degrees:', 180 - 2 * a), ['OA = OC. Which angles of ∆OAC are equal?'], [`∠OCA = ∠OAC = ${a}°`, `∠AOC = 180° − 2 × ${a}° = ${180 - 2 * a}`], <Circ title="Triangle AOC and the diameter AB" on={{ A: 180, B: 0, C: 2 * a }} lines="AB AC1 OC2" arcs="OAC2 AOC1" />)
    }
    case 'cyclic': {
      if (rand(0, 1)) {
        const a = rand(50, 130)
        const ext = rand(0, 1)
        if (ext) return q(`ABCD is a cyclic quadrilateral. The side CD is extended beyond D to E. ∠ABC = ${a}°. How big is ∠ADE?`, field('∠ADE in degrees:', a), ['First find ∠ADC.'], [`∠ADC = 180° − ${a}° = ${180 - a}°`, `∠ADE = 180° − ${180 - a}° = ${a}`])
        return q(`ABCD is a cyclic quadrilateral with ∠A = ${a}°. How big is ∠C?`, field('∠C in degrees:', 180 - a), ['A and C are opposite vertices.'], [`∠C = 180° − ${a}° = ${180 - a}`])
      }
      const x = rand(15, 40)
      const [m, n] = [rand(1, 3), rand(1, 2)]
      const b = rand(-10, 10)
      const A = m * x + b
      const c = 180 - A - n * x
      if (A < 20 || A > 160 || b === 0 || c === 0) return generate(topic)
      const term = (k: number, t: number) => `(${k === 1 ? '' : k}x ${t < 0 ? '−' : '+'} ${Math.abs(t)})°`
      return q(`PQRS is a cyclic quadrilateral with ∠P = ${term(m, b)} and ∠R = ${term(n, c)}. Find x.`, field('x =', x), ['∠P + ∠R = 180°'], [`${m + n}x ${b + c < 0 ? '−' : '+'} ${Math.abs(b + c)} = 180`, `${m + n}x = ${180 - b - c}`, `x = ${x}`])
    }
    case 'centre': {
      const kind = rand(0, 2)
      const g = kind === 0 ? rand(50, 85) : kind === 1 ? 90 : rand(95, 140)
      const a = kind === 0 ? rand(95 - g, 85) : rand(15, 165 - g)
      const c = 180 - g - a
      const ang = pick([[a, g, c], [g, c, a], [c, a, g]])
      const max = Math.max(...ang)
      const fig = <Circ title="Triangle and its circumcircle" on={{ A: 90, B: 90 + 2 * ang[2], C: 90 + 2 * ang[2] + 2 * ang[0] }} lines="AB BC CA OA3- OB3- OC3-" areas="ABC1" />
      return q(`Two angles of a triangle are ${ang[0]}° and ${ang[1]}°. Where is the centre of its circumcircle?`, { kind: 'mcq', options: ['inside the triangle', 'on a side of the triangle', 'outside the triangle'], correct: kind }, ['Find the third angle.', 'Compare the largest angle with 90°.'], [`Third angle: 180° − ${ang[0]}° − ${ang[1]}° = ${ang[2]}°`, `The largest angle is ${max}°. ${kind === 0 ? 'So the triangle is acute-angled, and the centre is inside.' : kind === 1 ? 'So the centre is the midpoint of the hypotenuse.' : 'So the triangle is obtuse-angled, and the centre is outside.'}`, <div key="f">{fig}</div>])
    }
  }
}
