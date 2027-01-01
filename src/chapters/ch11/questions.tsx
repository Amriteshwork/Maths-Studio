import { build, choice, parts, text } from '../../components/parts'
import { gcd } from './algo'
import { listIs, needsStep5, whole } from './checks'
import { ids } from './ids'
import * as S from './solutionData'

const LIST = 'numbers with commas'

export const ex111 = build(S.ex111, ids.ex111, [
  [
    parts(
      text('Execute the steps for 4758 + 3674. What do you get?', whole(8432, 'Add one column at a time, and do not forget the carry.')),
      choice('In 2346 + 1234 the rightmost digits add up to exactly 10. What do the textbook’s steps (“less than 10”, “more than 10”) tell you to do?', ['Write 0 and set carry to 1', 'Write 10 below the digits', 'Nothing: this case is missing'], 2, 'Read the two cases again, word by word. Is 10 less than 10? Is 10 more than 10?'),
    ),
    ['Start with 8 + 4 = 12: write 2, and set carry to 1.'],
  ],
  [
    parts(
      choice('In 52341 + 786, what goes wrong in the fourth column from the right?', ['The carry becomes 2', 'There is only one digit, but Step 3 says to add two digits', 'The columns are no longer aligned'], 1, 'How many digits does 786 have?'),
      choice('How can we repair the algorithm?', ['Treat a missing digit as 0', 'Align the numbers from the left', 'Stop after the third column'], 0, 'Does the value of 786 change if we write it as 00786?'),
      text('Now find 52341 + 786:', whole(53127)),
    ),
    ['Write 786 as 00786.'],
  ],
  [parts(choice('Why must the columns be aligned from the right?', ['So that the numbers look neat', 'So that each column adds digits of the same place value', 'So that the larger number is on top'], 1, 'What does the rightmost digit of a number count?')), ['Try 473 + 52 with the digits aligned from the left. What goes wrong?']],
  [parts(text('What is the largest sum that a column can have, with the carry?', whole(19, 'The largest digit is 9, and the carry from the column before is at most 1.')), choice('So the carry is at most', ['1', '2', '9'], 0, 'How many tens are there in 19?')), ['Take the largest digit twice, and add the largest carry.']],
  [parts(text('Two numbers that are added correctly **without** Step 5:', needsStep5(false), 'like 12 + 34'), text('Two numbers for which the result is wrong without Step 5:', needsStep5(true), 'like 12 + 34')), ['Step 5 matters only when the leftmost column leaves a carry.']],
])

export const ex112 = build(S.ex112, ids.ex112, [
  [
    parts(
      choice('(i) For each $x$ in List 1, when do we add $x$ to the result?', ['If $x$ appears in List 2', 'If $x$ does not appear in List 2', 'Always'], 1, 'We want the numbers that are missing from List 2.'),
      text('Execute it: List 1 = [1, 3, 5, 15], List 2 = [1, 2, 3, 6]. Result of (i):', listIs([5, 15]), LIST),
      text('Result of (ii):', listIs([2, 6]), LIST),
    ),
    ['Look at the algorithm for common divisors. Which word must change?'],
  ],
  [
    parts(
      choice('Which numbers should we check, and in which order?', ['$m, 2m, 3m, \\ldots$, in increasing order', 'All the divisors of $m$', 'The numbers from $m$ down to 1'], 0, 'The lcm is a multiple of m. We want the least one.'),
      choice('When do we stop?', ['After 10 multiples', 'At the first one that $n$ divides', 'At the last one that $n$ divides'], 1, 'We want the least common multiple.'),
      text('Execute it for lcm(12, 18):', whole(36)),
    ),
    ['Write the multiples of 12. Which is the first that 18 divides?'],
  ],
  [
    parts(
      choice('(i) How many numbers must we examine?', ['About half of $n$', 'Only the numbers up to $\\sqrt{n}$', 'All the numbers up to $n$'], 1, 'The two partners cannot both be larger than √n.'),
      text('To find all the divisor pairs of 100, the last number we need to examine is', whole(10, 'For which j is j × j = 100?')),
      choice('(ii) Does the gcd algorithm still work as described?', ['Yes', 'No, because the lists are no longer in increasing order'], 1, 'Write the divisors of 18 in pairs: 1, 18, 2, 9, 3, 6. Is the rightmost one the largest?'),
    ),
    ['For 18: once you have examined 1, 2, 3 and 4, have you found every pair?'],
  ],
])

