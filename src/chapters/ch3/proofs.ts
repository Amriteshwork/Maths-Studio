import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw

export const debtTimesDebt: Proof[] = [
  {
    given: 'The distributive law, $a + 0 = a$ and $a × 0 = 0$.'.replace(/×/g, r`\times`),
    prove: r`$(-a) \times (-b) = ab$ for all numbers $a$ and $b$.`,
    rows: [
      [r`$(-a) \times b + a \times b = (-a + a) \times b = 0 \times b = 0$`, 'Distributive law; a number and its opposite add up to 0'],
      [r`So $(-a) \times b = -ab$`, 'It is the number that gives 0 together with ab'],
      [r`$(-a) \times (-b) + (-a) \times b = (-a) \times (-b + b) = (-a) \times 0 = 0$`, 'Distributive law again'],
      [r`So $(-a) \times (-b)$ is the opposite of $(-a) \times b = -ab$`, 'Their sum is 0'],
      [r`Therefore $(-a) \times (-b) = ab$`, r`The opposite of $-ab$ is $ab$`],
    ],
  },
]

export const zeroProduct: Proof[] = [
  {
    given: 'The distributive law and $0 + 0 = 0$.',
    prove: r`$a \times 0 = 0$ for every number $a$.`,
    rows: [
      [r`$a \times 0 = a \times (0 + 0)$`, '0 + 0 = 0'],
      [r`$= a \times 0 + a \times 0$`, 'Distributive law'],
      [r`Subtract $a \times 0$ from both sides: $0 = a \times 0$`, 'A number minus itself is 0'],
    ],
  },
]

export const crossMultiply: Proof[] = [
  {
    given: r`$\frac{a}{b}$ and $\frac{c}{d}$ with $b \neq 0$ and $d \neq 0$.`,
    prove: r`$\frac{a}{b} = \frac{c}{d}$ if and only if $ad = bc$.`,
    rows: [
      [r`$\frac{a}{b} = \frac{ad}{bd}$ and $\frac{c}{d} = \frac{bc}{bd}$`, 'Multiply numerator and denominator by the same number, which is not 0'],
      [r`If $ad = bc$, both fractions have the same numerator and the same denominator. So they are equal`, 'First direction'],
      [r`If $\frac{ad}{bd} = \frac{bc}{bd}$, multiply both sides by $bd$: $ad = bc$`, r`Second direction; $bd \neq 0$`],
    ],
  },
]

export const closure: Proof[] = [
  {
    given: r`Rational numbers $\frac{a}{b}$ and $\frac{c}{d}$: $a, b, c, d$ are integers, $b \neq 0$, $d \neq 0$.`,
    prove: 'Their sum, difference, product and quotient (if we do not divide by 0) are rational.',
    rows: [
      [r`$\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}$`, r`Common denominator $bd$`],
      [r`$\frac{a}{b} \times \frac{c}{d} = \frac{ac}{bd}$`, 'Rule for products'],
      [r`$ad \pm bc$, $ac$ and $bd$ are integers`, 'Integers are closed under +, − and ×'],
      [r`$bd \neq 0$, so these three results are rational`, 'A product is 0 only if one of the factors is 0'],
      [r`If $\frac{c}{d} \neq 0$, then $c \neq 0$, and $\frac{a}{b} \div \frac{c}{d} = \frac{ad}{bc}$ has the denominator $bc \neq 0$`, 'So the quotient is rational too'],
    ],
  },
]

export const distributive: Proof[] = [
  {
    given: r`Rational numbers $p = \frac{a}{b}$, $q = \frac{c}{m}$ and $r = \frac{d}{m}$. ($q$ and $r$ already have a common denominator.)`,
    prove: '$p(q + r) = pq + pr$',
    rows: [
      [r`$p(q + r) = \frac{a}{b} \times \frac{c + d}{m} = \frac{a(c + d)}{bm}$`, 'Rules for sums and products'],
      [r`$= \frac{ac + ad}{bm}$`, 'Distributive law for integers'],
      [r`$= \frac{ac}{bm} + \frac{ad}{bm} = pq + pr$`, 'Same denominator'],
    ],
  },
]

export const average: Proof[] = [
  {
    given: 'Two rational numbers $a$ and $b$ with $a < b$.',
    prove: r`$\frac{a + b}{2}$ is rational, and $a < \frac{a + b}{2} < b$.`,
    rows: [
      [r`$a + b$ is rational, and so is $\frac{a + b}{2}$`, 'Rational numbers are closed under addition, and under division by 2'],
      ['$a < b$. Add $a$ on both sides: $2a < a + b$', 'Adding the same number keeps the order'],
      [r`Divide by 2: $a < \frac{a + b}{2}$`, 'Dividing by a positive number keeps the order'],
      ['$a < b$. Add $b$ on both sides: $a + b < 2b$', 'Same reason'],
      [r`Divide by 2: $\frac{a + b}{2} < b$`, 'Same reason'],
      [r`So $a < \frac{a + b}{2} < b$`, 'Put the two results together. If $b < a$, exchange the names'],
    ],
  },
]

