import type { Check, QuestionData } from '../../components/Question'
import { M } from '../../components/Tex'
import { pick, rand } from '../../lib/math'
import { decTex, expand, factors, factorTex, mean, plain, pq, rat, tex, texIn, type Rat } from '../../lib/rational'
import { between, ratIs } from './checks'
import { opSteps, repeatSteps } from './steps'

export type Topic = 'integers' | 'fractions' | 'between' | 'predict' | 'convert' | 'roots'

let counter = 0
const nz = (lo: number, hi: number): number => rand(lo, hi) || nz(lo, hi)
const neg = (n: number) => String(n).replace('-', '−')
const par = (n: number) => (n < 0 ? `(${neg(n)})` : String(n))
const field = (label: string, check: (s: string) => { ok: boolean; msg?: string }, placeholder: string): Check => ({ kind: 'custom', fields: [{ label, placeholder, check }] })

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen3-${topic}-${counter++}`, noTrack: true }
  switch (topic) {
    case 'integers': {
      const [a, b] = [nz(-12, 12), nz(-12, 12)]
      const op = pick(['+', '−', '×', '÷'] as const)
      const first = op === '÷' ? a * b : a
      const res = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a
      const why = op === '+' ? (a * b > 0 ? 'Both have the same sign. Add the sizes and keep the sign.' : 'The signs are different. Take the difference of the sizes, with the sign of the larger one.') : op === '−' ? `Subtracting is adding the opposite: ${neg(a)} + ${par(-b)}.` : first * b > 0 ? 'Equal signs give a fortune (+).' : 'Different signs give a debt (−).'
      return { ...base, text: `Calculate: ${par(first)} ${op} ${par(b)}`, check: field('Result:', ratIs(res), 'a number'), hints: ['Think of fortunes and debts.'], steps: [why, `${par(first)} ${op} ${par(b)} = ${neg(res)}`] }
    }
    case 'fractions': {
      const f = (): Rat => rat(nz(-9, 9), rand(2, 12))
      const [a, b] = [f(), f()]
      const op = pick(['+', '−', '×', '÷'] as const)
      const { lines, res } = opSteps(a, b, op)
      return { ...base, text: <>Calculate: <M tex={lines[0]} /></>, check: field('Result:', ratIs(...res), 'like -3/4'), hints: [op === '+' || op === '−' ? 'Find a common denominator.' : op === '×' ? 'Multiply the numerators, and multiply the denominators.' : 'Multiply by the reciprocal of the second fraction.'], steps: lines.slice(1).map((l, i) => <M key={i} tex={l} />) }
    }
    case 'between': {
      const a = rat(nz(-9, 9), rand(2, 9))
      const b = rat(a[0] * 12 + a[1] * rand(1, 7), a[1] * 12)
      const n = rand(1, 3)
      const m = mean(a, b)
      const list = [m, mean(a, m), mean(m, b)].slice(0, n)
      return {
        ...base,
        text: <>Find {n === 1 ? 'a rational number' : `${n} different rational numbers`} between <M tex={tex(a)} /> and <M tex={tex(b)} />.</>,
        check: field(n === 1 ? 'Number:' : 'Numbers:', between(a, b, n), n === 1 ? 'like 3/4' : 'like 1/8, 1/5'),
        hints: ['Take the average, or use a large common denominator.'],
        steps: [<M key="0" tex={`\\left(${tex(a)} + ${texIn(b)}\\right) \\div 2 = ${tex(m)}`} />, ...(n > 1 ? ['Now take the average of this number and one of the ends.'] : []), `For example: ${list.map(plain).join(', ')}`],
      }
    }
    case 'predict': {
      const q = pick([6, 8, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 30, 32, 35, 40, 44, 45, 50, 60, 64, 75, 80, 125])
      const p = rand(1, q - 1)
      const [a, b] = rat(p, q)
      const other = factors(b).filter((x) => x !== 2 && x !== 5)
      return {
        ...base,
        text: <>Does the decimal of <M tex={pq(p, q)} /> terminate or repeat?</>,
        check: { kind: 'mcq', options: ['It terminates.', 'It repeats.'], correct: other.length ? 1 : 0 },
        hints: ['First reduce the fraction.', 'Then find the prime factors of the denominator.'],
        steps: [<M key="0" tex={`${pq(p, q)}${b === q ? '\\text{ is in lowest terms}' : ` = ${pq(a, b)}`}`} />, <M key="1" tex={`${b} = ${factorTex(b)}`} />, other.length ? `There is the factor ${other[0]}. So the decimal repeats.` : 'There are only the factors 2 and 5. So the decimal terminates.', <M key="3" tex={`${pq(a, b)} = ${decTex(expand(a, b))}`} />],
      }
    }
    case 'convert': {
      const pre = Array.from({ length: rand(0, 2) }, () => rand(0, 9)).join('')
      let rep = String(pick([rand(1, 8), rand(10, 98)]))
      if (rep.length === 2 && rep[0] === rep[1]) rep = rep[0]
      if (pre.endsWith(rep.slice(-1))) return generate(topic) // otherwise the block could start earlier
      const int = String(rand(0, 3))
      const { lines, res } = repeatSteps(int, pre, rep)
      return { ...base, text: <>Write <M tex={decTex({ int, pre, rep })} /> as a fraction.</>, check: field('Fraction:', ratIs(...res, true), 'like 7/12'), hints: ['Call the number x. Move the block right after the decimal point.', 'Move the point by one more block, and subtract.'], steps: lines.map(([l, why], i) => <div key={i}><M tex={l} /><div className="small muted">{why}</div></div>) }
    }
    case 'roots': {
      const k = rand(2, 12)
      const n = pick([k * k, k * k, rand(2, 150)])
      const w = Math.floor(Math.sqrt(n))
      const sq = w * w === n
      return {
        ...base,
        text: <>Is <M tex={`\\sqrt{${n}}`} /> rational or irrational?</>,
        check: { kind: 'mcq', options: ['rational', 'irrational'], correct: sq ? 0 : 1 },
        hints: ['Is the number under the root a perfect square?'],
        steps: sq ? [`${n} = ${w} × ${w}`, `So the root is ${w}, and this is rational.`] : [`${w}² = ${w * w} and ${w + 1}² = ${(w + 1) ** 2}. The number ${n} lies between them, so it is not a perfect square.`, `So the root is irrational. It lies between ${w} and ${w + 1}.`],
      }
    }
  }
}
