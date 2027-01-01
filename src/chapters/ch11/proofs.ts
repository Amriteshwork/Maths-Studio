import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw

export const carry: Proof[] = [
  {
    given: 'The addition algorithm for two numbers.',
    prove: 'In every column the carry is 0 or 1.',
    rows: [
      ['In the first column the sum is at most 9 + 9 = 18', 'A digit is at most 9'],
      ['So the carry out of the first column is 0 or 1', '18 has one ten'],
      ['If the carry into a column is at most 1, its sum is at most 9 + 9 + 1 = 19', 'Two digits and the carry'],
      ['So the carry out of this column is 0 or 1 too', '19 has one ten'],
      ['This is true for the second column, then for the third, and so on', 'Each column passes it on to the next'],
    ],
  },
]

export const addition: Proof[] = [
  {
    given: 'Two numbers A and B. After k columns, let W be the number written so far, and let c be the carry.',
    prove: 'The algorithm writes A + B.',
    rows: [
      ['**Claim:** (last k digits of A) + (last k digits of B) = c × 10ᵏ + W', 'This is what we check after each column'],
      ['For k = 1: a + b is either the written digit, or 10 + the written digit', 'Step 2 of the algorithm'],
      ['Suppose that the claim is true after k columns. The next digits are a and b. They are worth a × 10ᵏ and b × 10ᵏ', 'Place value'],
      ['The new sum is (a + b + c) × 10ᵏ + W', 'Add them to c × 10ᵏ + W'],
      ['a + b + c = 10c′ + d, where d is the written digit and c′ the new carry', 'Step 3 of the algorithm'],
      ['So the new sum is c′ × 10ᵏ⁺¹ + (d × 10ᵏ + W), and the claim is true after k + 1 columns', 'd × 10ᵏ + W is the number now written'],
      ['After the last column, A + B = c × 10ᵏ + W. Step 5 writes c in front of W', 'So the number written is A + B'],
    ],
  },
]

export const divisorPairs: Proof[] = [
  {
    given: 'A positive integer n.',
    prove: r`Every divisor pair of n contains a number j with j × j ≤ n. So it is enough to examine j up to $\sqrt{n}$.`,
    rows: [
      ['Let j × k = n, and let j be the smaller number: j ≤ k', 'Name the numbers of the pair'],
      ['j × j ≤ j × k = n', 'Replace k by the number j, which is not larger'],
      [r`So $j \leq \sqrt{n}$`, 'Definition of the square root'],
      ['When we examine j, we also find k = n ÷ j', 'The partner'],
      ['So every pair is found', 'The argument works for every pair'],
    ],
  },
]

export const firstGcd: Proof[] = [
  {
    given: 'The algorithm gcd(m, n) with lists.',
    prove: 'It reports the greatest common divisor.',
    rows: [
      ['divisors(m) contains every divisor of m, in increasing order', 'All numbers from 1 to m are checked in this order; no divisor is larger than m'],
      ['The same is true for divisors(n)', 'The same algorithm'],
      ['common-divisors contains x exactly when x divides both m and n', 'x is taken from the first list and must appear in the second'],
      ['common-divisors is in increasing order', 'We go through the first list from left to right'],
      ['It is not empty', '1 divides every number'],
      ['Its rightmost element is the greatest common divisor', 'In an increasing list the last element is the largest'],
    ],
  },
  {
    given: 'The scan with most-recent-common-divisor, for k = 2, 3, …, min(m, n).',
    prove: 'At the end most-recent-common-divisor is gcd(m, n).',
    rows: [
      ['No common divisor is larger than min(m, n)', 'A divisor of a number is not larger than the number'],
      ['So every common divisor is 1 or is met in the scan', 'We start with 1, and check all numbers from 2 to min(m, n)'],
      ['Each new one replaces an earlier, smaller one', 'The scan goes upwards'],
      ['The last one that is stored is the greatest', 'No common divisor comes after it'],
    ],
  },
]

export const euclidStep: Proof[] = [
  {
    given: 'm ≥ n, both positive.',
    prove: 'gcd(m, n) = gcd(n, m − n)',
    rows: [
      ['Let d divide m and n: m = ad and n = bd', 'Definition of a divisor'],
      ['m − n = (a − b)d, so d divides m − n', 'Take out the factor d'],
      ['Let d divide n and m − n: n = xd and m − n = yd', 'Now the other direction'],
      ['m = n + (m − n) = (x + y)d, so d divides m', 'Take out the factor d'],
      ['The pairs (m, n) and (n, m − n) have the same common divisors', 'Both directions'],
      ['gcd(m, n) = gcd(n, m − n)', 'So the greatest one is the same'],
    ],
  },
]