export const infinitelyMany: Proof[] = [
  {
    given: 'Two rational numbers $a < b$.',
    prove: 'There are infinitely many rational numbers between them.',
    rows: [
      [r`Let $c_1 = \frac{a + b}{2}$. Then $a < c_1 < b$, and $c_1$ is rational`, 'The average lies between'],
      [r`Let $c_2 = \frac{a + c_1}{2}$. Then $a < c_2 < c_1$`, 'Use the same fact for $a$ and $c_1$'],
      [r`Go on: $c_{n+1} = \frac{a + c_n}{2}$ gives $a < c_{n+1} < c_n$`, 'The step works every time'],
      ['So $c_1 > c_2 > c_3 > \\dots$ are all different, and all lie between $a$ and $b$', 'Each one is smaller than the one before'],
      ['The list never ends, so there are infinitely many', 'There is no last step'],
    ],
  },
]

export const evenSquare: Proof[] = [
  {
    given: 'An integer $p$ with $p^2$ even.',
    prove: '$p$ is even.',
    rows: [
      ['Suppose $p$ is odd: $p = 2k + 1$', 'Assume the opposite'],
      ['$p^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$', 'Expand the square'],
      ['So $p^2$ is odd', 'It is 1 more than an even number'],
      ['But $p^2$ is even. This is a contradiction, so $p$ is even', 'An integer cannot be both odd and even'],
    ],
  },
]

/** √n is irrational, for a prime n. */
const prime = (n: number, lemma: [string, string][]): Proof => ({
  given: `The number $\\sqrt{${n}}$: the positive number with the square ${n}.`,
  prove: `$\\sqrt{${n}}$ is irrational.`,
  rows: [
    [`Suppose $\\sqrt{${n}} = \\frac{p}{q}$, where $p$ and $q$ are integers, $q \\neq 0$, without a common factor other than 1`, 'Assume the opposite; every fraction can be reduced'],
    [`$p^2 = ${n}q^2$`, 'Square both sides and multiply by $q^2$'],
    [`So $p^2$ is divisible by ${n}`, `It is ${n} times an integer`],
    ...lemma,
    [`Then $p$ is divisible by ${n}: $p = ${n}k$`, 'The only remaining case'],
    [`$${n * n}k^2 = ${n}q^2$, so $q^2 = ${n}k^2$`, `Put $p = ${n}k$ into the equation and divide by ${n}`],
    [`So $q^2$ is divisible by ${n}, and then $q$ is divisible by ${n} too`, 'Same reasoning as for $p$'],
    [`$p$ and $q$ have the common factor ${n}. This is a contradiction`, 'We assumed that they have no common factor'],
    [`So $\\sqrt{${n}}$ is irrational`, 'The assumption was wrong'],
  ],
})
export const root3 = [prime(3, [[r`If $p = 3k \pm 1$, then $p^2 = 9k^2 \pm 6k + 1$ leaves the remainder 1 when divided by 3`, 'Every integer that is not divisible by 3 has this form']])]
export const root5 = [
  prime(5, [
    [r`If $p = 5k \pm 1$, then $p^2 = 25k^2 \pm 10k + 1$ leaves the remainder 1 when divided by 5`, 'Check all integers that are not divisible by 5'],
    [r`If $p = 5k \pm 2$, then $p^2 = 25k^2 \pm 20k + 4$ leaves the remainder 4 when divided by 5`, 'There are no other cases'],
  ]),
]

export const rootN: Proof[] = [
  {
    given: 'A positive integer $n$ that is not a perfect square.',
    prove: r`$\sqrt{n}$ is irrational.`,
    rows: [
      [r`Suppose $\sqrt{n} = \frac{p}{q}$ with positive integers $p$ and $q$. Then $p^2 = nq^2$`, 'Assume the opposite, and square'],
      ['In the prime factorisation of $p^2$ every prime appears an even number of times. The same is true for $q^2$', 'Squaring doubles the number of times'],
      ['$n$ is not a perfect square. So some prime appears an odd number of times in $n$', 'If all appeared an even number of times, $n$ would be a square'],
      ['This prime appears an odd number of times in $nq^2$', 'odd + even = odd'],
      ['But it appears an even number of times in $p^2 = nq^2$. This is a contradiction', 'The prime factorisation is unique'],
      [r`So $\sqrt{n}$ is irrational`, r`This covers $\sqrt{3}, \sqrt{5}, \sqrt{7}$ and $\sqrt{10}$ at once`],
    ],
  },
]

