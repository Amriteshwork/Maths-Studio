import type { ReactNode } from 'react'
import type { Solution, SolutionSet, Step } from '../../components/WorkedSolutions'
import { Algo } from './Algo'
import { euclid, gcd } from './algo'
import { AdditionGrid, DivisionTable, TileBars } from './figures'
import * as T from './texts'
import { gaps } from './gaps'
import * as P from './proofs'

const r = String.raw
const s = (t: string, why?: string, fig?: ReactNode): Step => ({ t, why, fig })

/* ---------------- Exercise Set 11.1 ---------------- */
export const ex111: Solution[] = [
  {
    id: '111-1',
    label: 'Question 1',
    q: ['Add two 4-digit numbers using the steps we have written down. Make sure you follow the steps precisely; do not perform any action that is not explicitly mentioned. Are you able to obtain the correct result?'],
    idea: 'Act like a machine. We take 4758 + 3674 and do only what each step says.',
    steps: [
      s('Step 1: write 3674 below 4758, aligned from the right.'),
      s('Step 2: $8 + 4 = 12$. Write 2. Set carry to 1.'),
      s('Step 3: $5 + 7 + 1 = 13$. Write 3. Set carry to 1.'),
      s('Step 3 again: $7 + 6 + 1 = 14$. Write 4. Set carry to 1.'),
      s('Step 3 again: $4 + 3 + 1 = 8$. Write 8. Set carry to 0.'),
      s('There are no more digits, and carry is 0, so Step 5 writes nothing.', undefined, <AdditionGrid a={4758} b={3674} />),
      s('**Something to notice:** the textbook’s steps cover sums “less than 10” and “more than 10”. They do not say what to do when a sum is **exactly 10**, as in the units of $2346 + 1234$.', 'An algorithm must cover every case. The line should say “10 or more”: then we write 0 and set carry to 1.'),
    ],
    answer: 'Yes: $4758 + 3674 = 8432$. The steps give the correct result for any numbers, once the second case is read as “10 or more”.',
  },
  {
    id: '111-2',
    label: 'Question 2',
    q: ['What happens if you add a 5-digit number to a 3-digit number? Do our steps handle this situation correctly?'],
    idea: 'Try 52341 + 786. What happens after the third column?',
    steps: [
      s('The first three columns work: $1 + 6 = 7$; $4 + 8 = 12$, write 2, carry 1; $3 + 7 + 1 = 11$, write 1, carry 1.'),
      s('In the fourth column there is only one digit, 2. But Step 3 says “add the **two** digits and the current value of carry”. Followed exactly, the step cannot be done.'),
      s('**Repair:** treat a missing digit as 0, or write zeros in front of the shorter number: 00786.', 'Writing 0 in front of a number does not change its value.'),
      s('Now $2 + 0 + 1 = 3$ and $5 + 0 + 0 = 5$.', undefined, <AdditionGrid a={52341} b={786} />),
    ],
    answer: 'Not exactly as written, because some columns have only one digit. If we treat each missing digit as 0, the steps work: $52341 + 786 = 53127$.',
  },
  {
    id: '111-3',
    label: 'Question 3',
    q: ['Why is it important to align the columns from right to left?'],
    idea: 'What does each column stand for?',
    steps: [
      s('In our number system the rightmost digit counts units, the next counts tens, the next hundreds, and so on.'),
      s('Aligning from the right puts units below units, tens below tens, and hundreds below hundreds.'),
      s('Take $473 + 52$. If we aligned from the left, 5 tens would stand below 4 hundreds. $4 + 5 = 9$, but 9 of what?', '7 tens and 5 tens make 12 tens, but 4 hundreds and 5 tens do not make 9 of anything.'),
    ],
    answer: 'So that every column adds digits with the **same place value**.',
  },
  {
    id: '111-4',
    label: 'Question 4',
    q: ['In Step 3, why cannot the value of carry be more than 1?'],
    idea: 'Find the largest possible sum in a column.',
    steps: [
      s('In the first column there is no carry. The largest sum is $9 + 9 = 18$, so the carry is at most 1.'),
      s('In the next column the largest sum is $9 + 9 + 1 = 19$. This is still less than 20, so the carry is again at most 1.'),
      s('The same argument repeats for every column after that.', 'Each column starts with a carry of at most 1, and so it passes on a carry of at most 1.'),
    ],
    proofs: P.carry,
    answer: 'The largest possible column sum is $9 + 9 + 1 = 19$, which has only **1 ten**. So carry is always 0 or 1.',
  },
  {
    id: '111-5',
    label: 'Question 5',
    q: ['What happens if we do not include the fifth step in the algorithm above? Give examples where the algorithm will work correctly and where it will fail to work.'],
    idea: 'Step 5 only matters if the leftmost column leaves a carry of 1.',
    steps: [
      s('**Works:** $473 + 215 = 688$. The leftmost column gives $4 + 2 + 0 = 6$, so the last carry is 0 and Step 5 has nothing to do.'),
      s('**Fails:** $473 + 695$. The leftmost column gives $4 + 6 + 1 = 11$: write 1, carry 1. Without Step 5 the carry is lost and the result reads 168.', undefined, <AdditionGrid a={473} b={695} last={false} />),
      s('The correct answer is 1168.'),
    ],
    answer: 'It still works when the last carry is 0. It fails when the last carry is 1, that is, when the sum has more digits than both numbers.',
  },
]

