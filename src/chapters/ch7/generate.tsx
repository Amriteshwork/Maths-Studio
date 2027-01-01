import type { ReactNode } from 'react'
import type { Check, QuestionData } from '../../components/Question'
import { Rich } from '../../components/Rich'
import { chance, draws, type Bag } from '../../lib/chance'
import { pick, rand } from '../../lib/math'
import { plain, rat, type Rat } from '../../lib/rational'
import { prob } from './checks'
import { Cards, Dice, Grid36, Tree } from './figures'

export type Topic = 'one' | 'data' | 'dice' | 'not' | 'spaces' | 'trees'

let counter = 0
const P = (p: number, q: number): Check => ({ kind: 'custom', fields: [{ label: 'Probability:', placeholder: 'like 3/8 or 0.375', check: prob(p, q) }] })
const num = (label: string, v: number): Check => ({ kind: 'num', answers: [{ label, value: v }] })
const f = (p: number, q: number) => { const r = rat(p, q); return r[1] === q ? `${p}/${q}` : `${p}/${q} = ${plain(r)}` }
const WORDS = ['BANANA', 'MATHEMATICS', 'ELEPHANT', 'CRICKET', 'MUMBAI', 'PROBABILITY', 'CHENNAI', 'PEPPER', 'GANGES', 'KOLKATA', 'ASSAM', 'LETTER']
const isPrime = (n: number) => [2, 3, 5, 7, 11].includes(n)
const DIE: [string, (n: number) => boolean][] = [['an odd number', (n) => n % 2 === 1], ['a number greater than 2', (n) => n > 2], ['a number less than 5', (n) => n < 5], ['a multiple of 3', (n) => n % 3 === 0], ['a prime number', isPrime], ['a 6', (n) => n === 6], ['a number less than 7', (n) => n < 7], ['a 7', (n) => n === 7]]
const TWO: [string, (a: number, b: number) => boolean][] = [...[4, 5, 6, 7, 8, 9, 10].map((s): [string, (a: number, b: number) => boolean] => [`the sum is ${s}`, (a, b) => a + b === s]), ['both numbers are equal', (a, b) => a === b], ['at least one number is 6', (a, b) => a === 6 || b === 6], ['the sum is at least 10', (a, b) => a + b >= 10], ['the sum is even', (a, b) => (a + b) % 2 === 0], ['the first number is greater than the second', (a, b) => a > b], ['both numbers are odd', (a, b) => a % 2 === 1 && b % 2 === 1]]
const SIX = [1, 2, 3, 4, 5, 6]

