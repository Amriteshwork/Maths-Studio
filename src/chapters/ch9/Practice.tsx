import { PracticeRunner } from '../../components/PracticeRunner'
import type { QuestionData } from '../../components/Question'
import { pick, rand } from '../../lib/math'
import { BANK, converseOf, ifThen } from './bank'
import { counterN } from './checks'
import { factorCount, factorPairs } from './maths'
import { conversePart, truthPart } from './parts'

type Topic = 'converse' | 'truth' | 'counter' | 'factors' | 'right'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'converse', label: 'Write the converse' },
  { id: 'truth', label: 'True or false?' },
  { id: 'counter', label: 'Find a counterexample' },
  { id: 'factors', label: 'Factors and squares' },
  { id: 'right', label: 'Right-angled or not?' },
]

const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
]

let counter = 0

export function generate(topic: Topic): QuestionData {
  const base = { id: `gen9-${topic}-${counter++}`, noTrack: true }
  switch (topic) {
    case 'converse': {
      const p = pick(BANK)
      return {
        ...base,
        text: ifThen(p.x, p.y),
        check: { kind: 'parts', parts: [conversePart(p.x, p.y, rand(0, 2), ...converseOf(p)), truthPart('Is the converse true?', p.c, p.c ? 'Look for a reason that covers every case.' : 'Look for a counterexample.')] },
        hints: ['Find the “if” part and the “then” part, and swap them.'],
        steps: [`Converse: ${ifThen(...converseOf(p))}`, `The converse is ${p.c ? 'true' : 'false'}. ${p.whyC}`],
      }
    }
    case 'truth': {
      const small = rand(2, 9)
      const related = Math.random() < 0.7
      let [a, b] = related ? [small * rand(2, 5), small] : [rand(2, 20), rand(2, 20)]
      if (a === b) b = a + 1
      if (related && Math.random() < 0.5) [a, b] = [b, a]
      const p = a % b === 0
      const c = b % a === 0
      const say = (m: number, n: number, t: boolean) => (t ? `True: every multiple of ${m} is ${m} × k = ${n} × ${m / n === 1 ? '' : m / n}k.` : `False: ${m} is a multiple of ${m} but not of ${n}.`)
      return {
        ...base,
        text: `Statement: if a number is a multiple of ${a}, then it is a multiple of ${b}.`,
        check: {
          kind: 'parts',
          parts: [truthPart('Is the statement true?', p, `Is ${a} itself a multiple of ${b}?`), truthPart('Is its converse true?', c, `The converse starts with a multiple of ${b}. Is ${b} itself a multiple of ${a}?`)],
        },
        hints: ['Test the smallest case: the number itself.'],
        steps: [say(a, b, p), `Converse: if a number is a multiple of ${b}, then it is a multiple of ${a}.`, say(b, a, c)],
      }
    }
    case 'counter': {
      const g = rand(2, 4)
      const [u, v] = pick([
        [1, 2],
        [2, 3],
        [1, 3],
        [3, 4],
        [2, 5],
      ])
      const a = g * u
      const b = g * v
      const lcm = g * u * v
      return {
        ...base,
        text: `Find a counterexample: “If a number is divisible by both ${a} and ${b}, then it is divisible by ${a * b}.”`,
        check: {
          kind: 'custom',
          fields: [{ label: 'Number:', check: counterN((n) => n % a === 0 && n % b === 0, (n) => n % (a * b) === 0, `the number is divisible by both ${a} and ${b}`, `the number is divisible by ${a * b}`) }],
        },
        hints: [`What is the smallest number divisible by both ${a} and ${b}?`],
        steps: [`The LCM of ${a} and ${b} is ${lcm}.`, `${lcm} is divisible by both ${a} and ${b}, but it is smaller than ${a * b}, so it is not divisible by ${a * b}. It is a counterexample.`],
      }
    }
    case 'factors': {
      const n = Math.random() < 0.5 ? rand(2, 12) ** 2 : rand(6, 100)
      const k = factorCount(n)
      return {
        ...base,
        text: `How many factors does ${n} have, and what does that tell you?`,
        check: {
          kind: 'parts',
          parts: [
            { type: 'text', label: 'Number of factors:', placeholder: 'a number', check: (s) => (Number(s.trim()) === k ? { ok: true } : { ok: false, msg: 'List the factor pairs. Count a repeated factor only once.' }) },
            { type: 'choice', label: `So ${n} is`, options: ['a perfect square', 'not a perfect square'], correct: k % 2 ? 0 : 1, why: 'An odd number of factors means a perfect square. An even number means it is not one.' },
          ],
        },
        hints: ['Write the factor partners: 1 × n, 2 × …, and so on.'],
        steps: [`Factor pairs: ${factorPairs(n).map(([a, b]) => `${a} × ${b}`).join(', ')}.`, `That makes ${k} factors, an ${k % 2 ? 'odd' : 'even'} number. So ${n} is ${k % 2 ? '' : 'not '}a perfect square.`],
      }
    }
    case 'right': {
      const t = pick(TRIPLES)
      const m = rand(1, 3)
      const [a, b] = [t[0] * m, t[1] * m]
      const c = t[2] * m + pick([0, 0, 1, -1])
      const right = a * a + b * b === c * c
      return {
        ...base,
        text: `A triangle has sides ${a} cm, ${b} cm and ${c} cm. Is it right-angled?`,
        check: { kind: 'parts', parts: [{ type: 'choice', label: 'Your answer:', options: ['Yes', 'No'], correct: right ? 0 : 1, why: 'Compare the square of the longest side with the sum of the squares of the other two.' }] },
        hints: ['Square all three sides. The longest side must be c.'],
        steps: right
          ? [`${a}² + ${b}² = ${a * a + b * b}, and ${c}² = ${c * c}.`, 'They are equal, so by the converse of the Baudhāyana–Pythagoras theorem the triangle is right-angled.']
          : [
              `The longest side is ${Math.max(b, c)} cm. Its square is ${Math.max(b, c) ** 2}. The squares of the other two add up to ${a * a + Math.min(b, c) ** 2}.`,
              'They are not equal. If the triangle were right-angled, the theorem says they would be equal. So it is not right-angled.',
            ],
      }
    }
  }
}

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="converse" generate={generate} />
}