export const spiral: Proof[] = [
  {
    given: 'The square root spiral: the first right triangle has the legs 1 and 1. Each next triangle has the last hypotenuse and a new side of length 1 as its legs.',
    prove: r`The hypotenuse of triangle number $n$ is $\sqrt{n + 1}$.`,
    rows: [
      [r`Triangle 1: $h_1^2 = 1^2 + 1^2 = 2$, so $h_1 = \sqrt{2}$`, 'Baudhāyana–Pythagoras theorem'],
      [r`Suppose triangle $n$ has $h_n = \sqrt{n + 1}$`, 'We know it for $n = 1$'],
      [r`Triangle $n + 1$: $h_{n+1}^2 = h_n^2 + 1^2 = (n + 1) + 1 = n + 2$`, 'Same theorem; the new side has length 1'],
      [r`So $h_{n+1} = \sqrt{n + 2}$`, 'The formula is right for the next triangle too'],
      ['So it is true for triangle 1, then for 2, then for 3, and so on', 'Each triangle hands it on to the next one'],
    ],
  },
]

export const terminating: Proof[] = [
  {
    given: r`A fraction $\frac{p}{q}$ in lowest terms with $q > 0$.`,
    prove: 'Its decimal terminates if and only if $q$ has no prime factor other than 2 and 5.',
    rows: [
      ['**First direction.** Let $q = 2^a \\times 5^b$, and let $m$ be the larger one of $a$ and $b$', '$a = b = 0$ is allowed: then $q = 1$'],
      [r`Multiply numerator and denominator by $2^{m-a} \times 5^{m-b}$. The denominator becomes $2^m \times 5^m = 10^m$`, 'Both exponents are 0 or positive'],
      ['So the decimal ends after at most $m$ places', 'Dividing by $10^m$ moves the decimal point $m$ places'],
      [r`**Second direction.** Let the decimal end after $m$ places. Then $\frac{p}{q} = \frac{N}{10^m}$ with an integer $N$`, 'Move the decimal point'],
      ['So $p \\times 10^m = q \\times N$, and $q$ divides $p \\times 10^m$', 'Cross multiplication'],
      ['$q$ and $p$ have no common factor, so $q$ divides $10^m = 2^m \\times 5^m$', 'No prime factor of $q$ can come from $p$'],
      ['So $q$ has no prime factor other than 2 and 5', 'Prime factorisation is unique'],
    ],
  },
]

export const repeats: Proof[] = [
  {
    given: r`A rational number $\frac{p}{q}$ with $q > 0$.`,
    prove: 'Its decimal terminates, or it repeats with a block of at most $q - 1$ digits.',
    rows: [
      ['In each step of the long division the remainder is one of 0, 1, 2, …, $q - 1$', 'A remainder is smaller than the divisor'],
      ['If the remainder 0 appears, the decimal ends', 'Nothing is left to divide'],
      ['If not, only $q - 1$ remainders are possible. So among $q$ remainders in a row, two are equal', 'There are more places than different values'],
      ['The next digit and the next remainder depend only on the present remainder', 'After the decimal point we always bring down a 0'],
      ['So from the second equal remainder on, all digits come again in the same order', 'Same start, same steps'],
      ['The block is at most $q - 1$ digits long', 'The remainders inside one block are all different'],
    ],
  },
]

export const repeatingIsRational: Proof[] = [
  {
    given: 'A decimal $x$ with $m$ digits after the point that do not repeat, and then a block of $n$ digits that repeats.',
    prove: '$x$ is rational.',
    rows: [
      ['$10^m x$ has the repeating block directly after the decimal point', 'Move the decimal point $m$ places'],
      ['$10^{m+n} x$ has the same digits after the decimal point', 'Move it by one more full block'],
      ['So $10^{m+n} x - 10^m x$ is an integer $N$', 'The equal parts after the decimal point cancel'],
      [r`$x = \frac{N}{10^m(10^n - 1)}$`, r`Take out $x$; the denominator is not 0 because $n \geq 1$`],
      ['So $x$ is rational. An irrational number never repeats', 'If it did, it would be rational by this proof'],
    ],
  },
]