/** A fresh practice question on the topic. */
export function generate(topic: Topic): QuestionData {
  const base = { id: `gen7-${topic}-${counter++}`, noTrack: true }
  const q = (text: string, check: Check, hints: string[], steps: ReactNode[], visual?: ReactNode): QuestionData => ({ ...base, text: <Rich>{text}</Rich>, check, hints, steps, visual })
  switch (topic) {
    case 'one': {
      if (rand(0, 1)) {
        const w = pick(WORDS)
        const c = pick([...w])
        const on = [...w].flatMap((x, i) => (x === c ? [i] : []))
        return q(`The letters of the word ${w} are on cards. You draw one card without looking. What is the probability of the letter ${c}?`, P(on.length, w.length), ['How many cards are there?', `How many of them show ${c}?`], [<Cards key="c" items={[...w]} on={on} />, `P(${c}) = ${f(on.length, w.length)}`])
      }
      const [a, b, c] = [rand(1, 9), rand(1, 9), rand(1, 9)]
      const n = a + b + c
      return q(`A bag contains ${a} red, ${b} blue and ${c} green balls. One ball is drawn at random. What is the probability that it is blue?`, P(b, n), ['How many balls are there in all?'], [`All balls: ${a} + ${b} + ${c} = ${n}`, `P(blue) = ${f(b, n)}`])
    }
    case 'data': {
      const n = pick([20, 25, 40, 50, 80, 100, 200])
      const k = rand(Math.ceil(n * 0.1), Math.floor(n * 0.9))
      if (rand(0, 1)) return q(`In ${n} tosses, a bottle cap landed upside down ${k} times. What is the experimental probability of “upside down”?`, P(k, n), ['Number of times ÷ number of trials'], [`${k} ÷ ${n} = ${+(k / n).toFixed(4)}`])
      const m = pick([5, 10, 20, 30])
      return q(`In a random sample of ${n} students, ${k} students come to school by bus. The school has ${n * m} students. Estimate how many of them come by bus.`, num('Number of students, about:', k * m), ['How many times as large as the sample is the school?'], [`Relative frequency: ${k}/${n}`, `${k}/${n} × ${n * m} = ${k * m}`])
    }
    case 'dice': {
      if (rand(0, 2) === 0) {
        const [t, e] = pick(DIE)
        const on = SIX.filter(e)
        return q(`You roll a fair die once. What is the probability of ${t}?`, P(on.length, 6), ['Write the sample space: {1, 2, 3, 4, 5, 6}'], [<Dice key="d" on={on} />, `P = ${f(on.length, 6)}`])
      }
      const [t, e] = pick(TWO)
      const k = SIX.flatMap((a) => SIX.filter((b) => e(a, b))).length
      return q(`You roll two fair dice. What is the probability of this event: ${t}?`, P(k, 36), ['There are 6 × 6 = 36 equally likely pairs.', 'Draw a table with the 36 pairs, and mark the event.'], [<Grid36 key="g" on={e} />, `${k} of 36 pairs fit. P = ${f(k, 36)}`])
    }
    case 'not': {
      if (rand(0, 1)) {
        const p = rand(1, 19) * 5
        const t = pick(['It rains tomorrow', 'Our team wins the match', 'The bus is late', 'The seed grows'])
        return q(`“${t}” has the probability ${p / 100}. What is the probability that this does **not** happen?`, P(100 - p, 100), ['Both probabilities together are 1.'], [`1 − ${p / 100} = ${(100 - p) / 100}`])
      }
      const n = rand(2, 5)
      const all = 2 ** n
      const want = pick(['head', 'tail'])
      return q(`A fair coin is tossed ${n} times. What is the probability of at least one ${want}?`, P(all - 1, all), [`What is the opposite of “at least one ${want}”?`, `The coin has ${all} equally likely lists.`], [`Number of lists: ${Array(n).fill(2).join(' × ')} = ${all}`, `“No ${want}” is only one list: ${Array(n).fill(want === 'head' ? 'T' : 'H').join('')}`, `P = 1 − 1/${all} = ${all - 1}/${all}`])
    }
    case 'spaces': {
      switch (rand(0, 3)) {
        case 0: { const [a, b] = [rand(2, 8), rand(2, 6)]; return q(`A shop has ${a} kinds of snacks and ${b} kinds of drinks. You choose one snack and one drink. How many outcomes does the sample space have?`, num('n(S) =', a * b), ['Each snack goes with each drink.'], [`${a} × ${b} = ${a * b}`]) }
        case 1: { const n = rand(2, 6); return q(`A coin is tossed ${n} times, and the results are written as a list like HT…. How many outcomes does the sample space have?`, num('n(S) =', 2 ** n), ['Each toss doubles the number of lists.'], [`${Array(n).fill(2).join(' × ')} = ${2 ** n}`]) }
        case 2: { const n = rand(3, 9); return q(`A box has ${n} balls with the numbers 1 to ${n}. You draw two balls, one after the other, and you do **not** put the first ball back. How many outcomes does the sample space have?`, num('n(S) =', n * (n - 1)), ['How many balls are left for the second draw?'], [`${n} balls for the first draw, ${n - 1} for the second: ${n} × ${n - 1} = ${n * (n - 1)}`]) }
        default: { const n = rand(2, 7); return q(`${n} coins are tossed, and only the **number of heads** is recorded. How many outcomes does the sample space have?`, num('n(S) =', n + 1), ['What is the smallest possible number of heads? And the largest?', 'Do not forget 0.'], [`S = {${Array.from({ length: n + 1 }, (_, i) => i).join(', ')}}, so n(S) = ${n + 1}`]) }
      }
    }
    case 'trees': {
      const bag: Bag = { red: rand(2, 6), blue: rand(2, 6) }
      const back = rand(0, 1) === 1
      const tree = draws(bag, 2, back)
      const n = bag.red + bag.blue
      const [t, on] = pick<[string, (x: string[]) => boolean]>([['first a red ball, then a blue ball', (x) => x[0] === 'red' && x[1] === 'blue'], ['two red balls', (x) => x[0] === 'red' && x[1] === 'red'], ['two blue balls', (x) => x[0] === 'blue' && x[1] === 'blue'], ['two balls of the same colour', (x) => x[0] === x[1]], ['two balls of different colours', (x) => x[0] !== x[1]]])
      const p: Rat = chance(tree, on)
      return q(`A basket contains ${bag.red} red balls and ${bag.blue} blue balls. You draw two balls, one after the other. The first ball is ${back ? 'put back' : '**not** put back'}. What is the probability of ${t}?`, P(...p), [back ? `For the second draw there are ${n} balls again.` : `For the second draw only ${n - 1} balls are left.`, 'Multiply along each path. Add the paths that fit.'], [<Tree key="t" tree={tree} heads={['first', 'second']} on={on} />, `P = ${plain(p)}`])
    }
  }
}
