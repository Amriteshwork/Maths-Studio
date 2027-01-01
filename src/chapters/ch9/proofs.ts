import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw
const CPCT = 'Matching parts of congruent triangles'

export const isosceles: Proof[] = [
  {
    given: 'In ∆ABC, AB = AC.',
    prove: '∠B = ∠C (Statement 1)',
    construction: 'Draw the bisector of ∠A. Let it meet BC at D.',
    rows: [
      ['AB = AC', 'Given'],
      ['∠BAD = ∠CAD', 'AD bisects ∠A'],
      ['AD = AD', 'Common side'],
      ['∆ABD ≅ ∆ACD', 'SAS'],
      ['∠B = ∠C', CPCT],
    ],
  },
]

export const isoscelesConverse: Proof[] = [
  {
    given: 'In ∆ABC, ∠B = ∠C.',
    prove: 'AB = AC (Statement 2)',
    construction: 'Draw the altitude AD from A to BC.',
    rows: [
      ['D lies between B and C', '∠B and ∠C are equal, so both are acute: two angles of 90° or more would give a sum of at least 180°'],
      ['∠B = ∠C', 'Given'],
      ['∠ADB = ∠ADC = 90°', 'AD is an altitude'],
      ['AD = AD', 'Common side'],
      ['∆ABD ≅ ∆ACD', 'AAS'],
      ['AB = AC', CPCT],
    ],
  },
]

export const parallels: Proof[] = [
  {
    given: 'A transversal cuts the lines l and m at P and Q, and a pair of corresponding angles is equal.',
    prove: 'l ∥ m (the converse in Question 1)',
    construction: 'Let O be the midpoint of PQ. Turn the whole figure by 180° about O.',
    rows: [
      ['A pair of alternate angles at P and Q is equal', 'Corresponding angles are equal (given), and vertically opposite angles are equal'],
      ['The half turn exchanges P and Q', 'O is the midpoint of PQ'],
      ['The half turn puts line l on line m, and m on l', 'The alternate angles at P and Q are equal'],
      ['Suppose that l and m meet at a point R', 'Assume the opposite of what we want'],
      ['Then the half turn takes R to a point R′ on the other side of PQ, and R′ also lies on both lines', 'l and m are exchanged'],
      ['So two different lines have two common points, R and R′. This is impossible', 'Through two points there is only one line'],
      ['l ∥ m', 'The assumption was wrong'],
    ],
  },
  {
    given: 'l ∥ m, and a transversal cuts them at P and Q.',
    prove: 'The corresponding angles are equal (the statement in Question 1)',
    construction: 'Through P draw the line k that makes with the transversal the same corresponding angle as m does at Q.',
    rows: [
      ['k ∥ m', 'By the first proof: the corresponding angles are equal'],
      ['l ∥ m and l passes through P', 'Given'],
      ['k and l are the same line', 'Through P there is only one line parallel to m'],
      ['So l makes the same corresponding angle as m', 'k does, by construction'],
    ],
  },
]

export const incentre: Proof[] = [
  {
    given: 'In ∆ABC, AB = AC. BE and CF are angle bisectors that meet at I.',
    prove: 'IE = IF',
    rows: [
      ['∠ABC = ∠ACB', 'Angles opposite equal sides'],
      ['∠IBC = ∠ICB', 'Halves of equal angles'],
      ['IB = IC', 'Sides opposite equal angles in ∆IBC'],
      ['∠EBC = ∠FCB, BC = CB, ∠BCE = ∠CBF', 'Halves of equal angles; common side; equal angles'],
      ['∆BCE ≅ ∆CBF', 'ASA'],
      ['BE = CF', CPCT],
      ['IE = BE − IB = CF − IC = IF', 'Subtract equal lengths'],
    ],
  },
  {
    given: '∠A = 60°, ∠B = 80°, ∠C = 40°. BE and CF are angle bisectors that meet at I.',
    prove: 'IE = IF although AB ≠ AC (so the converse is false)',
    construction: 'Draw IM ⊥ AC and IN ⊥ AB.',
    rows: [
      ['IM = IN', 'The incentre is equally far from all sides'],
      ['∠BEC = 180° − 40° − 40° = 100°, so ∠IEM = 80°', 'Angle sum of ∆BEC; straight line'],
      ['∠AFC = 180° − 60° − 20° = 100°, so ∠IFN = 80°', 'Angle sum of ∆AFC; straight line'],
      ['∠IME = ∠INF = 90°', 'Construction'],
      ['∆IME ≅ ∆INF', 'AAS'],
      ['IE = IF', CPCT],
      ['AB ≠ AC', '∠C ≠ ∠B, and equal sides would have equal opposite angles'],
    ],
  },
]