export const ex113 = build(S.ex113, ids.ex113, [
  [
    parts(
      choice('Which list changes its order?', ['divisors-of-m', 'divisors-of-n', 'common-divisors'], 1, 'Only the divisors of n are computed in reverse.'),
      choice('Where is the gcd in the list common-divisors now?', ['Still at the right end', 'At the left end', 'Somewhere in the middle'], 0, 'Step 4 goes through divisors-of-m, which is still increasing.'),
    ),
    ['Try m = 18 and n = 12. Write down all three lists.'],
  ],
  [
    parts(
      choice('What can we say about the first common divisor that we find?', ['It is 1', 'It is the gcd, so we can stop', 'We must still check all the smaller numbers'], 1, 'We are going from large numbers to small ones.'),
      text('How many numbers are examined for gcd(6, 12)?', whole(1, 'Start at min(6, 12) = 6. Does 6 divide both?')),
      text('How many numbers are examined for gcd(5, 7)?', whole(5, 'The gcd is 1. Count the numbers from 5 down to 1.')),
    ),
    ['Start at min(m, n).'],
  ],
])

const g = (a: number, b: number) => whole(gcd(a, b), 'Divide again. The gcd is the last divisor, when the remainder is 0.')

export const exEnd = build(S.exEnd, ids.end, [
  [parts(text('(i) gcd(375, 825):', g(375, 825)), text('(ii) gcd(51000, 81000):', g(51000, 81000)), text('(iii) gcd(1789287, 237656):', g(1789287, 237656)), text('(iv) gcd(2587392, 157656):', g(2587392, 157656))), ['Divide the larger number by the smaller and keep the remainder.', 'Then repeat with (smaller number, remainder). You may use a calculator for the divisions.']],
  [
    parts(
      choice('Let $q$ be the quotient and $r$ the remainder when $m$ is divided by $n$. Then', ['$m = qn + r$', '$m = qr + n$', '$n = qm + r$'], 0, 'For example, 17 = 3 × 5 + 2.'),
      choice('If $d$ divides $m$ and $n$, then $d$ divides $r$ because', ['$r$ is smaller than $n$', '$r = m - qn$, and $d$ divides both $m$ and $qn$', '$r$ is always 0'], 1, 'Write r using m, q and n.'),
      choice('“If and only if” means that we must prove', ['one direction', 'the statement and its converse', 'the statement for one example'], 1, 'Remember the chapter on propositions and their converses.'),
    ),
    ['Then write the full proof in your notebook and compare it with the solution.'],
  ],
  [
    parts(
      choice('When should prime($n$) report “prime”?', ['If divisors($n$) contains 1', 'If divisors($n$) has exactly two elements', 'If divisors($n$) has at most two elements'], 1, 'What is divisors(1)? Is 1 a prime number?'),
      text('How many elements does divisors(49) have?', whole(3, 'Which numbers divide 49?')),
      choice('So what does prime(49) report?', ['prime', 'not prime'], 1, '49 = 7 × 7.'),
    ),
    ['List the divisors of 7, 9 and 1.'],
  ],
  [
    parts(
      choice('Which $x$ in divisors($n$) do we keep?', ['Those that are odd', 'Those for which prime($x$) reports “prime”', 'All except $1$ and $n$'], 1, 'Use the algorithm from Question 3.'),
      text('Execute primedivisors(60):', listIs([2, 3, 5]), LIST),
    ),
    ['First write divisors(60).'],
  ],
  [
    parts(
      choice('In the algorithm, $f$ divides $n$. What do we do next?', ['Add $f$ to the list and replace $n$ by $n \\div f$', 'Add $n$ to the list and stop', 'Increase $f$ by 1'], 0, 'The same prime may divide the number several times.'),
      text('Write the prime factorisation of 84 as a list with repetition:', listIs([2, 2, 3, 7]), LIST),
      choice('(ii) For the gcd, which power of a common prime do we take?', ['The larger one', 'The smaller one', 'The sum of both'], 1, 'The gcd must divide both numbers.'),
      text(r`Use this to find the gcd of $180 = 2^2 \times 3^2 \times 5$ and $84 = 2^2 \times 3 \times 7$:`, whole(12, 'Which primes are in both? Take the smaller power of each.')),
    ),
    ['84 ÷ 2 = 42, 42 ÷ 2 = 21, …'],
  ],
])

function r(x: TemplateStringsArray) {
  return String.raw(x)
}