export const nines: Proof[] = [
  {
    given: r`$x = 0.\overline{9} = 0.999\dots$`,
    prove: '$x = 1$',
    rows: [
      [r`$10x = 9.\overline{9}$`, 'Multiplying by 10 moves the decimal point one place'],
      [r`$10x - x = 9.\overline{9} - 0.\overline{9} = 9$`, 'The digits after the decimal point are the same and cancel'],
      ['$9x = 9$, so $x = 1$', 'Divide by 9'],
    ],
  },
  {
    given: r`The same number, without subtracting infinite decimals.`,
    prove: 'No number lies between $x$ and 1, so $x = 1$.',
    rows: [
      ['0.9, 0.99, 0.999, … differ from 1 by 0.1, 0.01, 0.001, …', 'Subtract'],
      [r`$x$ is at least as large as each of them, and not larger than 1. So $0 \leq 1 - x \leq \frac{1}{10^n}$ for every $n$`, 'Each of them is a beginning of $x$'],
      ['A positive number cannot be smaller than all of 0.1, 0.01, 0.001, …', 'These numbers become smaller than every positive number'],
      ['So $1 - x = 0$, and $x = 1$', 'Nothing else is possible'],
    ],
  },
]

export const negativeProduct: Proof[] = [
  {
    given: r`Rational numbers $a \neq 0$ and $b \neq 0$ with $a + \frac{1}{b} = 0$.`,
    prove: '$ab$ is negative.',
    rows: [
      [r`$a = -\frac{1}{b}$`, r`Subtract $\frac{1}{b}$ from both sides`],
      [r`$ab = -\frac{1}{b} \times b = -1$`, r`Multiply by $b$; $b \neq 0$`],
      ['$-1 < 0$, so $ab$ is negative', 'It is always −1'],
    ],
  },
]

export const fourPlaces: Proof[] = [
  {
    given: 'A rational number $x$ whose last non-zero decimal digit stands in the 4th decimal place.',
    prove: r`$x = \frac{p}{10^4}$ with an integer $p$ not divisible by 10, and the denominator in lowest terms is divisible by $2^4$ or by $5^4$.`,
    rows: [
      [r`$p = 10^4 \times x$ is an integer, so $x = \frac{p}{10^4}$`, 'Moving the decimal point 4 places leaves no digits behind it'],
      ['The last digit of $p$ is the 4th decimal digit of $x$. It is not 0', 'Given'],
      ['So $p$ is not divisible by 10', 'Multiples of 10 end in 0'],
      ['So $p$ is not divisible by 2, or it is not divisible by 5', r`If both divided $p$, then $2 \times 5 = 10$ would divide $p$`],
      [r`$10^4 = 2^4 \times 5^4$. If 2 does not divide $p$, no factor 2 can be cancelled, and $2^4$ stays in the denominator`, 'Only common factors can be cancelled'],
      ['If 5 does not divide $p$, then $5^4$ stays in the denominator', 'Same reason'],
      ['So the lowest denominator is divisible by $2^4$ or by $5^4$', 'One of the two cases must happen'],
    ],
  },
]

export const gapCount: Proof[] = [
  {
    given: r`$a = \frac{k_1}{m}$ and $b = \frac{k_2}{m}$ with integers $k_1 < k_2$ and $m > 0$.`,
    prove: r`There are at least $n$ fractions with the denominator $m$ and an integer numerator strictly between $a$ and $b$ if and only if $k_2 - k_1 \geq n + 1$.`,
    rows: [
      [r`$\frac{k_1}{m} < \frac{k}{m} < \frac{k_2}{m}$ means $k_1 < k < k_2$`, '$m$ is positive'],
      ['The possible integers are $k_1 + 1, k_1 + 2, \\dots, k_2 - 1$', 'Strictly between'],
      ['There are exactly $k_2 - k_1 - 1$ of them', 'Count them: from $k_1 + 1$ to $k_2 - 1$'],
      [r`$k_2 - k_1 - 1 \geq n$ is the same as $k_2 - k_1 \geq n + 1$`, 'Add 1 on both sides'],
      ['So $k_2 - k_1 > n + 1$ is enough, but it asks for one more than we need', r`$k_2 - k_1 = n + 1$ already gives exactly $n$ numbers`],
    ],
  },
]

export const allZero: Proof[] = [
  {
    given: 'Rational numbers $x, y, z$ with $x + y + z = 0$ and $xy + yz + zx = 0$.',
    prove: '$x = y = z = 0$',
    rows: [
      ['$(x + y + z)^2 = x^2 + y^2 + z^2 + 2(xy + yz + zx)$', 'Multiply out'],
      [r`$0^2 = x^2 + y^2 + z^2 + 2 \times 0$`, 'Put in the two given values'],
      ['So $x^2 + y^2 + z^2 = 0$', 'Simplify'],
      ['Each square is 0 or positive', 'The square of a rational number is never negative'],
      ['If one of them were positive, the sum would be positive. So $x^2 = y^2 = z^2 = 0$', 'The sum is 0'],
      ['So $x = y = z = 0$', 'Only 0 has the square 0'],
    ],
  },
]
