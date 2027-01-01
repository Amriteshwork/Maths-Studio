import type { Part, QuestionData } from '../../components/Question'
import { questionFrom } from '../../components/fromSolution'
import { Rich } from '../../components/Rich'
import { counterN, equalSquares, hasFourFactorsNotPQ, notPrimeAt, squareProduct } from './checks'
import { exerciseIds } from './ids'
import { isPrime } from './maths'
import { conversePart, truthPart } from './parts'
import { ex91 as solved } from './solutionData'
import { BisectorLab, StickLab } from './widgets/Widgets'

/** Questions 1-12 end with the common instruction, which is printed once above the list. */
const make = (n: number, parts: Part[], hints: string[], extra: Partial<QuestionData> = {}) => {
  const sol = solved[n - 1]
  return questionFrom(n <= 12 ? { ...sol, q: sol.q.slice(0, -1) } : sol, exerciseIds[n - 1], { kind: 'parts', parts }, hints, extra)
}

const standard = (n: number, x: string, y: string, converseTrue: boolean, more: Part[] = [], natural: [string, string] | [] = []): Part[] => [
  conversePart(x, y, n, ...natural),
  truthPart('Is the given statement true?', true, 'Look again at the given statement. Can you find even one case that breaks it?'),
  truthPart('Is the converse true?', converseTrue, converseTrue ? 'Look again at the converse. Did you find a case that really breaks it?' : 'Look again at the converse. Search for a case where its "if" part is true but its "then" part is false.'),
  ...more,
]

const text = (label: string, placeholder: string, check: (s: string) => { ok: boolean; msg?: string }): Part => ({ type: 'text', label, placeholder, check })
const choice = (label: string, options: string[], correct: number, why: string): Part => ({ type: 'choice', label, options: options.map((o, i) => <Rich key={i}>{o}</Rich>), correct, why })

const div = (...ds: number[]) => (n: number) => ds.every((d) => n % d === 0)