/* ---------------- Exercise Set 11.2 ---------------- */
export const ex112: Solution[] = [
  {
    id: '112-1',
    label: 'Question 1',
    q: ['Suppose List 1 and List 2 are two lists of numbers in increasing order.', '(i) Write an algorithm to find elements in List 1 that are not present in List 2.', '(ii) Write an algorithm to find elements in List 2 that are not present in List 1.'],
    idea: 'It is like finding common divisors, but we keep x when it is not in the other list.',
    steps: [
      s('(i) Go through List 1, and keep each number that is missing from List 2.', undefined, <Algo algo={T.NOT_IN} />),
      s('Execute it with List 1 = [1, 3, 5, 15] and List 2 = [1, 2, 3, 6]: 1 is in List 2, so skip it. 3 is in List 2, so skip it. 5 is not, so add it. 15 is not, so add it. The result is [5, 15].'),
      s('(ii) Use the same algorithm with the lists exchanged: not-in(List 2, List 1). For the example the result is [2, 6].', 'We can use an algorithm we already have as a step of a new one.'),
      s('**A faster idea:** the lists are in increasing order. So while searching List 2 for $x$, we can stop as soon as we see a number larger than $x$.'),
    ],
    answer: '(i) For each $x$ in List 1, keep $x$ if it does not appear in List 2. (ii) The same, with the two lists exchanged.',
  },
  {
    id: '112-2',
    label: 'Question 2',
    q: ['Describe an algorithm to compute the least common multiple (lcm) of two numbers.'],
    idea: 'Go through the multiples of m in order. The first one that n divides is the lcm.',
    steps: [
      s('Write the algorithm.', undefined, <Algo algo={T.LCM} />),
      s('Execute it for lcm(12, 18): candidate 12 is not divisible by 18. Candidate 24 is not. Candidate 36 is, because $36 = 2 \\times 18$. Report 36.'),
      s('**Why it is correct:** the candidates $m, 2m, 3m, \\ldots$ are all the multiples of $m$ in increasing order. So the first one that is also a multiple of $n$ is the least common multiple.'),
      s(r`**Why it stops:** $m \times n$ is a multiple of both, so at most $n$ candidates are checked.`),
      s(r`**A faster way:** use $\text{lcm}(m, n) = \frac{m \times n}{\gcd(m, n)}$. For 12 and 18 this is $\frac{216}{6} = 36$.`, 'Later in the chapter we find a very fast algorithm for the gcd.'),
    ],
    proofs: P.lcmFormula,
    answer: 'Check $m, 2m, 3m, \\ldots$ in order and report the first one that is divisible by $n$.',
  },
  {
    id: '112-3',
    label: 'Question 3',
    star: true,
    q: ['Divisors occur in pairs. For instance, the divisors of 18 are (1, 18), (2, 9) and (3, 6).', '(i) If we write out divisors in pairs, how many numbers do we have to examine between 1 and $n$ to find all the divisors of $n$?', '(ii) If we list out the divisors in pairs, will our gcd algorithm still work in the manner we have described?'],
    idea: 'In each pair, can both numbers be larger than the square root of n?',
    steps: [
      s(r`(i) Let $n = j \times k$ with $j \leq k$. Then $j \times j \leq j \times k = n$, so $j \leq \sqrt{n}$.`, 'If both were larger than √n, their product would be larger than n.'),
      s(r`So it is enough to examine $j = 1, 2, 3, \ldots$ as long as $j \times j \leq n$. Each time $j$ divides $n$, we also get its partner $n \div j$.`),
      s(r`For 18 we examine only 1, 2, 3, 4, because $4 \times 4 = 16$ but $5 \times 5 = 25$. For 10000 we examine 100 numbers instead of 10000.`, 'If n is a perfect square, √n is its own partner, and we write it only once.'),
      s('(ii) Written in pairs, the divisors of 18 come out as [1, 18, 2, 9, 3, 6]. This list is **not in increasing order**.'),
      s('Our algorithm reports the rightmost common divisor, which is the greatest only if the list is increasing. For gcd(18, 36) every divisor of 18 is common, so it would report 6. The correct answer is 18.'),
      s('**Repair:** in the last step, look for the largest element instead of the rightmost. Or put the list in increasing order first: write the smaller partners forwards, and then the larger partners backwards: 1, 2, 3, then 6, 9, 18.'),
    ],
    proofs: P.divisorPairs,
    answer: r`(i) Only the numbers up to $\sqrt{n}$. (ii) **No**: the lists are no longer in increasing order, so the rightmost common divisor need not be the greatest. We must sort the list or pick the largest element.`,
  },
]

