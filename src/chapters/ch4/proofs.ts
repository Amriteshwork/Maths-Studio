import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw

export const squareSum: Proof[] = [
  {
    given: 'Any two numbers $a$ and $b$: positive, negative or zero.',
    prove: '$(a + b)^2 = a^2 + 2ab + b^2$ and $(a - b)^2 = a^2 - 2ab + b^2$',
    rows: [
      ['$(a + b)^2 = (a + b)(a + b)$', 'Meaning of the square'],
      ['$= a(a + b) + b(a + b)$', 'Distributive law'],
      ['$= a^2 + ab + ba + b^2$', 'Distributive law again'],
      ['$= a^2 + 2ab + b^2$', '$ba = ab$'],
      ['This is true for all numbers. So we may put $-b$ in place of $b$: $(a + (-b))^2 = a^2 + 2a(-b) + (-b)^2$', 'An identity is true for every value'],
      ['So $(a - b)^2 = a^2 - 2ab + b^2$', '$(-b)^2 = b^2$'],
    ],
  },
]

export const compareSquares: Proof[] = [
  {
    given: 'Two numbers $a$ and $b$.',
    prove: '$(a + b)^2$ is greater than, equal to or less than $a^2 + b^2$ exactly when $ab$ is positive, zero or negative.',
    rows: [
      ['$(a + b)^2 - (a^2 + b^2) = 2ab$', 'Identity for $(a + b)^2$'],
      ['If $a$ and $b$ have the same sign, then $2ab > 0$, so $(a + b)^2 > a^2 + b^2$', 'The difference is positive'],
      ['If $a$ and $b$ have different signs, then $2ab < 0$, so $(a + b)^2 < a^2 + b^2$', 'The difference is negative'],
      ['If $a = 0$ or $b = 0$, then $2ab = 0$, and both are equal', 'The difference is 0'],
      ['So in each case the sign of $ab$ decides, and the converse is true too', 'There are no other cases, and the three results exclude each other'],
    ],
  },
]

export const threeSquares: Proof[] = [
  {
    given: 'Three consecutive square numbers $(n - 1)^2, n^2, (n + 1)^2$.',
    prove: '$(n - 1)^2 + (n + 1)^2 - 2n^2 = 2$',
    rows: [
      ['$(n - 1)^2 = n^2 - 2n + 1$ and $(n + 1)^2 = n^2 + 2n + 1$', 'Identities for squares'],
      ['$(n - 1)^2 + (n + 1)^2 = 2n^2 + 2$', '$-2n$ and $+2n$ cancel'],
      ['$2n^2 + 2 - 2n^2 = 2$', 'Subtract twice the middle square'],
    ],
  },
]
export const fourSquares: Proof[] = [
  {
    given: 'Four consecutive square numbers $n^2, (n + 1)^2, (n + 2)^2, (n + 3)^2$.',
    prove: '$n^2 - (n + 1)^2 - (n + 2)^2 + (n + 3)^2 = 4$',
    rows: [
      ['$(n + 1)^2 + (n + 2)^2 = 2n^2 + 6n + 5$', 'Expand and add'],
      ['$n^2 + (n + 3)^2 = 2n^2 + 6n + 9$', 'Expand and add'],
      ['The difference is $9 - 5 = 4$', '$2n^2 + 6n$ cancels'],
    ],
  },
]

export const threeTerms: Proof[] = [
  {
    given: 'Any three numbers $a$, $b$ and $c$.',
    prove: '$(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$',
    rows: [
      ['$(a + b + c)^2 = (a + (b + c))^2$', 'Associative law'],
      ['$= a^2 + 2a(b + c) + (b + c)^2$', 'Square of a sum of two terms'],
      ['$= a^2 + 2ab + 2ac + b^2 + 2bc + c^2$', 'Distributive law, and the same identity for $b + c$'],
      ['$= a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$', 'Change the order'],
    ],
  },
]

export const fourSquareSum: Proof[] = [
  {
    given: 'Any three numbers $a$, $b$ and $c$.',
    prove: '$(a + b + c)^2 + (a + b - c)^2 + (a - b + c)^2 + (a - b - c)^2 = (2a)^2 + (2b)^2 + (2c)^2$',
    rows: [
      ['$(a + b + c)^2 + (a + b - c)^2 = 2(a + b)^2 + 2c^2$', '$(p + q)^2 + (p - q)^2 = 2p^2 + 2q^2$ with $p = a + b$, $q = c$'],
      ['$(a - b + c)^2 + (a - b - c)^2 = 2(a - b)^2 + 2c^2$', 'The same with $p = a - b$'],
      ['The sum is $2[(a + b)^2 + (a - b)^2] + 4c^2$', 'Add the two lines'],
      ['$= 2(2a^2 + 2b^2) + 4c^2 = 4a^2 + 4b^2 + 4c^2$', 'The same fact for $a$ and $b$'],
      ['$= (2a)^2 + (2b)^2 + (2c)^2$', '$4a^2 = (2a)^2$'],
    ],
  },
]