export const addSame: Proof[] = [
  {
    given: 'Numbers a, x and y.',
    prove: 'x = y if and only if a + x = a + y.',
    rows: [
      ['If x = y, then a + x = a + y', 'The same number is added to equal numbers'],
      ['If a + x = a + y, then −a + (a + x) = −a + (a + y)', 'Add −a to both sides'],
      ['So x = y', '−a + a = 0'],
    ],
  },
]

export const squareTimesSquare: Proof[] = [
  {
    given: 'a and b are perfect squares.',
    prove: 'ab is a perfect square.',
    rows: [
      ['a = m² and b = n² with whole numbers m and n', 'Definition of a perfect square'],
      ['ab = m²n² = (m × n) × (m × n) = (mn)²', 'Change the order of the factors'],
      ['ab is a perfect square', 'mn is a whole number'],
    ],
  },
]

export const cubes: Proof[] = [
  {
    given: 'Real numbers x and y with x³ = y³.',
    prove: 'x = y',
    rows: [
      ['(x − y)(x² + xy + y²) = x³ − y³ = 0', 'Multiply out to check; given'],
      ['x − y = 0 or x² + xy + y² = 0', 'A product is 0 only if a factor is 0'],
      [r`$x^2 + xy + y^2 = \left(x + \frac{y}{2}\right)^2 + \frac{3}{4}y^2$`, 'Complete the square'],
      ['If this is 0, then y = 0 and x = 0', 'Squares are never negative, so both parts must be 0'],
      ['In both cases x = y', 'x − y = 0, or x = y = 0'],
    ],
  },
]

export const by24: Proof[] = [
  {
    given: 'n is divisible by 24.',
    prove: 'n is divisible by 4 and by 6.',
    rows: [
      ['n = 24k for a whole number k', 'Definition of divisible'],
      ['n = 4 × (6k) and n = 6 × (4k)', '24 = 4 × 6'],
      ['n is divisible by 4 and by 6', '6k and 4k are whole numbers'],
    ],
  },
]

export const by60: Proof[] = [
  {
    given: 'A positive integer n.',
    prove: 'n is divisible by 60 if and only if it is divisible by both 5 and 12.',
    rows: [
      ['If n = 60k, then n = 5 × (12k) and n = 12 × (5k)', '60 = 5 × 12'],
      ['Conversely, let n be divisible by 5 and 12. Write n = 12m', 'n is divisible by 12'],
      ['5 divides 12m', 'n is divisible by 5'],
      ['5 divides m. Write m = 5k', '5 is prime and does not divide 12'],
      ['n = 12 × 5k = 60k', 'Substitute'],
    ],
  },
]

export const threeFactors: Proof[] = [
  {
    given: 'A positive integer n.',
    prove: 'n has exactly 3 factors if and only if it is the square of a prime number.',
    rows: [
      ['Let n = p² with p prime. A factor of n can contain only the prime p, at most twice', 'Prime factorisation'],
      ['So the factors are 1, p and p²: exactly 3', 'They are different, because p > 1'],
      ['Conversely, let n have exactly 3 factors. Then n = m² for a whole number m', '3 is odd; Example 3, statement Q'],
      ['m > 1, so 1, m and m² are 3 different factors, and there are no others', '1 has only one factor'],
      ['If m had a factor d with 1 < d < m, then d would be a fourth factor of n', 'A factor of m is a factor of m²'],
      ['So m has no such factor: m is prime', 'n has only 3 factors'],
    ],
  },
]

export const fourDivisors: Proof[] = [
  {
    given: 'n = pq, where p and q are two different primes.',
    prove: 'n has exactly 4 divisors.',
    rows: [
      ['A divisor of n can contain only the primes p and q, each at most once', 'Prime factorisation'],
      ['The possible divisors are 1, p, q and pq', 'Use p or not, and q or not'],
      ['They are 4 different numbers', 'p ≠ q, and both are more than 1'],
    ],
  },
]

export const commonFactor: Proof[] = [
  {
    given: 'A positive integer n.',
    prove: 'n and n + 3 have no common factor except 1 if and only if n is not a multiple of 3.',
    rows: [
      ['If n = 3k, then n + 3 = 3(k + 1), so 3 is a common factor', 'Take out the factor 3'],
      ['So if the only common factor is 1, then n is not a multiple of 3', 'Otherwise 3 would be a common factor'],
      ['Conversely, let n not be a multiple of 3, and let d be a common factor of n and n + 3', 'Assumption'],
      ['d divides (n + 3) − n = 3, so d = 1 or d = 3', 'A common factor divides the difference; 3 is prime'],
      ['d ≠ 3', 'n is not a multiple of 3'],
      ['d = 1', 'The only possibility left'],
    ],
  },
]

export const by8: Proof[] = [
  {
    given: 'n is divisible by 8.',
    prove: 'n is divisible by both 2 and 4.',
    rows: [
      ['n = 8k for a whole number k', 'Definition of divisible'],
      ['n = 2 × (4k) and n = 4 × (2k)', '8 = 2 × 4'],
      ['n is divisible by 2 and by 4', '4k and 2k are whole numbers'],
    ],
  },
]