/* ---------------- Exercise Set 11.3 ---------------- */
export const ex113: Solution[] = [
  {
    id: '113-1',
    label: 'Question 1',
    q: ['How would our original algorithm change if we computed the divisors of $n$ by examining the numbers from 1 to $n$ in reverse order, from $n$ down to 1?'],
    idea: 'Only one of the two lists changes its order. Which list decides the order of common-divisors?',
    steps: [
      s('Now divisors-of-n is in **decreasing** order. For example, divisors-of-n for 12 becomes [12, 6, 4, 3, 2, 1].'),
      s('Step 4 goes through divisors-of-**m**, which is still increasing, and only asks whether $x$ appears in divisors-of-n. The order of that list does not matter for this question.'),
      s('So common-divisors is still in increasing order, and its rightmost element is still the gcd.'),
      s('If we reversed the divisors of $m$ as well, common-divisors would be decreasing. Then the gcd would be the **leftmost** element, and Step 5 would have to change.'),
    ],
    answer: 'Only the order of divisors-of-n changes. The rest of the algorithm works **without any change**, because the order of common-divisors comes from divisors-of-m.',
  },
  {
    id: '113-2',
    label: 'Question 2',
    q: ['What about the last algorithm described above? What happens when we look at common divisors starting from min($m$, $n$) and work backwards to 1?'],
    idea: 'We go from large to small. What can we say about the first common divisor we meet?',
    steps: [
      s('We examine the largest candidates first. So the **first** common divisor we find is the greatest one. We can report it and stop at once.', undefined, <Algo algo={T.GCD_BACK} />),
      s('For gcd(6, 12): $k = 6$ divides both, so we stop after only 1 check. The forward scan needed 5 checks, from 2 to 6.'),
      s('We must stop there. If we kept updating most-recent-common-divisor until $k = 1$, the final value would always be 1.'),
      s('It is not always faster. For gcd(99, 100) the answer is 1, so we still examine all the numbers from 99 down to 1.', 'In the worst case the work is still proportional to min(m, n).'),
    ],
    answer: 'The first common divisor found is the gcd, so we can **stop immediately**. This often saves work, but not when the gcd is small.',
  },
]

/* ---------------- End-of-Chapter Exercises ---------------- */
const PAIRS: [string, number, number][] = [
  ['(i)', 375, 825],
  ['(ii)', 51000, 81000],
  ['(iii)', 1789287, 237656],
  ['(iv)', 2587392, 157656],
]