export const differenceSquares: Proof[] = [
  {
    given: 'Any two numbers $a$ and $b$.',
    prove: '$(a + b)(a - b) = a^2 - b^2$, and so $a^2 = (a + b)(a - b) + b^2$',
    rows: [
      ['$(a + b)(a - b) = a(a - b) + b(a - b)$', 'Distributive law'],
      ['$= a^2 - ab + ba - b^2$', 'Distributive law'],
      ['$= a^2 - b^2$', '$-ab + ba = 0$'],
      ['$a^2 = (a + b)(a - b) + b^2$', 'Add $b^2$ on both sides'],
    ],
  },
]

export const endsIn5: Proof[] = [
  {
    given: 'A number that ends in 5: $N = 10n + 5$.',
    prove: '$N^2 = 100 \\times n(n + 1) + 25$',
    rows: [
      ['$N^2 = (N + 5)(N - 5) + 5^2$', '$a^2 = (a + b)(a - b) + b^2$ with $b = 5$'],
      ['$= (10n + 10)(10n) + 25$', '$N + 5 = 10n + 10$ and $N - 5 = 10n$'],
      ['$= 100n(n + 1) + 25$', 'Take out 10 from each factor'],
      ['So the last two digits are 25, and in front of them stands $n(n + 1)$', 'Multiplying by 100 moves the digits two places'],
    ],
  },
]

export const product: Proof[] = [
  {
    given: 'Any numbers $a, b, p, q$ and $x$.',
    prove: '$(px + a)(qx + b) = pqx^2 + (pb + aq)x + ab$. For $p = q = 1$: $(x + a)(x + b) = x^2 + (a + b)x + ab$',
    rows: [
      ['$(px + a)(qx + b) = px(qx + b) + a(qx + b)$', 'Distributive law'],
      ['$= pqx^2 + pbx + aqx + ab$', 'Distributive law'],
      ['$= pqx^2 + (pb + aq)x + ab$', 'Put the two $x$-terms together'],
      ['With $p = q = 1$ this is $x^2 + (a + b)x + ab$', 'Put in the values'],
    ],
  },
]

export const cubeSum: Proof[] = [
  {
    given: 'Any two numbers $a$ and $b$.',
    prove: '$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ and $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$',
    rows: [
      ['$(a + b)^3 = (a + b)(a^2 + 2ab + b^2)$', 'The cube is the number times its square'],
      ['$= a^3 + 2a^2b + ab^2 + a^2b + 2ab^2 + b^3$', 'Multiply by $a$, then by $b$'],
      ['$= a^3 + 3a^2b + 3ab^2 + b^3$', 'Put like terms together'],
      ['Put $-b$ in place of $b$: $(-b)^2 = b^2$ and $(-b)^3 = -b^3$', 'The identity is true for all numbers'],
      ['So $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$', 'The odd powers of $b$ change their sign'],
    ],
  },
]

export const cubesFactor: Proof[] = [
  {
    given: 'Any two numbers $x$ and $y$.',
    prove: '$x^3 - y^3 = (x - y)(x^2 + xy + y^2)$ and $x^3 + y^3 = (x + y)(x^2 - xy + y^2)$',
    rows: [
      ['$(x - y)(x^2 + xy + y^2) = x^3 + x^2y + xy^2 - x^2y - xy^2 - y^3$', 'Distributive law'],
      ['$= x^3 - y^3$', 'The four terms in the middle cancel'],
      ['Put $-y$ in place of $y$: $x^3 - (-y)^3 = (x + y)(x^2 - xy + y^2)$', 'The identity is true for all numbers'],
      ['$-(-y)^3 = y^3$, so $x^3 + y^3 = (x + y)(x^2 - xy + y^2)$', '$(-y)^3 = -y^3$'],
    ],
  },
]

export const powerFactor: Proof[] = [
  {
    given: 'Any numbers $x$ and $y$, and a natural number $n$.',
    prove: '$x - y$ is a factor of $x^n - y^n$.',
    rows: [
      ['Let $S = x^{n-1} + x^{n-2}y + x^{n-3}y^2 + \\dots + xy^{n-2} + y^{n-1}$', 'We guess the other factor from the cases $n = 2$ and $n = 3$'],
      ['$xS = x^n + x^{n-1}y + x^{n-2}y^2 + \\dots + xy^{n-1}$', 'Multiply each term by $x$'],
      ['$yS = x^{n-1}y + x^{n-2}y^2 + \\dots + xy^{n-1} + y^n$', 'Multiply each term by $y$'],
      ['$xS - yS = x^n - y^n$', 'All terms are in both lines, except $x^n$ and $y^n$'],
      ['So $(x - y)S = x^n - y^n$', 'Distributive law'],
    ],
  },
]

