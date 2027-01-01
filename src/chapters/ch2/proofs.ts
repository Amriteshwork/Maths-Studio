import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw

export const constantDifference: Proof[] = [
  {
    given: 'The linear polynomial p(n) = an + b.',
    prove: 'p(n + 1) − p(n) is the same for every n.',
    rows: [
      ['p(n + 1) = a(n + 1) + b = an + a + b', 'Substitute n + 1 for n'],
      ['p(n + 1) − p(n) = (an + a + b) − (an + b) = a', 'Subtract'],
      ['The difference is always a', 'The result does not contain n'],
    ],
  },
  {
    given: 'A pattern whose consecutive terms always differ by d. Its first term is f.',
    prove: 'The nth term is a linear expression in n (or a constant, if d = 0).',
    rows: [
      ['From term 1 to term n there are n − 1 steps', 'Count the steps: 1 → 2 → … → n'],
      ['Each step adds d, so term n = f + (n − 1)d', 'Given'],
      ['Term n = dn + (f − d)', 'Open the bracket'],
      ['This has the form an + b with a = d and b = f − d', 'Compare'],
    ],
  },
]

export const oneSolution: Proof[] = [
  {
    given: 'The equation ax + b = c with a ≠ 0.',
    prove: 'It has exactly one solution.',
    rows: [
      ['If x is a solution, then ax = c − b', 'Subtract b from both sides'],
      [r`So $x = \frac{c - b}{a}$. There is at most one solution`, 'Divide by a; allowed because a ≠ 0'],
      [r`This number is a solution: $a \times \frac{c - b}{a} + b = c$`, 'Substitute'],
      ['There is exactly one solution', 'From the lines above'],
    ],
  },
]

export const twoFacts: Proof[] = [
  {
    given: 'y = ax + b, with y = y₁ for x = x₁ and y = y₂ for x = x₂, where x₁ ≠ x₂.',
    prove: 'There is exactly one pair of values a and b.',
    rows: [
      ['y₁ = ax₁ + b and y₂ = ax₂ + b', 'Given'],
      ['y₂ − y₁ = a(x₂ − x₁)', 'Subtract; b disappears'],
      [r`$a = \frac{y_2 - y_1}{x_2 - x_1}$`, 'x₂ − x₁ ≠ 0, so we may divide'],
      ['b = y₁ − ax₁', 'From the first equation'],
      ['Both equations are then true: ax₂ + b = y₁ + a(x₂ − x₁) = y₂', 'Substitute'],
    ],
  },
]

export const straightLine: Proof[] = [
  {
    given: 'The equation y = ax + b.',
    prove: 'All its points lie on one straight line.',
    construction: 'Let B be the point (0, b). Let P (x, ax + b) be any other point of the graph.',
    rows: [
      ['From B to P we move x units across and ax units up (or down, if ax is negative)', '(ax + b) − b = ax'],
      ['The movement across and the movement up make a right triangle with BP as the longest side', 'The two directions are perpendicular'],
      ['For all points P the legs of this triangle have the same ratio a', r`$\frac{ax}{x} = a$`],
      ['So all these triangles are similar, and BP always has the same direction', 'Right angle, and legs in the same ratio'],
      ['All points P lie on one line through B', 'From one point there is only one line in a given direction'],
    ],
  },
]

export const throughOrigin: Proof[] = [
  {
    given: 'The line y = ax + b.',
    prove: 'It passes through the origin if and only if b = 0.',
    rows: [
      ['For x = 0 the line has y = a × 0 + b = b', 'Substitute'],
      ['So the point of the line on the y-axis is (0, b)', 'On the y-axis, x = 0'],
      ['This is the origin exactly when b = 0', '(0, b) = (0, 0) means b = 0'],
    ],
  },
]

export const growth: Proof[] = [
  {
    given: 'y = ax + b, and two values x₁ < x₂ with y₁ = ax₁ + b and y₂ = ax₂ + b.',
    prove: 'If a > 0, then y₂ > y₁ (growth). If a < 0, then y₂ < y₁ (decay).',
    rows: [
      ['y₂ − y₁ = a(x₂ − x₁)', 'Subtract; b cancels'],
      ['x₂ − x₁ > 0', 'x₁ < x₂'],
      ['If a > 0, then y₂ − y₁ > 0, so y₂ > y₁', 'Positive × positive is positive'],
      ['If a < 0, then y₂ − y₁ < 0, so y₂ < y₁', 'Negative × positive is negative'],
      ['For equal steps in x, the change in y is always the same', 'It depends only on a and x₂ − x₁'],
    ],
  },
]

export const parallelLines: Proof[] = [
  {
    given: 'The lines y = ax + b and y = ax + c, with b ≠ c.',
    prove: 'They are parallel.',
    rows: [
      ['At every x, the second line is c − b higher than the first', '(ax + c) − (ax + b) = c − b'],
      ['c − b ≠ 0', 'b ≠ c'],
      ['So at no x do the lines have the same y', 'The distance is never 0'],
      ['The lines have no common point: they are parallel', 'Definition of parallel lines'],
    ],
  },
  {
    given: 'The lines y = ax + b and y = mx + c, with a ≠ m.',
    prove: 'They are not parallel. (So parallel lines of this form have equal slopes.)',
    rows: [
      ['They meet where ax + b = mx + c', 'Equal y at the same x'],
      ['(a − m)x = c − b', 'Collect the terms with x'],
      [r`$x = \frac{c - b}{a - m}$ is a solution`, 'a − m ≠ 0'],
      ['The lines have a common point', 'Put this x into either equation to get y'],
    ],
  },
]

export const commonPoint: Proof[] = [
  {
    given: 'f(x) = ax + a with a > 0.',
    prove: 'The graph passes through (−1, 0) and rises. Conversely, every rising line y = ax + b through (−1, 0) has this form.',
    rows: [
      ['f(−1) = a × (−1) + a = 0', 'Substitute'],
      ['So (−1, 0) lies on the graph for every a', 'The point satisfies y = f(x)'],
      ['The line rises from left to right', 'The slope a is positive'],
      ['Conversely, let y = ax + b pass through (−1, 0), with a > 0. Then 0 = −a + b', 'The point satisfies the equation'],
      ['b = a, so y = ax + a', 'Solve for b'],
    ],
  },
]

export const digitSum: Proof[] = [
  {
    given: 'A two-digit number with digits x (tens) and y (units).',
    prove: 'The number plus its reverse is always 11 times the sum of the digits.',
    rows: [
      ['The number is 10x + y, and its reverse is 10y + x', 'Place value'],
      ['(10x + y) + (10y + x) = 11x + 11y = 11(x + y)', 'Collect like terms'],
      ['For 143 we get x + y = 13', '143 ÷ 11 = 13'],
      ['Digits that differ by 3 and add up to 13 are 8 and 5 only', 'Larger digit = (13 + 3) ÷ 2 = 8'],
      ['So the numbers are 85 and 58, and there are no others', 'The two orders of the digits'],
    ],
  },
]