export const exEnd: Solution[] = [
  {
    id: 'end-1',
    label: 'Question 1',
    q: ['Compute the following using the improved version of Euclid’s algorithm.', ...PAIRS.map(([n, a, b]) => `${n} gcd(${a}, ${b})`)],
    idea: 'Divide the larger number by the smaller. Then replace the pair by (smaller number, remainder). Stop when the remainder is 0.',
    steps: PAIRS.map(([name, a, b]) => {
      const k = euclid(a, b, 'divide').length - 1
      return s(`${name} ${a < b ? `Since ${a} < ${b}, reverse the numbers first. ` : ''}After ${k} ${k === 1 ? 'division' : 'divisions'} the remainder is 0. The last divisor is **${gcd(a, b)}**.`, undefined, <DivisionTable m={a} n={b} />)
    }),
    answer: PAIRS.map(([name, a, b]) => `${name} ${gcd(a, b)}`).join('  '),
  },
  {
    id: 'end-2',
    label: 'Question 2',
    q: ['Assume that $m \\geq n$. Verify that $d$ divides $m$ and $n$ if and only if $d$ divides both $n$ and $m \\bmod n$.'],
    idea: '“If and only if” means two statements, one the converse of the other. Write m as quotient × n + remainder and prove both directions.',
    steps: [
      s(r`Let $q$ be the quotient and $r = m \bmod n$ the remainder when $m$ is divided by $n$. Then $m = qn + r$, and $r = m - qn$.`),
      s(r`**First direction.** Let $d$ divide $m$ and $n$. Write $m = ad$ and $n = bd$. Then $r = m - qn = ad - qbd = (a - qb)d$. So $d$ divides $r$, and it also divides $n$.`),
      s(r`**Second direction.** Let $d$ divide $n$ and $r$. Write $n = xd$ and $r = yd$. Then $m = qn + r = qxd + yd = (qx + y)d$. So $d$ divides $m$, and it also divides $n$.`),
      s(r`So the pairs $(m, n)$ and $(n, r)$ have exactly the same common divisors. In particular $\gcd(m, n) = \gcd(n, m \bmod n)$.`, 'This is why Āryabhaṭa’s algorithm gives the correct answer.'),
    ],
    proofs: P.divisionStep,
    answer: r`Both directions follow from $m = qn + r$, as shown above.`,
    check: 'm = 60, n = 16, r = 12: the common divisors of 60 and 16 are 1, 2, 4, and those of 16 and 12 are 1, 2, 4 ✓',
  },
  {
    id: 'end-3',
    label: 'Question 3',
    q: ['Write an algorithm prime($n$) to check if $n$ is prime.', '(Hint: A prime number $p$ has exactly two distinct factors, 1 and $p$. Can you make use of divisors($n$) to write out prime($n$)?)'],
    idea: 'Let divisors(n) do the work. Then count.',
    steps: [
      s('Write the algorithm.', undefined, <Algo algo={T.PRIME} />),
      s('Execute prime(7): divisors(7) = [1, 7] has two elements, so 7 is prime.'),
      s('Execute prime(9): divisors(9) = [1, 3, 9] has three elements, so 9 is not prime.'),
      s('Check the special case $n = 1$: divisors(1) = [1] has only one element, so 1 is not prime. This is correct.', 'Always test an algorithm on the smallest input.'),
      s(r`**Faster:** we can stop as soon as we find any divisor other than 1 and $n$, and we need to look only up to $\sqrt{n}$.`),
    ],
    proofs: P.primeTest,
    answer: 'Compute divisors($n$). Report “prime” if the list has exactly two elements, and “not prime” otherwise.',
  },
  {
    id: 'end-4',
    label: 'Question 4',
    star: true,
    q: ['Write an algorithm primedivisors($n$) to compute the list of divisors of $n$ that are prime numbers.', '(Hint: Compute divisors($n$) and then filter out the primes in this list.)'],
    idea: 'Use two algorithms that we already have: divisors and prime.',
    steps: [
      s('Write the algorithm. Here “filter” means to keep only the primes.', undefined, <Algo algo={T.PRIME_DIVISORS} />),
      s('Execute primedivisors(18): divisors(18) = [1, 2, 3, 6, 9, 18].'),
      s('Go through the list: 1 is not prime, 2 is prime, 3 is prime, and 6, 9 and 18 are not prime. The result is [2, 3].'),
      s('For $n = 1$ the list is [1], and 1 is not prime. So the result is the empty list [ ].'),
    ],
    answer: 'For each $x$ in divisors($n$), add $x$ to prime-list if prime($x$) says that it is prime.',
  },
  {
    id: 'end-5',
    label: 'Question 5',
    star: true,
    q: [
      'We can also find the gcd of two numbers by computing the prime factorisation of both the numbers. Try to write an algorithm to compute the prime factorisation of a number.',
      r`(i) The prime factorisation of 180 is $2^2 \times 3^2 \times 5^1$. How would you represent this?`,
      '(ii) How would you compare the prime factorisations of two numbers?',
    ],
    idea: 'Divide by 2 as often as possible, then by 3, and so on, until 1 is left.',
    steps: [
      s('Write the algorithm.', undefined, <Algo algo={T.FACTORISE} />),
      s(r`Execute factorise(180): $180 \div 2 = 90$, $90 \div 2 = 45$. 2 does not divide 45, so $f$ becomes 3. $45 \div 3 = 15$, $15 \div 3 = 5$. $f$ becomes 4 and then 5. $5 \div 5 = 1$. Stop.`, 'We never add 4, because all the 2s have already been divided out. So every number we add is prime.'),
      s('(i) As a list with repetition: [2, 2, 3, 3, 5]. Or, shorter, as a list of pairs (prime, power): [(2, 2), (3, 2), (5, 1)].', 'The list of pairs is a data structure. It makes the comparison in part (ii) easier.'),
      s('(ii) Go through the primes of the first list. Keep a prime only if it is in both lists, with the **smaller** of its two powers. The product is the gcd.', undefined, <Algo algo={T.GCD_PRIMES} />),
      s(r`Example: $180 = 2^2 \times 3^2 \times 5$ and $168 = 2^3 \times 3 \times 7$. The common primes are 2 (smaller power 2) and 3 (smaller power 1). So $\gcd(180, 168) = 2^2 \times 3 = 12$.`, 'Taking the larger power of every prime that appears in either list gives the lcm.'),
    ],
    proofs: P.factorise,
    answer: '(i) For example as [(2, 2), (3, 2), (5, 1)]. (ii) For each prime in both lists, take the smaller power. Multiply these to get the gcd.',
    check: 'Āryabhaṭa’s method: 180 mod 168 = 12 and 168 mod 12 = 0, so the gcd is 12 ✓',
  },
]

