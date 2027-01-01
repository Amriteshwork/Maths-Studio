import type { Solution } from '../../components/WorkedSolutions'
import { Algo } from './Algo'
import { AdditionGrid } from './figures'
import * as P from './proofs'
import { ADD, GCD_SCAN } from './texts'

/** Places where the chapter leaves something open, with the missing part. */
export const gaps: Solution[] = [
  {
    id: 'gap-1',
    label: 'Pages 37–38: a sum of exactly 10',
    q: ['The steps say what to do “if the sum is less than 10” and “if the sum is more than 10”. What is missing?'],
    idea: 'Execute the steps for 2346 + 1234.',
    steps: [{ t: '$6 + 4 = 10$. This is not less than 10, and not more than 10. A machine would stop here.' }, { t: 'Repair: write “if the sum is **10 or more**”. Then we write 0 and set carry to 1.', fig: <AdditionGrid a={2346} b={1234} /> }, { t: 'The same change is needed in Step 3.' }],
    answer: 'The case “exactly 10” is missing. The two cases must be “less than 10” and “10 or more”.',
  },
  {
    id: 'gap-2',
    label: 'Page 38: numbers of different length',
    q: ['Step 3 says: “Add the two digits and the current value of carry.” What if one number has no digit in this column?'],
    idea: 'Write zeros in front of the shorter number.',
    steps: [{ t: 'The complete algorithm, with both repairs:', fig: <Algo algo={{ ...ADD, lines: [ADD.lines[0] + ' If one number is shorter, write zeros in front of it.', ...ADD.lines.slice(1)] }} /> }, { t: 'Zeros in front do not change the value of a number, so the result is still correct.' }],
    answer: 'Add to Step 1: “If one number is shorter, write zeros in front of it.”',
  },
  {
    id: 'gap-3',
    label: 'Page 39: a complete proof for addition',
    q: ['The book gives the key idea (grouping by units, tens, hundreds) and asks the reader to complete the argument.'],
    idea: 'Find something that is true after every column.',
    steps: [{ t: 'After each column, the digits written so far together with the carry are worth exactly the sum of the parts already added.' }, { t: 'For $473 + 695$ after 2 columns: $73 + 95 = 168$. Written: 68. Carry: 1, worth 100. And $100 + 68 = 168$.' }, { t: 'If this is true after the last column, the whole result is correct. Such a statement is called an **invariant**. It is the most important tool for proving that algorithms are correct.' }],
    answer: 'The invariant holds after the first column, and every further column keeps it. So the result is $A + B$.',
    proofs: P.addition,
  },
  {
    id: 'gap-4',
    label: 'Pages 43–45: “it is easy to justify”',
    q: ['The book says that the first gcd algorithm is correct because it comes from the definition, and that the improved versions compute the same. Give the reasons in full.'],
    idea: 'Show that no common divisor is missed, and that the last one is the greatest.',
    steps: [{ t: 'For the version with lists, the order of the lists is important: the rightmost element is the greatest only if the list is increasing.' }, { t: 'For the version without lists, each new common divisor is larger than the one before.', fig: <Algo algo={GCD_SCAN} /> }, { t: 'If $\\min(m, n) = 1$, there is no $k$ to check. The algorithm reports its starting value 1, which is correct.' }],
    answer: 'Both versions are correct. The proofs are below.',
    proofs: P.firstGcd,
  },
  {
    id: 'gap-5',
    label: 'Page 47: does Euclid’s algorithm always stop?',
    q: ['The book explains why each reduction keeps the gcd. But why can the reductions not go on for ever? And why is gcd($m$, 0) = $m$?'],
    idea: 'Watch the sum of the two numbers.',
    steps: [{ t: 'Each reduction makes the sum $m + n$ smaller by at least 1. For gcd(825, 375) the sums are 1200, 825, 450, 375, 300, 225, 150, 75.' }, { t: 'A sum of whole numbers that are not negative cannot fall for ever.' }, { t: 'Every number divides 0, because $0 = 0 \\times d$. So the common divisors of $m$ and 0 are just the divisors of $m$, and the greatest one is $m$.' }],
    answer: 'The sum falls in every step, so the algorithm stops. The gcd never changes on the way.',
    proofs: P.euclidStops,
  },
  {
    id: 'gap-6',
    label: 'Page 48: a slip in the justification',
    q: ['The book says: “$d$ ‘tiles’ $m$ and $n$ if and only if it tiles $m$ and $m \\bmod n$.” Is this correct?'],
    idea: 'Try m = 6, n = 3 and d = 2.',
    steps: [{ t: '$6 \\bmod 3 = 0$. The number 2 divides 6 and 0, but it does not divide 3. So the sentence is false.' }, { t: 'It should say: $d$ tiles $m$ and $n$ if and only if it tiles **$n$** and $m \\bmod n$. This is also what the algorithm uses.' }],
    answer: 'Read “$n$ and $m \\bmod n$”. The corrected statement is proved below.',
    proofs: P.divisionStep,
  },
  {
    id: 'gap-7',
    label: 'Page 49: “too involved to present here”',
    q: ['The book states that the number of reductions in Āryabhaṭa’s algorithm is proportional to the number of digits, but it leaves out the reason. Can we show why it is so fast?'],
    idea: 'After two reductions, the first number is less than half of what it was.',
    steps: [
      { t: 'The remainder of $m$ divided by $n$ is always less than half of $m$. For example $60 \\bmod 16 = 12$, and $60 \\bmod 31 = 29$.' },
      { t: 'After two reductions this remainder is the new first number. So every two steps halve the first number, at least.' },
      { t: 'A number with $D$ digits is less than $10^D$, and so less than $16^D = 2^{4D}$. After halving it $4D$ times, nothing is left. So fewer than $8D$ reductions are needed.' },
      { t: 'For the 7-digit number in gcd(1789287, 237656) this promises fewer than 56 reductions. In fact only 13 are needed.', why: 'Our estimate is generous. The exact worst case needs fewer than 5 reductions for each digit.' },
    ],
    answer: 'Fewer than 8 reductions for each digit. Ten times larger numbers need only a few more steps, and not ten times as many.',
    proofs: P.fast,
  },
]
