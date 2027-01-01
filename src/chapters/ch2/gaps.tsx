import type { Solution } from '../../components/WorkedSolutions'
import * as P from './proofs'
import { LineSetGraph } from './widgets/ExerciseVisuals'

const r = String.raw

/** Places where the chapter leaves something open, with the missing part. */
export const gaps: Solution[] = [
  {
    id: 'gap-1',
    label: 'Page 18: what is the degree of 0?',
    q: ['The book says that a constant such as 8 has degree 0, because $8 = 8x^0$. Is this true for the constant 0?'],
    idea: 'Write 0 with different powers of x.',
    steps: [{ t: '$0 = 0x^0$, but also $0 = 0x^1$ and $0 = 0x^5$.' }, { t: 'No term of it has a coefficient different from 0. So there is no “highest power” to choose.' }],
    answer: 'The **zero polynomial** has no degree. Every other constant has degree 0.',
  },
  {
    id: 'gap-2',
    label: 'Pages 19 and 23: why is the difference constant?',
    q: ['The book sees in examples that a linear polynomial has a constant difference between values at consecutive integers. Is this always true? And does every pattern with a constant difference come from a linear expression?'],
    idea: 'Use the general polynomial p(n) = an + b.',
    steps: [{ t: 'The difference between neighbouring values is $a(n + 1) + b - (an + b) = a$. It is always the coefficient of $n$.' }, { t: 'For the converse, count the steps from the first term $f$ to the $n$th term: there are $n - 1$ of them, and each adds $d$.' }, { t: 'Example: $1, 3, 5, 7, \\ldots$ has $f = 1$ and $d = 2$. So the rule is $2n + (1 - 2) = 2n - 1$.' }],
    answer: 'Both are always true. The constant difference is the coefficient of $n$.',
    proofs: P.constantDifference,
  },
  {
    id: 'gap-3',
    label: 'Page 20: how many solutions does a linear equation have?',
    q: ['In Example 6 the equation $2x + 10 = 64$ gives $x = 27$. Could there be another solution?'],
    idea: 'Solve the general equation ax + b = c.',
    steps: [{ t: 'Each step of solving (subtract, divide) can also be done backwards. So no solution is lost, and no wrong one appears.' }, { t: r`The only solution is $x = \frac{c - b}{a}$. We need $a \neq 0$, which is part of “linear”.` }],
    answer: 'A linear equation in one variable has **exactly one** solution.',
    proofs: P.oneSolution,
  },
  {
    id: 'gap-4',
    label: 'Page 23: when does the fare rule work?',
    q: ['The auto-rickshaw fare is given by $15n - 5$ “when $n \\geq 2$”. What happens for smaller $n$?'],
    idea: 'Test n = 1 and n = 2.',
    steps: [{ t: r`For $n = 2$: $15 \times 2 - 5 = 25$. This is correct.` }, { t: r`For $n = 1$: $15 \times 1 - 5 = 10$. But the real fare is ₹25, because the first 2 km have a fixed price.` }, { t: 'So the fare has two rules: ₹25 up to 2 km, and $15n - 5$ from 2 km on. Both rules agree at $n = 2$.' }],
    answer: 'The formula is wrong below 2 km. The condition is a necessary part of the rule.',
  },
  {
    id: 'gap-5',
    label: 'Page 26: why are two facts enough for a and b?',
    q: ['In Example 11, two bills are enough to find $a$ and $b$. Does this always work?'],
    idea: 'Subtract the two equations, as in the example.',
    steps: [{ t: 'The fixed part $b$ disappears in the subtraction, and we can find $a$.' }, { t: 'This fails only if $x_1 = x_2$. Two bills for the same number of GB give the same information twice.' }],
    answer: 'Yes, if the two values of $x$ are **different**.',
    proofs: P.twoFacts,
  },
  {
    id: 'gap-6',
    label: 'Pages 27–28: why is the graph a straight line?',
    q: ['The book plots two points, joins them, and checks that other points also lie on the line. Why must all the points of $y = ax + b$ lie on one line?'],
    idea: 'Look from the point (0, b) to any other point of the graph.',
    steps: [{ t: 'To go from $(0, b)$ to the point at $x$, we move $x$ to the right and $ax$ up.' }, { t: 'The ratio of “up” to “right” is always $a$. So every point is seen in the same direction.', fig: <LineSetGraph lines={[{ a: 2, b: 1 }]} extraPoints={[{ x: 0, y: 1 }, { x: 1, y: 3 }, { x: 2, y: 5 }]} /> }, { t: 'This is also why two points are enough to draw the line.' }],
    answer: 'The ratio up : right is the same for all points, so they lie on one straight line.',
    proofs: P.straightLine,
  },
  {
    id: 'gap-7',
    label: 'Page 29: five or six points?',
    q: ['Example 13 lists the points $(-3, 6), (-2, 4), (0, 0), (1, -2), (2, -4), (3, -6)$ and says that “all five points lie on a straight line”.'],
    idea: 'Count them.',
    steps: [{ t: 'There are six points. “Five” was probably copied from Example 12.' }, { t: r`All six satisfy $y = -2x$: $6 = -2 \times (-3)$, $4 = -2 \times (-2)$, $0 = 0$, $-2 = -2 \times 1$, $-4 = -2 \times 2$, $-6 = -2 \times 3$.` }],
    answer: 'Read “all **six** points”. The equation $y = -2x$ is correct.',
  },
  {
    id: 'gap-8',
    label: 'Page 31: “less steep when a < 1”',
    q: ['The book observes: lines $y = ax$ pass through the origin; for $a > 1$ the line is steeper than $y = x$, and for $a < 1$ it is less steep. Is this true for every number $a$?'],
    idea: 'Try a = −3.',
    steps: [
      { t: '$-3 < 1$, but $y = -3x$ falls by 3 for each step to the right. It is **steeper** than $y = x$.' },
      { t: 'The book speaks here only about $a > 0$. Then its rule is right.' },
      { t: 'For all numbers: leave out the sign, and look at the **size** of $a$. Size more than 1: steeper than $y = x$. Size less than 1: less steep. The sign only tells us whether the line rises or falls.', fig: <LineSetGraph lines={[{ a: 1, b: 0 }, { a: 0.5, b: 0 }, { a: -3, b: 0 }]} /> },
    ],
    answer: 'The rule needs $0 < a < 1$ for “less steep”. In general, the size of $a$ without its sign decides.',
    proofs: P.throughOrigin,
  },
  {
    id: 'gap-9',
    label: 'Page 31: growth and positive slope',
    q: ['The book states that linear growth is a line with positive slope, and linear decay a line with negative slope. Why?'],
    idea: 'Compare the values at two points x₁ < x₂.',
    steps: [{ t: 'The change is $y_2 - y_1 = a(x_2 - x_1)$. Since $x_2 - x_1$ is positive, the sign of the change is the sign of $a$.' }],
    answer: 'The sign of $a$ decides: positive means growth, negative means decay, and 0 means no change.',
    proofs: P.growth,
  },
  {
    id: 'gap-10',
    label: 'Page 35: is the y-intercept a length?',
    q: ['The book says “the length $b$ is referred to as the y-intercept”. But for $y = 3x - 2$ it says that the y-intercept is $-2$.'],
    idea: 'Can a length be negative?',
    steps: [{ t: 'A length is never negative. So the y-intercept is not a length.' }, { t: 'It is the **y-coordinate** of the point where the line cuts the y-axis. Its sign tells us if this point is above or below the origin.' }, { t: 'The distance from the origin is the size of $b$: for $b = -2$ it is 2 units.' }],
    answer: 'The y-intercept is the number $b$ **with its sign**, and the line cuts the y-axis at $(0, b)$.',
  },
  {
    id: 'gap-11',
    label: 'Page 36: equal slopes mean parallel lines',
    q: ['The book concludes from drawings that lines with equal slopes but different y-intercepts are parallel. Prove it. Is the converse true?'],
    idea: 'Compare the heights of the two lines at the same x.',
    steps: [{ t: 'At every $x$ the heights differ by the same amount, $c - b$. So the lines never come together.' }, { t: 'If the slopes are different, we can solve $ax + b = mx + c$, and the lines meet.' }],
    answer: 'The statement and its converse are both true.',
    proofs: P.parallelLines,
  },
]