/* ---------------- Think and Reflect ---------------- */
const think: Solution[] = [
  {
    id: 't1',
    label: 'Page 39, Question 1: why does addition work?',
    q: ['See if you can complete the argument about grouping by units, tens, hundreds, … to justify why the addition algorithm works.'],
    idea: 'Write both numbers in expanded form and group equal place values.',
    steps: [
      s(r`For example, $473 + 695 = (400 + 70 + 3) + (600 + 90 + 5)$.`),
      s(r`Group the same place values: $(3 + 5) + (70 + 90) + (400 + 600)$. This is 8 units, 16 tens and 10 hundreds.`, 'We may add numbers in any order and in any groups.'),
      s('16 tens are 10 tens and 6 tens. 10 tens make 1 hundred. So write 6 in the tens column and **carry** 1 to the hundreds.'),
      s('Now there are $10 + 1 = 11$ hundreds: 10 hundreds make 1 thousand. Write 1 in the hundreds column and carry 1 thousand.'),
      s('The result is 1 thousand, 1 hundred, 6 tens and 8 units: 1168. In every step we only regrouped, so the total never changed.'),
    ],
    proofs: P.addition,
    answer: 'Each column adds one place value. A carry exchanges 10 of one group for 1 of the next larger group, which does not change the total.',
  },
  {
    id: 't2',
    label: 'Page 39, Question 2: decimal fractions',
    q: ['How would you modify the algorithm to add two decimal fractions?'],
    idea: 'Only Step 1 has to change. What must be aligned now?',
    steps: [
      s('New Step 1: write the numbers one below the other so that the **decimal points** are aligned.', 'Then tenths stand below tenths and units below units.'),
      s('If one number has fewer digits after the point, write zeros at its end. For $12.75 + 3.8$ write 3.80.'),
      s('Steps 2 to 5 stay the same. Place the decimal point of the answer below the other points.'),
      s('Check: $12.75 + 3.80 = 16.55$. Hundredths: $5 + 0 = 5$. Tenths: $7 + 8 = 15$, write 5, carry 1. Units: $2 + 3 + 1 = 6$. Tens: 1.'),
    ],
    answer: 'Align the decimal points instead of the last digits, and fill missing places with zeros. The carrying is the same, because 10 tenths make 1 unit.',
  },
  {
    id: 't3',
    label: 'Page 41: more divisors',
    q: ['Try to execute the algorithm to compute the divisors of 15, 135, and 775. How does the amount of work increase as the numbers grow?'],
    idea: 'The algorithm checks every number from 1 to n.',
    steps: [
      s('divisors(15) = [1, 3, 5, 15], after 15 checks.'),
      s('divisors(135) = [1, 3, 5, 9, 15, 27, 45, 135], after 135 checks.'),
      s('divisors(775) = [1, 5, 25, 31, 155, 775], after 775 checks.'),
      s('The work grows with the **value** of $n$, not with the number of divisors. 775 has fewer divisors than 135 but needs many more checks.'),
    ],
    answer: 'The number of checks is equal to $n$. A number that is 10 times as large needs 10 times as much work.',
  },
  {
    id: 't4',
    label: 'Page 48: gcd(2k + 1, 2)',
    q: ['gcd(99, 2) needs only two reductions with the improved algorithm. Check that this happens for any similar problem of the form gcd($2k + 1$, 2).'],
    idea: 'What is the remainder when an odd number is divided by 2?',
    steps: [
      s(r`$2k + 1$ divided by 2 gives the quotient $k$ and the remainder 1. So gcd($2k + 1$, 2) reduces to gcd(2, 1).`, 'We take k ≥ 1, so that 2k + 1 is larger than 2.'),
      s(r`2 divided by 1 gives the remainder 0. So gcd(2, 1) reduces to gcd(1, 0), and the answer is 1.`),
      s('This is two reductions, whatever $k$ is. The subtraction version needs about $k$ reductions.'),
    ],
    answer: 'Yes. It always takes exactly **two** reductions, and the gcd is 1.',
  },
]

