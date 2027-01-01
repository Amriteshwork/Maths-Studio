import type { QuestionData } from '../../components/Question'
import { numIs } from '../../lib/checkers'
import { pick, rand } from '../../lib/math'

export type Topic = 'angles' | 'sides' | 'midpoint' | 'centroid' | 'trapezium' | 'polygon' | 'must'

const MUST: { t: string; yes: boolean; why: string }[] = [
  { t: 'Both pairs of opposite sides are equal.', yes: true, why: 'This is Theorem 2.' },
  { t: 'Both pairs of opposite angles are equal.', yes: true, why: 'This is Theorem 3.' },
  { t: 'The diagonals bisect each other.', yes: true, why: 'This is Theorem 4.' },
  { t: 'One pair of opposite sides is equal and parallel.', yes: true, why: 'This is Theorem 5.' },
  { t: 'Every pair of adjacent angles adds up to 180°.', yes: true, why: 'Then the opposite angles are equal, so Theorem 3 applies.' },
  { t: 'One pair of opposite sides is parallel, and the other pair is equal.', yes: false, why: 'An isosceles trapezium has this property.' },
  { t: 'The diagonals are equal.', yes: false, why: 'An isosceles trapezium has equal diagonals.' },
  { t: 'The diagonals are perpendicular.', yes: false, why: 'A kite has perpendicular diagonals.' },
  { t: 'One diagonal bisects the other.', yes: false, why: 'In a kite, one diagonal bisects the other.' },
  { t: 'One pair of opposite angles is equal.', yes: false, why: 'A kite has one pair of equal opposite angles.' },
  { t: 'Two pairs of adjacent sides are equal.', yes: false, why: 'A kite has this property.' },
  { t: 'All four sides are equal.', yes: true, why: 'Then the opposite sides are equal, so Theorem 2 applies. It is a rhombus.' },
]

