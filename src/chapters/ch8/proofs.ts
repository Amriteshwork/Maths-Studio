import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw

export const oddSum: Proof[] = [
  {
    given: 'The first n odd numbers 1, 3, 5, …, 2n − 1.',
    prove: '1 + 3 + 5 + … + (2n − 1) = n²',
    rows: [
      ['A square with k − 1 dots in each row has (k − 1)² dots', 'Rows × columns'],
      ['To make the square with k dots in each row, add an L-shape with k² − (k − 1)² dots', 'The difference of the two squares'],
      ['k² − (k − 1)² = k² − k² + 2k − 1 = 2k − 1', '(k − 1)² = k² − 2k + 1'],
      ['So the L-shapes have 1, 3, 5, …, 2n − 1 dots, for k = 1, 2, 3, …, n', 'Put in the values of k'],
      ['All L-shapes together are the full square: n² dots', 'Each dot belongs to exactly one L-shape'],
    ],
  },
]
export const nthAP: Proof[] = [
  {
    given: r`An AP with the first term a and the common difference d: $t_1 = a$ and $t_k = t_{k-1} + d$ for k ≥ 2.`,
    prove: r`$t_n = a + (n - 1)d$`,
    rows: [
      ['From the first term to the nth term there are n − 1 steps', 'From place 1 to place n'],
      ['Each step adds d', 'Definition of an AP'],
      [r`So $t_n = a + (n - 1)d$`, 'n − 1 equal steps of d'],
    ],
  },
  {
    given: r`A sequence with the rule $t_n = pn + q$.`,
    prove: 'It is an AP with the common difference p and the first term p + q.',
    rows: [
      [r`$t_n - t_{n-1} = (pn + q) - (p(n - 1) + q) = p$`, 'Subtract. pn and q cancel'],
      ['The difference is the same for every n', 'p does not contain n'],
      [r`$t_1 = p + q$`, 'Put in n = 1'],
    ],
  },
]
export const line: Proof[] = [
  {
    given: r`An AP with $t_n = a + (n - 1)d$. We draw the points (n, $t_n$).`,
    prove: 'All points lie on one straight line. Its slope is d.',
    rows: [
      [r`$t_n = dn + (a - d)$`, 'Multiply out, and sort'],
      ['So every point (x, y) = (n, tₙ) fulfils y = dx + (a − d)', 'Put in x = n'],
      ['This is the equation of a straight line with the slope d', 'Chapter 2: y = mx + c'],
    ],
  },
  {
    given: 'A GP with a ≠ 0, r ≠ 0 and r ≠ 1.',
    prove: 'The points do not lie on one straight line.',
    rows: [
      [r`The first two steps are $ar - a = a(r - 1)$ and $ar^2 - ar = ar(r - 1)$`, 'Take out the common factor'],
      [r`The second step is r times the first step. The first step is not 0, because a ≠ 0 and r ≠ 1`, 'A product is 0 only if one factor is 0'],
      ['So the two steps are different', 'r ≠ 1'],
      ['On a straight line, equal steps to the right give equal steps up', 'The slope is constant'],
      ['So already the first three points are not on one line', 'Rows 3 and 4'],
    ],
  },
]
export const gauss: Proof[] = [
  {
    given: 'S = 1 + 2 + 3 + … + n',
    prove: r`$S = \frac{n(n + 1)}{2}$`,
    rows: [
      ['S = n + (n − 1) + … + 2 + 1', 'The order does not change a sum'],
      ['Write both sums one below the other. The kth pair is k and n + 1 − k', 'One row goes up by 1, the other goes down by 1'],
      ['Each pair has the sum n + 1', 'k + (n + 1 − k) = n + 1'],
      ['There are n pairs, so 2S = n(n + 1)', 'Add both rows'],
      [r`$S = \frac{n(n + 1)}{2}$`, 'Divide by 2'],
    ],
  },
]
export const sumAP: Proof[] = [
  {
    given: r`An AP with the first term a, the common difference d and n terms. Its last term is $l = a + (n - 1)d$.`,
    prove: r`$S_n = \frac{n(a + l)}{2} = \frac{n}{2}\left(2a + (n - 1)d\right)$`,
    rows: [
      ['Write the sum forwards: a, a + d, a + 2d, …, and backwards: l, l − d, l − 2d, …', 'The order does not change a sum'],
      ['Each pair has the sum a + l', '+kd and −kd cancel'],
      [r`There are n pairs: $2S_n = n(a + l)$`, 'Add both rows'],
      [r`$S_n = \frac{n(a + l)}{2}$`, 'Divide by 2. In words: number of terms × mean of first and last'],
      [r`With $l = a + (n - 1)d$: $S_n = \frac{n}{2}\left(2a + (n - 1)d\right)$`, 'Put in l'],
    ],
  },
]
export const nthGP: Proof[] = [
  {
    given: r`A GP with the first term a and the common ratio r: $t_1 = a$ and $t_k = r \times t_{k-1}$ for k ≥ 2.`,
    prove: r`$t_n = ar^{n-1}$`,
    rows: [
      ['From the first term to the nth term there are n − 1 steps', 'From place 1 to place n'],
      ['Each step multiplies by r', 'Definition of a GP'],
      [r`So $t_n = a \times r \times r \times \dots \times r = ar^{n-1}$`, 'n − 1 factors r'],
    ],
  },
]
export const sumGP: Proof[] = [
  {
    given: r`$S = a + ar + ar^2 + \dots + ar^{n-1}$, with r ≠ 1.`,
    prove: r`$S = \frac{a(1 - r^n)}{1 - r}$`,
    rows: [
      [r`$rS = ar + ar^2 + \dots + ar^{n-1} + ar^n$`, 'Multiply each term by r'],
      [r`$S - rS = a - ar^n$`, 'All terms in the middle cancel'],
      [r`$S(1 - r) = a(1 - r^n)$`, 'Take out common factors'],
      [r`$S = \frac{a(1 - r^n)}{1 - r}$`, '1 − r is not 0, so we may divide'],
    ],
  },
]
export const toZero: Proof[] = [
  {
    given: r`The black area at stage n is $\left(\frac{3}{4}\right)^n$.`,
    prove: 'The area comes as close to 0 as you like.',
    rows: [
      [r`$\left(\frac{3}{4}\right)^3 = \frac{27}{64} < \frac{1}{2}$`, '27 is less than 32'],
      ['So after each 3 stages, less than half of the area is left', 'Three times the factor ¾'],
      [r`After 3k stages, less than $\frac{1}{2^k}$ is left`, 'Halve it k times'],
      [r`$2^k$ grows beyond every number. So $\frac{1}{2^k}$ comes as close to 0 as you like`, r`For example $2^{10} > 1000$ and $2^{20} > 1{,}000{,}000$`],
      ['Later stages have even less area', 'We always multiply by a number less than 1'],
      [r`But it is never 0`, 'A product of positive numbers is positive'],
    ],
  },
]
export const ex3: Proof[] = [
  {
    given: r`$u_1 = 1$ and $u_n = 2u_{n-1} + 3$ for n ≥ 2.`,
    prove: r`$u_n = 2^{n+1} - 3$, and 133 is not a term.`,
    rows: [
      [r`Let $v_n = u_n + 3$. Then $v_n = 2u_{n-1} + 6 = 2(u_{n-1} + 3) = 2v_{n-1}$`, 'Take out the factor 2'],
      [r`So $v_n$ is a GP with the ratio 2 and $v_1 = 4$: $v_n = 4 \times 2^{n-1} = 2^{n+1}$`, 'nth term of a GP'],
      [r`$u_n = 2^{n+1} - 3$`, 'Subtract 3'],
      [r`If 133 is a term, then $2^{n+1} = 136$`, '133 + 3 = 136'],
      ['136 = 8 × 17 is not a power of 2', '17 is an odd factor'],
    ],
  },
]
export const ex833: Proof[] = [
  {
    given: r`$t_1 = 2$ and $t_{n+1} = 3t_n - 2$.`,
    prove: r`$t_n = 3^{n-1} + 1$`,
    rows: [
      [r`$t_{n+1} - 1 = 3t_n - 3 = 3(t_n - 1)$`, 'Subtract 1, and take out the factor 3'],
      [r`So $t_n - 1$ is a GP with the ratio 3 and the first term 2 − 1 = 1`, 'Each step multiplies by 3'],
      [r`$t_n - 1 = 3^{n-1}$`, 'nth term of a GP'],
      [r`$t_n = 3^{n-1} + 1$`, 'Add 1'],
    ],
  },
]
export const rhythm: Proof[] = [
  {
    given: r`Short syllables have 1 beat, and long syllables have 2 beats. $R_n$ is the number of rhythms with n beats.`,
    prove: r`$R_1 = 1$, $R_2 = 2$ and $R_n = R_{n-1} + R_{n-2}$ for n ≥ 3. So $R_n$ is the Virahānka sequence.`,
    rows: [
      ['1 beat: short. 2 beats: short–short, or long', 'These are all possibilities'],
      ['Look at the last syllable of a rhythm with n beats. It is short or long', 'There are only two kinds'],
      [r`If it is short, a rhythm with n − 1 beats stands before it. There are $R_{n-1}$ of them`, 'Take the last syllable away'],
      [r`If it is long, a rhythm with n − 2 beats stands before it. There are $R_{n-2}$ of them`, 'The same idea'],
      [r`Together: $R_n = R_{n-1} + R_{n-2}$`, 'No rhythm is counted two times'],
    ],
  },
]
export const sum100: Proof[] = [
  {
    given: '100 is the sum of k consecutive natural numbers, and k ≥ 2. The first number is a ≥ 1.',
    prove: 'There are exactly two ways: 18 + 19 + 20 + 21 + 22 and 9 + 10 + … + 16.',
    rows: [
      ['The last number is a + k − 1, so k(2a + k − 1) = 200', 'Sum of an AP, times 2'],
      ['Let m = 2a + k − 1. Then k × m = 200 and m > k', '2a − 1 ≥ 1'],
      ['m − k = 2a − 1 is odd. So one of k and m is odd, and the other is even', 'An odd difference'],
      ['200 = 8 × 25. Its odd factors are 1, 5 and 25', '200 = 2 × 2 × 2 × 5 × 5'],
      ['Odd and even pairs with m > k: (1, 200), (5, 40), (8, 25)', 'Each odd factor belongs to one pair'],
      ['k = 1 gives only 100 itself, and we need k ≥ 2', 'This is not a sum'],
      ['k = 5: 2a = 40 − 5 + 1 = 36, a = 18. k = 8: 2a = 25 − 8 + 1 = 18, a = 9', '2a = m − k + 1'],
    ],
  },
]
export const xyz: Proof[] = [
  {
    given: 'A GP with the first term a ≠ 0 and the ratio r ≠ 0. Its 4th, 10th and 16th terms are x, y and z.',
    prove: 'x, y, z are in GP.',
    rows: [
      [r`$x = ar^3$, $y = ar^9$, $z = ar^{15}$`, r`$t_n = ar^{n-1}$`],
      [r`$\frac{y}{x} = \frac{ar^9}{ar^3} = r^6$`, 'Subtract the exponents. x is not 0'],
      [r`$\frac{z}{y} = \frac{ar^{15}}{ar^9} = r^6$`, 'In the same way'],
      [r`Both ratios are equal. So x, y, z are in GP with the ratio $r^6$`, 'Definition of a GP'],
    ],
  },
]
export const doubling: Proof[] = [
  {
    given: r`$P_1 = 1$, $P_2 = 2$, and $P_n = P_1 + P_2 + \dots + P_{n-1} + 1$ for n > 2.`,
    prove: r`$P_n = 2P_{n-1}$ for n ≥ 2, and $P_n = 2^{n-1}$.`,
    rows: [
      [r`The rule is also true for n = 2: $P_1 + 1 = 2 = P_2$`, 'Calculate'],
      [r`For n ≥ 3: $P_n = (P_1 + \dots + P_{n-2} + 1) + P_{n-1}$`, 'Write the last term separately'],
      [r`The bracket is $P_{n-1}$`, 'The rule for the place n − 1 ≥ 2'],
      [r`So $P_n = 2P_{n-1}$. For n = 2 this is true too: 2 = 2 × 1`, 'Add'],
      [r`$P_n$ is a GP with the first term 1 and the ratio 2. So $P_n = 2^{n-1}$`, 'nth term of a GP'],
    ],
  },
]
export const virahanka: Proof[] = [
  {
    given: r`$W_1 = 1$, $W_2 = 2$, and $W_n = W_1 + W_2 + \dots + W_{n-2} + 2$ for n > 2.`,
    prove: r`$W_n = W_{n-1} + W_{n-2}$ for n ≥ 3. So W is the Virahānka–Fibonacci sequence.`,
    rows: [
      [r`n = 3: $W_3 = W_1 + 2 = 3$, and $W_2 + W_1 = 3$`, 'Calculate'],
      [r`For n ≥ 4: $W_n = (W_1 + \dots + W_{n-3} + 2) + W_{n-2}$`, 'Write the last term separately'],
      [r`The bracket is $W_{n-1}$`, 'The rule for the place n − 1 ≥ 3'],
      [r`So $W_n = W_{n-1} + W_{n-2}$`, 'Add'],
      ['The first two terms 1, 2 and the recursive rule are the same as for V', 'So all terms are the same'],
    ],
  },
]
export const gp26: Proof[] = [
  {
    given: r`Three terms a, ar, ar² with the sum 26, and the sum of their squares is 364.`,
    prove: 'The terms are 2, 6, 18 or 18, 6, 2.',
    rows: [
      [r`Let m = ar be the middle term, and p = a + ar² the sum of the others. Then p + m = 26`, 'Given'],
      [r`$a \times ar^2 = (ar)^2 = m^2$`, 'Middle term of a GP'],
      [r`$a^2 + (ar^2)^2 = p^2 - 2m^2$`, '(x + y)² = x² + y² + 2xy'],
      [r`So $p^2 - 2m^2 + m^2 = 364$, that is $p^2 - m^2 = 364$`, 'Sum of the squares'],
      ['(p + m)(p − m) = 364, so p − m = 364 ÷ 26 = 14', 'p + m = 26'],
      ['p = 20 and m = 6', 'Add and subtract the two equations'],
      [r`The outer terms have the sum 20 and the product 36: they are 2 and 18`, r`$x^2 - 20x + 36 = (x - 2)(x - 18)$`],
    ],
  },
]
export const gp1312: Proof[] = [
  {
    given: r`Three terms of a GP with the sum $\frac{13}{12}$ and the product −1.`,
    prove: r`The ratio is $-\frac{4}{3}$ or $-\frac{3}{4}$.`,
    rows: [
      [r`Write the terms as $\frac{m}{r}$, m, mr. The product is $m^3 = -1$, so m = −1`, 'r cancels. −1 is the only real number with the cube −1'],
      [r`Sum: $-\frac{1}{r} - 1 - r = \frac{13}{12}$`, 'Given'],
      [r`$12r^2 + 25r + 12 = 0$`, 'Multiply by −12r, and bring all to one side'],
      [r`$(3r + 4)(4r + 3) = 0$`, '12r² + 9r + 16r + 12'],
      [r`$r = -\frac{4}{3}$ or $r = -\frac{3}{4}$`, 'A product is 0 only if one factor is 0'],
    ],
  },
]
export const notUnique: Proof[] = [
  {
    given: 'The five numbers 1, 2, 4, 8, 16, and any sixth number c.',
    prove: 'There is an explicit rule that gives 1, 2, 4, 8, 16, c.',
    rows: [
      [r`Take $t_n = 2^{n-1} + k(n-1)(n-2)(n-3)(n-4)(n-5)$`, 'k is a number that we choose later'],
      ['For n = 1, 2, 3, 4, 5 the second part is 0', 'One of the factors is 0'],
      ['So the first five terms are 1, 2, 4, 8, 16, for every k', 'Only the first part is left'],
      [r`$t_6 = 32 + k \times 5 \times 4 \times 3 \times 2 \times 1 = 32 + 120k$`, 'Put in n = 6'],
      [r`Choose $k = \frac{c - 32}{120}$. Then $t_6 = c$`, 'Solve for k'],
    ],
  },
]