export const euclidStops: Proof[] = [
  {
    given: 'Euclid’s subtraction algorithm, started with positive numbers m and n.',
    prove: 'It stops, and it reports gcd(m, n).',
    rows: [
      ['While n > 0, a reduction replaces m and n by n and m − n', 'Step 3'],
      ['The sum of the two numbers falls from m + n to m', 'n + (m − n) = m'],
      ['So the sum becomes smaller by n, which is at least 1', 'n is a positive whole number'],
      ['A positive whole number cannot become smaller for ever. So n = 0 is reached', 'The numbers never become negative, because Step 1 puts the larger one first'],
      ['No step changes the gcd', 'gcd(m, n) = gcd(n, m − n)'],
      ['At the end gcd(m, 0) = m', 'Every number divides 0, so the common divisors of m and 0 are the divisors of m'],
      ['The reported number is the gcd of the first pair', 'From the lines above'],
    ],
  },
]

export const divisionStep: Proof[] = [
  {
    given: 'm ≥ n > 0. Let q be the quotient and r the remainder when m is divided by n.',
    prove: 'd divides m and n if and only if d divides n and r = m mod n.',
    rows: [
      ['m = qn + r and r = m − qn', 'Division with remainder'],
      ['Let d divide m and n: m = ad, n = bd', 'First direction'],
      ['r = ad − qbd = (a − qb)d, so d divides r', 'Take out the factor d'],
      ['Let d divide n and r: n = xd, r = yd', 'Second direction'],
      ['m = qxd + yd = (qx + y)d, so d divides m', 'Take out the factor d'],
      ['So gcd(m, n) = gcd(n, m mod n)', 'Both pairs have the same common divisors'],
    ],
  },
]

export const fast: Proof[] = [
  {
    given: 'Āryabhaṭa’s division algorithm for m ≥ n > 0, where m has D digits.',
    prove: 'It needs fewer than 8 × D reductions. So the work grows with the number of digits.',
    rows: [
      ['**Claim:** the remainder r = m mod n is less than half of m', 'We prove this first'],
      [r`If $n \leq \frac{m}{2}$, then $r < n \leq \frac{m}{2}$`, 'A remainder is smaller than the divisor'],
      [r`If $n > \frac{m}{2}$, then the quotient is 1, and $r = m - n < \frac{m}{2}$`, 'n fits only once into m'],
      ['Two reductions lead from m and n to n and r, and then to r and n mod r. So after 2 reductions the first number is less than half of what it was', 'The claim'],
      [r`After 2k reductions the first number is less than $\frac{m}{2^k}$`, 'Use the last line k times'],
      ['m < 10ᴰ < 16ᴰ = 2⁴ᴰ', 'm has D digits'],
      ['After 2 × 4D = 8D reductions the first number would be less than 1', 'Put k = 4D'],
      ['This is impossible, so the algorithm stops before', 'The first number is always at least 1'],
    ],
  },
]

export const lcmFormula: Proof[] = [
  {
    given: 'Positive numbers m and n, with g = gcd(m, n).',
    prove: r`$\text{lcm}(m, n) = \frac{m \times n}{g}$`,
    rows: [
      ['m = ga and n = gb, where a and b have no common factor except 1', 'Otherwise g would not be the greatest common divisor'],
      ['gab is a multiple of m and of n', 'gab = m × b = n × a'],
      ['Let L be any common multiple. Then L = m × k = gak', 'L is a multiple of m'],
      ['n = gb divides gak, so b divides ak', 'Divide by g'],
      ['b divides k', 'a and b have no common factor except 1'],
      ['So k ≥ b, and L = gak ≥ gab', 'k is a positive multiple of b'],
      [r`The least common multiple is $gab = \frac{ga \times gb}{g} = \frac{mn}{g}$`, 'gab is a common multiple, and no other is smaller'],
    ],
  },
]

export const factorise: Proof[] = [
  {
    given: 'The algorithm factorise(n) for n > 1.',
    prove: 'It stops, every number in the list is prime, and their product is n.',
    rows: [
      ['(product of the list) × (current n) is always the original n', 'When f is added to the list, n is divided by f'],
      ['In each round n becomes smaller or f becomes larger, and f never passes the current n', 'If f reaches n, then f divides n'],
      ['So the algorithm stops with n = 1, and then the product of the list is the original n', 'From the first line'],
      ['When f is tested, the current n has no divisor between 1 and f', 'All smaller numbers have been divided out as often as possible'],
      ['Suppose that f divides n, and that f = a × b with a between 1 and f. Then a would divide n', 'A divisor of f is a divisor of n'],
      ['This is impossible, so f is prime', 'n has no such divisor'],
    ],
  },
]

export const primeTest: Proof[] = [
  {
    given: 'The algorithm prime(n).',
    prove: 'It reports “prime” exactly when n is a prime number.',
    rows: [
      ['divisors(n) is the complete list of divisors of n', 'All numbers from 1 to n are checked'],
      ['For n = 1 the list is [1], and the algorithm reports “not prime”. This is correct', '1 is not a prime number'],
      ['For n > 1 the list contains at least 1 and n', '1 and n always divide n'],
      ['It has exactly two elements if and only if 1 and n are the only divisors', 'Count'],
      ['This is the definition of a prime number', 'Definition'],
    ],
  },
]
