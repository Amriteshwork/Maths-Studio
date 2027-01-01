import type { QuestionData } from '../../components/Question'
import { pick, rand } from '../../lib/math'
import { addColumns, divisors, euclid, gcd, primeFactors, reductions } from './algo'
import { listIs, whole } from './checks'
import { AdditionGrid, DivisionTable } from './figures'

export type Topic = 'carry' | 'divisors' | 'mod' | 'divide' | 'subtract' | 'factorise'

let counter = 0

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen11-${topic}-${counter++}`, noTrack: true }
  switch (topic) {
    case 'carry': {
      const [a, b] = [rand(100, 9999), rand(100, 9999)]
      const cols = addColumns(a, b)
      const ones = cols.filter((c) => c.carryOut).length
      return {
        ...base,
        text: `Execute the addition algorithm for ${a} + ${b}.`,
        check: { kind: 'custom', fields: [{ label: 'Result:', check: whole(a + b) }, { label: 'How many times is carry set to 1?', check: whole(ones, 'Count the columns with a sum of 10 or more.') }] },
        hints: ['Go from right to left. Treat a missing digit as 0.'],
        steps: [...cols.map((c) => `${c.x ?? 0} + ${c.y ?? 0} + ${c.carryIn} = ${c.sum}: write ${c.digit}, carry ${c.carryOut}.`), <AdditionGrid key="g" a={a} b={b} />, `Carry is set to 1 in ${ones} ${ones === 1 ? 'column' : 'columns'}.`],
      }
    }
    case 'divisors': {
      const n = pick([12, 16, 20, 24, 27, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60, 63, 66, 70, 75])
      return {
        ...base,
        text: `Execute divisors(${n}). Write the list.`,
        check: { kind: 'custom', fields: [{ label: `divisors(${n}) =`, placeholder: 'numbers with commas', check: listIs(divisors(n)) }] },
        hints: ['Divisors come in pairs. Start with 1 and ' + n + '.'],
        steps: [`Pairs: ${divisors(n).filter((d) => d * d <= n).map((d) => `(${d}, ${n / d})`).join(', ')}.`, `In increasing order: [${divisors(n).join(', ')}].`],
      }
    }
    case 'mod': {
      const n = rand(3, 25)
      const m = rand(n + 1, 250)
      return {
        ...base,
        text: `Find ${m} mod ${n}.`,
        check: { kind: 'custom', fields: [{ label: `${m} mod ${n} =`, check: whole(m % n, 'It is the remainder, so it must be smaller than the divisor.') }] },
        hints: [`What is the largest multiple of ${n} that is not larger than ${m}?`],
        steps: [`${m} = ${Math.floor(m / n)} × ${n} + ${m % n}, so ${m} mod ${n} = ${m % n}.`],
      }
    }
    case 'divide': {
      const g = rand(2, 15)
      const [a, b] = [g * rand(3, 40), g * rand(3, 40)]
      if (a === b) return generate('divide')
      const k = reductions(a, b, 'divide')
      return {
        ...base,
        text: `Use Āryabhaṭa’s division algorithm for gcd(${Math.max(a, b)}, ${Math.min(a, b)}).`,
        check: { kind: 'custom', fields: [{ label: 'gcd:', check: whole(gcd(a, b)) }, { label: 'Number of divisions:', check: whole(k, 'Count every division, also the last one with the remainder 0.') }] },
        hints: ['Divide the larger number by the smaller. Then continue with (divisor, remainder).'],
        steps: [<DivisionTable key="d" m={a} n={b} />, `The last divisor is ${gcd(a, b)}, after ${k} ${k === 1 ? 'division' : 'divisions'}.`],
      }
    }
    case 'subtract': {
      const g = rand(1, 9)
      const [a, b] = [g * rand(2, 9), g * rand(2, 9)]
      if (a === b) return generate('subtract')
      const ps = euclid(a, b, 'subtract')
      return {
        ...base,
        text: `Use Euclid’s subtraction algorithm for gcd(${ps[0][0]}, ${ps[0][1]}).`,
        check: { kind: 'custom', fields: [{ label: 'gcd:', check: whole(gcd(a, b)) }, { label: 'Number of subtractions until n = 0:', check: whole(ps.length - 1, 'Count also the last subtraction, which gives 0.') }] },
        hints: ['Always keep the larger number first.'],
        steps: [ps.map(([x, y]) => `gcd(${x}, ${y})`).join(' → '), `That is ${ps.length - 1} subtractions. The answer is ${gcd(a, b)}.`],
      }
    }
    case 'factorise': {
      let n = 1
      while (n < 12 || n > 400) n = Array.from({ length: rand(3, 5) }, () => pick([2, 2, 2, 3, 3, 5, 7])).reduce((x, y) => x * y, 1)
      const f = primeFactors(n)
      const chain = f.reduce<{ n: number; out: string[] }>((s, p) => ({ n: s.n / p, out: [...s.out, `${s.n} ÷ ${p} = ${s.n / p}`] }), { n, out: [] }).out
      return {
        ...base,
        text: `Write the prime factorisation of ${n} as a list with repetition.`,
        check: { kind: 'custom', fields: [{ label: `factorise(${n}) =`, placeholder: 'like 2, 2, 3', check: listIs(f) }] },
        hints: ['Divide by 2 as often as you can. Then try 3, 5 and 7.'],
        steps: [chain.join(', ') + '.', `The list is [${f.join(', ')}].`],
      }
    }
  }
}