/* ---------------- Examples in the text ---------------- */
const examples: Solution[] = [
  {
    id: 'e1',
    label: 'Page 37: 473 + 695',
    q: ['Execute the addition algorithm for 473 + 695.'],
    idea: 'Work from right to left, and remember the carry.',
    steps: [s('Units: $3 + 5 = 8$. Write 8, carry 0.'), s('Tens: $7 + 9 + 0 = 16$. Write 6, carry 1.'), s('Hundreds: $4 + 6 + 1 = 11$. Write 1, carry 1.'), s('Carry is 1, so write 1 on the left.', undefined, <AdditionGrid a={473} b={695} />)],
    answer: '**1168**',
  },
  {
    id: 'e2',
    label: 'Page 39: dots or digits?',
    q: ['Suppose we count one dot per second, or take 15 seconds to add one column of digits. Compare the times for 33 + 27, 334 + 272 and 3347 + 2729.'],
    idea: 'Counting takes as many seconds as the sum. Adding digits takes 15 seconds per column.',
    steps: [
      s('Dots: $33 + 27 = 60$ seconds, which is 1 minute. $334 + 272 = 606$ seconds, about 10 minutes. $3347 + 2729 = 6076$ seconds, about 1 hour 41 minutes.'),
      s(r`Digits: $2 \times 15 = 30$ seconds, $3 \times 15 = 45$ seconds, and $4 \times 15 = 60$ seconds.`),
      s('One more digit makes the counting about 10 times as long. The digit method needs just one more column.'),
    ],
    answer: 'Counting grows with the **value** of the numbers. The digit algorithm grows with the **number of digits**.',
  },
  {
    id: 'e3',
    label: 'Page 40: divisors(18)',
    q: ['Execute the algorithm divisors(n) for n = 18.'],
    idea: 'Start with the empty list and check j = 1, 2, 3, …, 18.',
    steps: [s('1, 2 and 3 divide 18: the list grows to [1, 2, 3].'), s('4 and 5 do not. 6 does: [1, 2, 3, 6].'), s('7 and 8 do not. 9 does: [1, 2, 3, 6, 9].'), s('10 to 17 do not. 18 does: [1, 2, 3, 6, 9, 18].', 'No number larger than 9 and smaller than 18 can divide 18, because its partner would lie between 1 and 2.')],
    answer: 'divisors(18) = [1, 2, 3, 6, 9, 18]',
  },
  {
    id: 'e4',
    label: 'Page 43: gcd(375, 825) with lists',
    q: ['Execute the first gcd algorithm for gcd(375, 825). What is gcd(54000, 81000)?'],
    idea: 'Go through the divisors of 375 and keep those that are also divisors of 825.',
    steps: [
      s('divisors(375) = [1, 3, 5, 15, 25, 75, 125, 375].'),
      s('divisors(825) = [1, 3, 5, 11, 15, 25, 33, 55, 75, 165, 275, 825].'),
      s('In both lists: 1, 3, 5, 15, 25, 75. Not in the second list: 125 and 375.'),
      s('The rightmost common divisor is 75.'),
      s('In the same way, the last common divisor of 54000 and 81000 is 27000.', 'Check: 54000 = 2 × 27000 and 81000 = 3 × 27000, and 2 and 3 have no common factor except 1.'),
    ],
    answer: 'gcd(375, 825) = **75** and gcd(54000, 81000) = **27000**',
  },
  {
    id: 'e5',
    label: 'Page 45: gcd(6, 12) without lists',
    q: ['Execute the scan with most-recent-common-divisor for m = 6 and n = 12.'],
    idea: 'Remember only the latest common divisor. Later ones are always larger.',
    steps: [s('min(6, 12) = 6. Start with most-recent-common-divisor = 1.', undefined, <Algo algo={T.GCD_SCAN} />), s('k = 2 divides both: set it to 2. k = 3 divides both: set it to 3.'), s('k = 4 and k = 5 do not divide 6: it stays 3.'), s('k = 6 divides both: set it to 6. The scan is complete.')],
    answer: 'gcd(6, 12) = **6**',
  },
  {
    id: 'e6',
    label: 'Page 46: why Euclid’s idea works',
    q: ['Let $m \\geq n$. Show that gcd($m$, $n$) = gcd($n$, $m - n$).'],
    idea: 'Show that both pairs have the same common divisors.',
    steps: [
      s('Let $d$ divide $m$ and $n$: $m = ad$ and $n = bd$. Then $m - n = (a - b)d$, so $d$ also divides $m - n$.', undefined, <TileBars m={30} n={18} d={6} />),
      s('Let $d$ divide $n$ and $m - n$: $n = xd$ and $m - n = yd$. Then $m = n + (m - n) = (x + y)d$, so $d$ also divides $m$.'),
      s('So the two pairs have the same common divisors, and therefore the same greatest one.'),
    ],
    proofs: P.euclidStep,
    answer: 'The common divisors are the same, so the gcd is the same.',
  },
  {
    id: 'e7',
    label: 'Page 47: gcd(375, 825) by subtraction',
    q: ['Execute Euclid’s subtraction algorithm for gcd(375, 825).'],
    idea: 'Keep the larger number first. Replace the pair by (smaller, difference).',
    steps: [
      s('Reverse: gcd(825, 375). Then $825 - 375 = 450$ gives gcd(375, 450), which is gcd(450, 375).'),
      s('$450 - 375 = 75$ gives gcd(375, 75).'),
      s('$375 - 75 = 300$, $300 - 75 = 225$, $225 - 75 = 150$, $150 - 75 = 75$ give gcd(75, 75).'),
      s('$75 - 75 = 0$ gives gcd(75, 0), so the answer is 75.'),
    ],
    answer: '**75**, after 7 reductions',
  },
  {
    id: 'e8',
    label: 'Page 49: Āryabhaṭa’s method',
    q: ['Find gcd(99, 2), gcd(825, 375) and gcd(60, 16) by repeated division.'],
    idea: 'Divide, then replace the pair by (divisor, remainder). The last divisor is the gcd.',
    steps: [s('gcd(99, 2) = 1, after 2 divisions.', undefined, <DivisionTable m={99} n={2} />), s('gcd(825, 375) = 75, after 2 divisions.', undefined, <DivisionTable m={825} n={375} />), s('gcd(60, 16) = 4, after 3 divisions.', undefined, <DivisionTable m={60} n={16} />)],
    answer: '1, 75 and 4',
  },
]

export const solutionSets: SolutionSet[] = [
  { slug: '11.1', tab: 'Set 11.1', title: 'Exercise Set 11.1', page: 'page 38', items: ex111 },
  { slug: '11.2', tab: 'Set 11.2', title: 'Exercise Set 11.2', page: 'pages 43–44', items: ex112 },
  { slug: '11.3', tab: 'Set 11.3', title: 'Exercise Set 11.3', page: 'page 45', items: ex113 },
  { slug: 'end', tab: 'End of chapter', title: 'End-of-Chapter Exercises', page: 'page 50', items: exEnd },
  { slug: 'gaps', tab: 'Gaps filled', title: 'Gaps in the textbook, filled', page: 'pages 37–49', items: gaps },
  { slug: 'think', tab: 'Think and Reflect', title: 'Think and Reflect, and a question in the text', page: 'pages 39–48', items: think },
  { slug: 'examples', tab: 'Examples', title: 'Worked examples', page: 'pages 37–49', items: examples },
]