export const threeCubes: Proof[] = [
  {
    given: 'Any three numbers $x$, $y$ and $z$.',
    prove: '$x^3 + y^3 + z^3 - 3xyz = (x + y + z)(x^2 + y^2 + z^2 - xy - yz - zx)$',
    rows: [
      ['$x^3 + y^3 = (x + y)^3 - 3xy(x + y)$', 'From $(x + y)^3 = x^3 + 3x^2y + 3xy^2 + y^3$'],
      ['Let $s = x + y$. The left side is $s^3 + z^3 - 3xys - 3xyz$', 'Put it in'],
      ['$= (s + z)(s^2 - sz + z^2) - 3xy(s + z)$', 'Sum of two cubes; take out $3xy$'],
      ['$= (s + z)(s^2 - sz + z^2 - 3xy)$', 'Take out $s + z$'],
      ['$s^2 - 3xy = x^2 + 2xy + y^2 - 3xy = x^2 + y^2 - xy$, and $sz = xz + yz$', 'Put $s = x + y$ back'],
      ['So it is $(x + y + z)(x^2 + y^2 + z^2 - xy - yz - zx)$', 'Collect the terms'],
    ],
  },
]

export const zeroSum: Proof[] = [
  {
    given: 'Three numbers with $a + b + c = 0$.',
    prove: '$a^3 + b^3 + c^3 = 3abc$',
    rows: [
      ['$a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$', 'Identity'],
      ['$= 0 \\times (a^2 + b^2 + c^2 - ab - bc - ca) = 0$', '$a + b + c = 0$'],
      ['So $a^3 + b^3 + c^3 = 3abc$', 'Add $3abc$ on both sides'],
    ],
  },
]

export const samePR: Proof[] = [
  {
    given: r`$x - 2$ and $x - \frac{1}{2}$ are factors of $px^2 + 5x + r$.`,
    prove: '$p = r$',
    rows: [
      ['$x - 2$ is a factor. So the expression is 0 for $x = 2$: $4p + 10 + r = 0$', 'A product is 0 if one of its factors is 0'],
      [r`$x - \frac{1}{2}$ is a factor. So it is 0 for $x = \frac{1}{2}$: $\frac{p}{4} + \frac{5}{2} + r = 0$`, 'Same reason'],
      ['Multiply the second equation by 4: $p + 10 + 4r = 0$', 'Remove the fractions'],
      ['So $4p + 10 + r = p + 10 + 4r$, and $3p = 3r$', 'Both are 0, so they are equal'],
      ['$p = r$', 'Divide by 3'],
    ],
  },
]

export const minus25: Proof[] = [
  {
    given: '$a + b + c = 5$ and $ab + bc + ca = 10$.',
    prove: '$a^3 + b^3 + c^3 - 3abc = -25$',
    rows: [
      ['$(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$', 'Identity'],
      ['$25 = a^2 + b^2 + c^2 + 20$, so $a^2 + b^2 + c^2 = 5$', 'Put in the given values'],
      ['$a^3 + b^3 + c^3 - 3abc = (a + b + c)[a^2 + b^2 + c^2 - (ab + bc + ca)]$', 'Identity'],
      [r`$= 5 \times (5 - 10) = -25$`, 'Put in the values'],
    ],
  },
]

export const notReal: Proof[] = [
  {
    given: 'Real numbers $a$, $b$ and $c$.',
    prove: r`$a^2 + b^2 + c^2 \geq ab + bc + ca$`,
    rows: [
      [r`$(a - b)^2 + (b - c)^2 + (c - a)^2 \geq 0$`, 'Squares of real numbers are never negative'],
      [r`$2a^2 + 2b^2 + 2c^2 - 2ab - 2bc - 2ca \geq 0$`, 'Multiply out'],
      [r`$a^2 + b^2 + c^2 \geq ab + bc + ca$`, 'Divide by 2'],
    ],
  },
]

export const divisibleBy6: Proof[] = [
  {
    given: 'A natural number $n$.',
    prove: '$n^3 - n$ is divisible by 6.',
    rows: [
      ['$n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$', 'Take out $n$; difference of squares'],
      ['These are three consecutive integers', '$n - 1$, $n$, $n + 1$'],
      ['One of the two neighbours $n - 1$ and $n$ is even. So the product is divisible by 2', 'Every second integer is even'],
      ['One of the three is a multiple of 3. So the product is divisible by 3', 'Every third integer is a multiple of 3'],
      ['So the product is divisible by 6', r`2 and 3 have no common factor, and $2 \times 3 = 6$. For $n = 1$ the product is 0, and $0 = 6 \times 0$`],
    ],
  },
]

export const zeroProduct: Proof[] = [
  {
    given: 'Two numbers with $uv = 0$.',
    prove: '$u = 0$ or $v = 0$',
    rows: [
      ['If $u = 0$, we are done', 'First case'],
      [r`If $u \neq 0$, divide $uv = 0$ by $u$: $v = \frac{0}{u} = 0$`, 'We may divide by a number that is not 0'],
      ['So at least one of the two is 0', 'There are no other cases'],
    ],
  },
]