export const ex91: QuestionData[] = [
  make(1, standard(1, 'two lines are parallel', 'the corresponding angles formed by a transversal are equal', true, [], ['the corresponding angles formed by a transversal are equal', 'the two lines are parallel']), ['Swap the "if" part and the "then" part.', 'If two lines are not parallel, they meet and form a triangle with the transversal. Compare the angles.']),
  make(
    2,
    standard(2, 'a quadrilateral is a square', 'all its angles are equal', false, [
      choice('Which shape is a counterexample to the converse?', ['A rhombus with angles 60° and 120°', 'A rectangle 5 cm by 3 cm', 'A square of side 4 cm'], 1, 'A counterexample needs all angles equal, and must not be a square.'),
    ], ['all the angles of a quadrilateral are equal', 'it is a square']),
    ['If all four angles are equal, each is 360° ÷ 4 = 90°. Must the sides be equal too?'],
  ),
  make(
    3,
    standard(3, '$AB = AC$', '$IE = IF$', false, [
      choice(
        'Which triangle is a counterexample to the converse?',
        ['∠A = 60°, ∠B = 60°, ∠C = 60°', '∠A = 40°, ∠B = 70°, ∠C = 70°', '∠A = 60°, ∠B = 80°, ∠C = 40°', '∠A = 90°, ∠B = 30°, ∠C = 60°'],
        2,
        'A counterexample needs IE = IF but AB not equal to AC. Use the sliders in the figure.',
      ),
    ]),
    ['For the statement: if AB = AC, then ∠B = ∠C. Look for congruent triangles that share BC.', 'For the converse: move the sliders so that ∠A = 60°, and watch IE and IF.'],
    { visual: <BisectorLab /> },
  ),
  make(4, standard(4, '$x = y$', '$a + x = a + y$', true), ['What happens if you subtract a from both sides?']),
  make(5, standard(5, '$a$ and $b$ are perfect squares', '$ab$ is a perfect square', false, [text('Counterexample to the converse: a, b =', 'two numbers, like 3, 5', squareProduct)]), ['If a = m² and b = n², what is ab?', 'For the converse, try two equal numbers that are not squares.']),
  make(6, standard(6, '$x = y$', '$x^2 = y^2$', false, [text('Counterexample to the converse: x, y =', 'two numbers', equalSquares)]), ['Which two different numbers have the square 25?']),
  make(7, standard(7, '$x = y$', '$x^3 = y^3$', true), ['Find (−3)³ and 3³. Are they equal?']),
  make(
    8,
    standard(8, '$n$ is divisible by 24', 'it is divisible by both 4 and 6', false, [
      text('Counterexample to the converse: n =', 'a number', counterN(div(4, 6), div(24), 'n is divisible by both 4 and 6', 'n is divisible by 24')),
    ], ['$n$ is divisible by both 4 and 6', 'it is divisible by 24']),
    ['What is the LCM of 4 and 6?'],
  ),
  make(9, standard(9, '$n$ is divisible by 60', 'it is divisible by both 5 and 12', true, [], ['$n$ is divisible by both 5 and 12', 'it is divisible by 60']), ['5 and 12 have no common factor other than 1. What is their LCM?']),
  make(10, standard(10, '$n$ is the square of a prime number', 'it has exactly 3 factors', true, [], ['$n$ has exactly 3 factors', 'it is the square of a prime number']), ['List the factors of 4, 9, 25 and 49.', '3 is an odd number. What does Example 3 tell you?']),
  make(11, standard(11, '$n$ is a product of two unequal prime numbers', 'it has exactly 4 divisors', false, [text('Counterexample to the converse: n =', 'a number', hasFourFactorsNotPQ)], ['$n$ has exactly 4 divisors', 'it is a product of two unequal prime numbers']), ['List the divisors of each number from 6 to 10.']),
  make(12, standard(12, '$n$ and $n + 3$ have no factors in common', '$n$ is not a multiple of 3', true), ['A common factor of n and n + 3 also divides their difference. What is the difference?']),
  make(
    13,
    [
      text('(i) 4n² + 1 is not prime when n =', 'a whole number', notPrimeAt((n) => 4 * n * n + 1)),
      text('(ii) n² + n + 11 is not prime when n =', 'a whole number', notPrimeAt((n) => n * n + n + 11)),
      text('(iii) 4ⁿ + 3 is not prime when n =', 'a whole number', notPrimeAt((n) => 4 ** n + 3)),
    ],
    ['Work out the values for n = 1, 2, 3, 4, … and try to divide each by small primes.', 'In (ii), which n makes every term a multiple of 11?'],
  ),
  make(
    14,
    [
      text('(i) n is prime, but 2ⁿ − 1 is not prime: n =', 'a prime number', notPrimeAt((n) => 2 ** n - 1, isPrime, 'n must be a prime number')),
      text('(ii) n is even, but 2ⁿ + 1 is not prime: n =', 'an even number', notPrimeAt((n) => 2 ** n + 1, (n) => n % 2 === 0, 'n must be an even number')),
    ],
    ['The "if" part must be true, so in (i) test only n = 2, 3, 5, 7, 11, …', '2047 is divisible by a prime between 20 and 30.'],
  ),
  make(
    15,
    [
      choice('(i) Why is the statement true?', ['$8k = 2 \\times 4k$ and $8k = 4 \\times 2k$', '8 is bigger than 2 and 4', '$2 + 4 = 6$, which is less than 8'], 0, 'To show a number is divisible by 2, write it as 2 × (a whole number).'),
      choice('(ii) Is checking 2 and 4 enough to know that a number is divisible by 8?', ['Yes', 'No'], 1, 'Every multiple of 4 is already a multiple of 2. Is every multiple of 4 a multiple of 8?'),
      text('Give a number that is divisible by 2 and 4, but not by 8:', 'a number', counterN(div(2, 4), div(8), 'the number is divisible by both 2 and 4', 'the number is divisible by 8')),
    ],
    ['Part (ii) asks whether the converse is true.'],
  ),
  make(
    16,
    [
      choice(
        'Your number has digit sum 12, and you want to say "so it is divisible by 3". Which sentence do you need?',
        ['If a number is divisible by 3, then the sum of its digits is a multiple of 3.', 'If the sum of the digits is a multiple of 3, then the number is divisible by 3.'],
        1,
        'You know the digit sum, so that must be the "if" part.',
      ),
      choice(
        'Your number has digit sum 13, and you want to say "so it is not divisible by 3". Which sentence do you need?',
        ['If a number is divisible by 3, then the sum of its digits is a multiple of 3.', 'If the sum of the digits is a multiple of 3, then the number is divisible by 3.'],
        0,
        'If it were divisible by 3, what would its digit sum have to be?',
      ),
      choice('Which of the two sentences are true?', ['Only the first', 'Only the second', 'Both'], 2, 'Test a few numbers, such as 12, 13, 471 and 472.'),
    ],
    ['The two sentences are converses of each other.'],
  ),
  make(
    17,
    [
      choice('(i)(a) Should the two sticks be of equal length?', ['Yes, they must be equal', 'No, any lengths will work'], 0, 'In (i), every type Q shape has equal diagonals. Could unequal sticks ever give type Q?'),
      choice('(i)(b) Can it matter how the sticks are put together?', ['Yes, it can matter', 'No, it never matters'], 0, 'In (i), think of Q as "rectangle". Does every way of crossing equal sticks give a rectangle?'),
      choice('(ii)(a) Now what can you say about equal sticks?', ['They must be equal, or it will never be type Q', 'Equal sticks are enough, but may not be necessary', 'Equal sticks will not work'], 1, 'In (ii), equal diagonals guarantee type Q. Does it say anything about unequal diagonals?'),
      choice('(ii)(b) With equal sticks, does it matter how they are put together?', ['Yes', 'No'], 1, 'In (ii), any quadrilateral with equal diagonals is of type Q.'),
    ],
    ['In (i), try Q = rectangle. Use the sticks below to make other shapes with equal diagonals.', 'The property in (ii) is the converse of the property in (i).'],
    { visual: <StickLab /> },
  ),
]
