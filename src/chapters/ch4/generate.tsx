import type { Check, QuestionData } from '../../components/Question'
import { M } from '../../components/Tex'
import { pick, rand } from '../../lib/math'
import { ratIs } from '../ch3/checks'
import { expanded, factored, simplified } from './checks'
import { lin, polyTex } from './steps'

export type Topic = 'squares' | 'factor' | 'mental' | 'split' | 'cubes' | 'fractions'

let counter = 0
const nz = (lo: number, hi: number): number => rand(lo, hi) || nz(lo, hi)
const field = (label: string, check: (s: string) => { ok: boolean; msg?: string }, placeholder: string): Check => ({ kind: 'custom', fields: [{ label, placeholder, check }] })
const tx = (lines: string[]) => lines.map((l, i) => <M key={i} tex={l} />)
/** 3x, but x and not 1x */
const n1 = (n: number, v: string) => (Math.abs(n) === 1 ? '' : Math.abs(n)) + v
/** TeX of our simple polynomials can be typed as it is. */
const typed = (tex: string) => tex.replace(/\s/g, '')
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a))
const SUM = 'like 9x^2 - 6xy + y^2'
const PROD = 'like (x + 2)(x - 5)'

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen4-${topic}-${counter++}`, noTrack: true }
  switch (topic) {
    case 'squares': {
      const [p, q] = [rand(1, 9), nz(-9, 9)]
      if (rand(0, 2)) {
        const res = polyTex([[p * p, 'x^2'], [2 * p * q, 'xy'], [q * q, 'y^2']])
        const t = `(${lin(p, q, 'x', 'y')})^2`
        return { ...base, text: <>Expand <M tex={t} />.</>, check: field('Result:', expanded(typed(res)), SUM), hints: ['First squared, twice the product, second squared.'], steps: tx([`${t} = (${n1(p, 'x')})^2 ${q < 0 ? '-' : '+'} 2(${n1(p, 'x')})(${n1(q, 'y')}) + (${n1(q, 'y')})^2`, `= ${res}`]) }
      }
      const r = nz(-5, 5)
      const t = polyTex([[p, 'a'], [q, 'b'], [r, 'c']])
      const res = polyTex([[p * p, 'a^2'], [q * q, 'b^2'], [r * r, 'c^2'], [2 * p * q, 'ab'], [2 * q * r, 'bc'], [2 * r * p, 'ca']])
      return { ...base, text: <>Expand <M tex={`(${t})^2`} />.</>, check: field('Result:', expanded(typed(res)), 'six terms'), hints: ['Three squares and three double products.', 'Take the signs along: a minus belongs to its term.'], steps: [`Squares: ${n1(p * p, 'a²')}, ${n1(q * q, 'b²')}, ${n1(r * r, 'c²')}. They are never negative.`, <M key="1" tex={`= ${res}`} />] }
    }
    case 'factor': {
      const [p, q] = [rand(1, 9), rand(1, 9)]
      if (gcd(p, q) > 1) return generate(topic)
      const kind = pick(['+', '-', 'd'] as const)
      const k = pick([1, 1, 2, 3, 5])
      const K = k === 1 ? '' : String(k)
      const inner: [number, string][] = kind === 'd' ? [[p * p, 'x^2'], [-q * q, 'y^2']] : [[p * p, 'x^2'], [(kind === '-' ? -2 : 2) * p * q, 'xy'], [q * q, 'y^2']]
      const res = kind === 'd' ? `${K}(${lin(p, q, 'x', 'y')})(${lin(p, -q, 'x', 'y')})` : `${K}(${lin(p, kind === '-' ? -q : q, 'x', 'y')})^2`
      return {
        ...base,
        text: <>Factorise <M tex={polyTex(inner.map(([c, v]) => [c * k, v]))} /> completely.</>,
        check: field('Product:', factored(typed(res)), 'like 2(3x + y)^2'),
        hints: [k > 1 ? 'First take out a common factor.' : 'Which terms are squares?', kind === 'd' ? 'Two squares with a minus: a² − b² = (a + b)(a − b).' : 'Test the middle term: is it twice the product?'],
        steps: tx([...(k > 1 ? [`${k}(${polyTex(inner)})`] : []), `${n1(p * p, 'x^2')} = (${n1(p, 'x')})^2 \\text{ and } ${n1(q * q, 'y^2')} = (${n1(q, 'y')})^2`, `= ${res}`]),
      }
    }
    case 'mental': {
      const kind = pick(['sq', 'pm', 'five', 'cube'] as const)
      if (kind === 'five') {
        const n = rand(1, 14)
        const N = 10 * n + 5
        return { ...base, text: `Calculate ${N}² in your head.`, check: field('Result:', ratIs(N * N), 'a number'), hints: ['a² = (a + 5)(a − 5) + 25'], steps: [`${n} × ${n + 1} = ${n * (n + 1)}`, `Write 25 after it: ${N}² = ${N * N}`] }
      }
      const R = kind === 'cube' ? 10 * rand(1, 10) : pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 200, 300])
      const d = kind === 'cube' ? rand(1, 2) : rand(1, 4)
      if (kind === 'pm') return { ...base, text: `Calculate ${R + d} × ${R - d} with an identity.`, check: field('Result:', ratIs(R * R - d * d), 'a number'), hints: ['Which number is exactly in the middle?'], steps: [`(${R} + ${d})(${R} − ${d}) = ${R}² − ${d}²`, `= ${R * R} − ${d * d} = ${R * R - d * d}`] }
      const s = pick([1, -1])
      const n = R + s * d
      const g = s > 0 ? '+' : '−'
      if (kind === 'sq') return { ...base, text: `Calculate ${n}² with an identity.`, check: field('Result:', ratIs(n * n), 'a number'), hints: [`${n} = ${R} ${g} ${d}`], steps: [`${R}² ${g} 2 × ${R} × ${d} + ${d}²`, `= ${R * R} ${g} ${2 * R * d} + ${d * d} = ${n * n}`] }
      return { ...base, text: `Calculate ${n}³ with an identity.`, check: field('Result:', ratIs(n ** 3), 'a number'), hints: [`${n} = ${R} ${g} ${d}`, `(a ${g} b)³ = a³ ${g} 3a²b + 3ab² ${g} b³`], steps: [`${R}³ ${g} 3 × ${R}² × ${d} + 3 × ${R} × ${d}² ${g} ${d}³`, `= ${R ** 3} ${g} ${3 * R * R * d} + ${3 * R * d * d} ${g} ${d ** 3} = ${n ** 3}`] }
    }
    case 'split': {
      const [p, q] = rand(0, 1) ? [1, 1] : [rand(1, 3), rand(1, 4)]
      const [a, b] = [nz(-9, 9), nz(-9, 9)]
      if (gcd(p, a) > 1 || gcd(q, b) > 1 || p * b + a * q === 0) return generate(topic)
      const [m, n] = [p * b, a * q]
      const res = `(${lin(p, a)})(${lin(q, b)})`
      const t = polyTex([[p * q, 'x^2'], [m + n, 'x'], [a * b, '']])
      const P = p * q * a * b
      return {
        ...base,
        text: <>Factorise <M tex={t} />.</>,
        check: field('Product:', factored(typed(res)), PROD),
        hints: [p * q === 1 ? `Find two numbers with the sum ${m + n} and the product ${P}.` : `First number times last number: ${P}. Find two numbers with this product and the sum ${m + n}.`],
        steps: tx([`${m < 0 ? `(${m})` : m} + ${n < 0 ? `(${n})` : n} = ${m + n} \\text{ and } ${m < 0 ? `(${m})` : m} \\times ${n < 0 ? `(${n})` : n} = ${P}`, polyTex([[p * q, 'x^2'], [m, 'x'], [n, 'x'], [a * b, '']]), `= ${res}`]),
      }
    }
    case 'cubes': {
      const [p, q] = [rand(1, 5), nz(-5, 5)]
      if (gcd(p, q) > 1) return generate(topic)
      const g = q < 0 ? '-' : '+'
      const l = lin(p, q, 'x', 'y')
      if (rand(0, 1)) {
        const res = polyTex([[p ** 3, 'x^3'], [3 * p * p * q, 'x^2y'], [3 * p * q * q, 'xy^2'], [q ** 3, 'y^3']])
        return { ...base, text: <>Expand <M tex={`(${l})^3`} />.</>, check: field('Result:', expanded(typed(res)), 'four terms'), hints: ['The numbers in front are 1, 3, 3, 1.', 'With a minus, the signs change: +, −, +, −.'], steps: tx([`(${n1(p, 'x')})^3 ${g} 3(${n1(p, 'x')})^2(${n1(q, 'y')}) + 3(${n1(p, 'x')})(${n1(q, 'y')})^2 ${g} (${n1(q, 'y')})^3`, `= ${res}`]) }
      }
      const res = `(${l})(${polyTex([[p * p, 'x^2'], [-p * q, 'xy'], [q * q, 'y^2']])})`
      return { ...base, text: <>Factorise <M tex={polyTex([[p ** 3, 'x^3'], [q ** 3, 'y^3']])} />.</>, check: field('Product:', factored(typed(res)), 'two factors'), hints: [q < 0 ? 'a³ − b³ = (a − b)(a² + ab + b²)' : 'a³ + b³ = (a + b)(a² − ab + b²)'], steps: tx([`(${n1(p, 'x')})^3 ${g} (${n1(q, 'y')})^3`, `= ${res}`]) }
    }
    case 'fractions': {
      const [c, a, b] = [nz(-7, 7), nz(-7, 7), nz(-7, 7)]
      const k = pick([1, 1, 2, 3])
      if (a === b) return generate(topic)
      const K = k === 1 ? '' : String(k)
      const quad = (u: number, v: number, f = 1): string => polyTex([[f, 'x^2'], [f * (u + v), 'x'], [f * u * v, '']])
      const L = (n: number) => `(${lin(1, n)})`
      const last = k === 1 ? `\\dfrac{${lin(1, a)}}{${lin(1, b)}}` : `\\dfrac{${lin(1, a)}}{${K}${L(b)}}`
      return {
        ...base,
        text: <>Simplify <M tex={`\\dfrac{${quad(c, a)}}{${quad(c, b, k)}}`} />. The denominator is not 0.</>,
        check: field('Result:', simplified(`${L(a)}/(${K}${L(b)})`, { x: -c }), 'like (x + 1)/(x - 2)'),
        hints: ['Factorise the top and the bottom.', `Both have the factor ${lin(1, c).replace('-', '−')}.`],
        steps: tx([`\\dfrac{${L(c)}${L(a)}}{${K}${L(c)}${L(b)}}`, `= ${last}`]),
      }
    }
  }
}