export const digitsOf3: Proof[] = [
  {
    given: 'A whole number N with any number of digits. Let s be the sum of its digits.',
    prove: 'N is divisible by 3 if and only if s is a multiple of 3.',
    rows: [
      ['N is the sum of digit × 1, digit × 10, digit × 100, digit × 1000, …', 'Place value'],
      ['10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1, …', 'Every place value is a number made of 9s, plus 1'],
      ['N = (a sum of digits × 9, 99, 999, …) + s', 'Open the brackets; the “+ 1” parts add up to s'],
      ['N = 3t + s for a whole number t', '9, 99, 999, … are all multiples of 3'],
      ['If 3 divides s, then 3 divides N', 'A sum of two multiples of 3'],
      ['If 3 divides N, then 3 divides s = N − 3t', 'A difference of two multiples of 3'],
    ],
  },
]

export const sixAndThree: Proof[] = [
  {
    given: 'A number n is a multiple of 6.',
    prove: 'n is a multiple of 3.',
    rows: [
      ['n = 6k for a whole number k', 'Definition of a multiple'],
      ['n = 3 × (2k)', '6 = 3 × 2'],
      ['n is a multiple of 3', '2k is a whole number'],
    ],
  },
]

export const oddFactors: Proof[] = [
  {
    given: 'n has an odd number of factors.',
    prove: 'n is a perfect square (Statement Q)',
    rows: [
      ['Every factor d has the partner n ÷ d', 'd × (n ÷ d) = n'],
      ['The partner of the partner is d again, so the factors split into pairs', 'n ÷ (n ÷ d) = d'],
      ['If every factor had a partner different from itself, the number of factors would be even', 'They would all come in twos'],
      ['So some factor f is its own partner', 'The number of factors is odd'],
      ['n = f × f is a perfect square', 'f × (partner of f) = n'],
    ],
  },
  {
    given: 'n is a perfect square: n = f × f with f > 0.',
    prove: 'n has an odd number of factors (Statement P)',
    rows: [
      ['f is its own partner', 'f × f = n'],
      ['If g is also its own partner, then g × g = f × f', 'g × g = n'],
      ['If g < f, then g × g < f × f. If g > f, then g × g > f × f', 'For positive numbers'],
      ['So g = f: there is exactly one factor that is its own partner', 'The two products are equal'],
      ['All other factors come in pairs', 'Their partner is a different number'],
      ['The number of factors is (an even number) + 1, which is odd', 'Count the pairs and f'],
    ],
  },
]

export const pythagorasConverse: Proof[] = [
  {
    given: 'In ∆ABC, BC = a, CA = b, AB = c and a² + b² = c².',
    prove: '∠C = 90°',
    construction: 'Draw ∆XYZ with ∠Z = 90°, YZ = a and XZ = b.',
    rows: [
      ['XY² = a² + b²', 'Baudhāyana–Pythagoras theorem in ∆XYZ'],
      ['XY² = c²', 'a² + b² = c² (given)'],
      ['XY = c', 'Lengths are positive'],
      ['BC = YZ, CA = ZX, AB = XY', 'Construction, and the line above'],
      ['∆ABC ≅ ∆XYZ', 'SSS'],
      ['∠C = ∠Z = 90°', CPCT],
    ],
  },
]

export const fermat: Proof[] = [
  {
    given: 'The number 2³² + 1 (the case n = 5 of Fermat’s claim).',
    prove: '641 divides 2³² + 1.',
    rows: [
      ['641 = 5⁴ + 2⁴ and 641 = 5 × 2⁷ + 1', '625 + 16 and 640 + 1'],
      ['641 divides 5⁴ × 2²⁸ + 2³²', 'It is (5⁴ + 2⁴) × 2²⁸'],
      ['Let t = 5 × 2⁷. Then 5⁴ × 2²⁸ − 1 = t⁴ − 1 = (t + 1)(t − 1)(t² + 1)', 'Factorise'],
      ['641 divides 5⁴ × 2²⁸ − 1', 't + 1 = 641'],
      ['641 divides the difference (5⁴ × 2²⁸ + 2³²) − (5⁴ × 2²⁸ − 1) = 2³² + 1', 'A difference of two multiples'],
      ['2³² + 1 is not prime', 'It is larger than 641 and has the factor 641'],
    ],
  },
]

export const neverOnlyPrimes: Proof[] = [
  {
    given: 'A whole number c > 1, and the expression n² + n + c.',
    prove: 'For n = c its value is not prime.',
    rows: [
      ['For n = c the value is c² + c + c = c² + 2c', 'Substitute'],
      ['c² + 2c = c × (c + 2)', 'Take out the factor c'],
      ['Both factors are more than 1, so the value is not prime', 'c > 1'],
    ],
  },
]