let counter = 0

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen12-${topic}-${counter++}`, noTrack: true }
  const ask = (...f: [string, number][]) => ({ kind: 'custom' as const, fields: f.map(([label, v]) => ({ label, check: numIs(v) })) })
  switch (topic) {
    case 'angles': {
      const x = rand(8, 30)
      const k = rand(2, 4)
      // ∠A = kx + c and ∠B = 180° − ∠A, written as mx + d
      const c = rand(1, 9) * 5 - 20
      const A = k * x + c
      if (A < 20 || A > 160) return generate('angles')
      const m = pick([1, 2].filter((v) => v !== k))
      const d = 180 - A - m * x
      const term = (p: number, q: number) => `${p === 1 ? '' : p}x ${q < 0 ? '−' : '+'} ${Math.abs(q)}`
      if (c === 0 || d === 0) return generate('angles')
      return {
        ...base,
        text: `In the parallelogram ABCD, ∠A = (${term(k, c)})° and ∠B = (${term(m, d)})°. Find x and ∠C.`,
        check: ask(['x =', x], ['∠C, in degrees:', A]),
        hints: ['Adjacent angles of a parallelogram add up to 180°.', 'Opposite angles are equal.'],
        steps: [`${k === 1 ? '' : k}x + ${m === 1 ? '' : m}x ${c + d < 0 ? '−' : '+'} ${Math.abs(c + d)} = 180, so ${k + m}x = ${180 - c - d} and x = ${x}.`, `∠C = ∠A = ${k} × ${x} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${A}°.`],
      }
    }
    case 'sides': {
      const [a, b] = [rand(4, 20), rand(4, 20)]
      if (a === b) return generate('sides')
      const e = rand(3, 15)
      return {
        ...base,
        text: `ABCD is a parallelogram with perimeter ${2 * (a + b)} cm and AB = ${a} cm. Its diagonals meet at E, and AE = ${e} cm. Find BC and AC.`,
        check: ask(['BC, in cm:', b], ['AC, in cm:', 2 * e]),
        hints: ['Opposite sides are equal.', 'The diagonals bisect each other.'],
        steps: [`AB + BC is half of the perimeter: ${a + b} cm. So BC = ${a + b} − ${a} = ${b} cm.`, `E is the midpoint of AC. So AC = 2 × ${e} = ${2 * e} cm.`],
      }
    }
    case 'midpoint': {
      const s = [rand(5, 15), rand(5, 15), rand(5, 15)].map((v) => 2 * v)
      const [x, y, z] = [...s].sort((p, q) => p - q)
      if (x + y <= z) return generate('midpoint')
      return {
        ...base,
        text: `In ∆ABC, AB = ${s[0]} cm, BC = ${s[1]} cm and CA = ${s[2]} cm. P, Q and R are the midpoints of AB, AC and BC. Find PQ and the perimeter of ∆PQR.`,
        check: ask(['PQ, in cm:', s[1] / 2], ['Perimeter of ∆PQR, in cm:', (s[0] + s[1] + s[2]) / 2]),
        hints: ['PQ joins the midpoints of AB and AC. Which side is the third side?'],
        steps: [`PQ = BC ÷ 2 = ${s[1] / 2} cm.`, `QR = AB ÷ 2 = ${s[0] / 2} cm and PR = CA ÷ 2 = ${s[2] / 2} cm. Together: ${(s[0] + s[1] + s[2]) / 2} cm, half of the perimeter of ∆ABC.`],
      }
    }
    case 'centroid': {
      const t = rand(2, 12)
      const whole = Math.random() < 0.5
      return whole
        ? {
            ...base,
            text: `The median AR of ∆ABC is ${3 * t} cm long. M is the centroid. Find AM and MR.`,
            check: ask(['AM, in cm:', 2 * t], ['MR, in cm:', t]),
            hints: ['AM : MR = 2 : 1, so the median has 3 equal parts.'],
            steps: [`One part is ${3 * t} ÷ 3 = ${t} cm.`, `AM has 2 parts: ${2 * t} cm. MR has 1 part: ${t} cm.`],
          }
        : {
            ...base,
            text: `M is the centroid of ∆ABC, and Q is the midpoint of AC. BM = ${2 * t} cm. Find MQ and BQ.`,
            check: ask(['MQ, in cm:', t], ['BQ, in cm:', 3 * t]),
            hints: ['BM : MQ = 2 : 1'],
            steps: [`MQ is half of BM: ${t} cm.`, `BQ = BM + MQ = ${2 * t} + ${t} = ${3 * t} cm.`],
          }
    }
    case 'trapezium': {
      const a = rand(3, 20)
      const b = a + 2 * rand(1, 8)
      const m = (a + b) / 2
      return Math.random() < 0.5
        ? {
            ...base,
            text: `In the trapezium ABCD, AB ∥ DC, AB = ${a} cm and DC = ${b} cm. E and F are the midpoints of AD and BC. Find EF.`,
            check: ask(['EF, in cm:', m]),
            hints: ['EF is the average of the two parallel sides.'],
            steps: [`EF = (${a} + ${b}) ÷ 2 = ${m} cm.`],
          }
        : {
            ...base,
            text: `In the trapezium ABCD, AB ∥ DC and AB = ${a} cm. E and F are the midpoints of AD and BC, and EF = ${m} cm. Find DC.`,
            check: ask(['DC, in cm:', b]),
            hints: ['EF = (AB + DC) ÷ 2'],
            steps: [`AB + DC = 2 × ${m} = ${2 * m} cm.`, `DC = ${2 * m} − ${a} = ${b} cm.`],
          }
    }
    case 'polygon': {
      const n = rand(5, 15)
      return {
        ...base,
        text: `Find the sum of the angles and the number of diagonals of a ${n}-gon.`,
        check: ask(['Sum of the angles, in degrees:', (n - 2) * 180], ['Number of diagonals:', (n * (n - 3)) / 2]),
        hints: ['Sum of the angles: (n − 2) × 180°.', 'From each vertex we can draw n − 3 diagonals, and each diagonal has two ends.'],
        steps: [`(${n} − 2) × 180° = ${(n - 2) * 180}°.`, `${n} × ${n - 3} ÷ 2 = ${(n * (n - 3)) / 2} diagonals.`],
      }
    }
    case 'must': {
      const m = pick(MUST)
      return {
        ...base,
        text: `We know this about a convex quadrilateral: “${m.t}” Must it be a parallelogram?`,
        check: { kind: 'mcq', options: ['Yes, always', 'No, not always'], correct: m.yes ? 0 : 1, why: [m.why, m.why] },
        hints: ['Is it one of the four tests? If not, look for a kite or a trapezium with this property.'],
        steps: [m.why],
      }
    }
  }
}
