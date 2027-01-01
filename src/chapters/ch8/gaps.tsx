import type { ReactNode } from 'react'
import type { Solution } from '../../components/WorkedSolutions'
import { rhythms } from '../../lib/sequence'
import * as F from './figures'
import * as P from './proofs'

const r = String.raw
const s = (t: string, why?: string, fig?: ReactNode) => ({ t, why, fig })

/** Places where the chapter leaves something open, or has a slip, with the missing part. */
export const gaps: Solution[] = [
  {
    id: 'gap-1',
    label: 'Page 177, Example 2: 473 or 471?',
    q: ['The book asks: “Let us check if the numbers 308 and 473 are terms of this sequence” (sₙ = 5n − 2). But then it solves 5n − 2 = 471, and says that 471 is not a term.'],
    idea: 'Check both numbers.',
    steps: [s('5n − 2 = 473 gives 5n = 475 and n = 95. So **473 is a term**: the 95th one.'), s('5n − 2 = 471 gives 5n = 473 and n = 94.6. So 471 is not a term.'), s('The question must say 471. If you check 473, as it is printed, the answer is the opposite!')],
    answer: '473 is the 95th term. 471 is not a term.',
    check: '5 × 95 − 2 = 473',
  },
  {
    id: 'gap-2',
    label: 'Page 174: do the first terms decide what comes next?',
    q: ['The chapter is called “Predicting What Comes Next”. Can we really predict the sixth term of 1, 2, 4, 8, 16, …?'],
    idea: 'Join points on a circle, and count the parts.',
    steps: [s('1, 2, 3, 4, 5 points give 1, 2, 4, 8, 16 parts. Everybody says: 32 comes next. But 6 points give only **31** parts!', undefined, <F.Row>{[2, 3, 4, 5, 6].map((n) => <div key={n} style={{ textAlign: 'center' }}><F.Chords n={n} /><b className="small">{[1, 2, 4, 8, 16, 31][n - 1]} parts</b></div>)}</F.Row>), s('So a few terms alone never prove a rule. There is always another rule with the same beginning.'), s('When the book writes “1, 4, 7, 10, 13, …”, it means: the **simple** pattern goes on. To be sure, we need the rule itself, or a reason why the pattern must go on.')],
    answer: 'No. Only a rule decides what comes next.',
    proofs: P.notUnique,
  },
  {
    id: 'gap-3',
    label: 'Page 175: why are sums of odd numbers squares?',
    q: ['The book shows the picture, and asks: “Can you explain the relationship?”'],
    idea: 'Each L-shape makes the square one row and one column larger.',
    steps: [s('The L-shapes have 1, 3, 5, 7, … dots.', undefined, <F.Ells n={6} />), s('From a square with 5 rows to a square with 6 rows: 5 dots on the right, 5 dots on the top, and 1 dot in the corner. 5 + 5 + 1 = 11.')],
    answer: '1 + 3 + 5 + … + (2n − 1) = n²',
    proofs: P.oddSum,
  },
  {
    id: 'gap-4',
    label: 'Page 178, Example 3: is 133 a term?',
    q: [r`The sequence is $u_1 = 1$, $u_n = 2u_{n-1} + 3$. The book says that “we can check if 133 is a term”, but it does not give the answer.`],
    idea: 'The terms grow. So we can stop when they are too large.',
    steps: [s('1, 5, 13, 29, 61, 125, 253, …'), s('125 < 133 < 253, and the terms always grow. So 133 is **not** a term.', 'For a positive u, 2u + 3 is greater than u.'), s(r`There is even an explicit rule: $u_n = 2^{n+1} - 3$.`, 'Add 3 to each term: 4, 8, 16, 32, 64, 128, 256')],
    answer: 'No, 133 is not a term.',
    proofs: P.ex3,
  },
  {
    id: 'gap-5',
    label: 'Page 179: why does poetry lead to 1, 2, 3, 5, 8, …?',
    q: ['The book says that Virahānka found the sequence in Prakrit poetry. How?'],
    idea: 'Count the rhythms with short and long syllables.',
    steps: [s('A short syllable has 1 beat, and a long one has 2 beats. How many rhythms have exactly 4 beats? There are 5:', undefined, <F.Rhythms list={rhythms(4)} n={4} />), s('Look at the last syllable. Short: 3 beats are before it. Long: 2 beats are before it. So we add the last two numbers: 3 + 2 = 5.')],
    answer: 'The number of rhythms with n beats is Vₙ.',
    proofs: P.rhythm,
  },
  {
    id: 'gap-6',
    label: 'Page 182: why do the points of an AP lie on a line?',
    q: ['The book says: “we observe that they lie on a straight line!” But we only see five points. Is it always true?'],
    idea: 'Write the rule as y = mx + c.',
    steps: [s('1, 5, 9, 13, … has the rule 4n − 3. So all points lie on the line y = 4x − 3.'), s('For a GP, the steps become larger or smaller. So the points cannot lie on a line.', 'There is one exception: the ratio 1. Then all terms are equal. The sequence 5, 5, 5, … is an AP and a GP.'), s('The dots are single points. There is no “stage 2½”. So the line is only a help for the eye.')],
    answer: 'AP: always on a line with the slope d. GP with r ≠ 1: never.',
    proofs: P.line,
  },
  {
    id: 'gap-7',
    label: 'Page 181: why n − 1, and not n?',
    q: [r`Why is the nth term $a + (n - 1)d$, and not $a + nd$?`],
    idea: 'A fence with 5 posts has only 4 gaps.',
    steps: [s('To go from the 1st term to the 5th term, you make 4 steps. So d is added 4 times.'), s('Between the mth and the nth term there are n − m steps. This is a fast way for many exercises: tₙ = tₘ + (n − m)d.')],
    answer: 'n terms have n − 1 steps between them.',
    proofs: P.nthAP,
  },
  {
    id: 'gap-8',
    label: 'Page 186: a formula for the sum of every AP',
    q: ['Exercise Set 8.2, Question 5 asks for 12 + 15 + 18 + … + 99. But the book gives a formula only for 1 + 2 + … + n.'],
    idea: 'The trick “forwards and backwards” works for every AP.',
    steps: [s('Two copies of the sum make a rectangle. Each row has (first term + last term) squares.', undefined, <F.APStairs a={2} d={3} n={5} />), s(r`So $S_n = \frac{n(a + l)}{2}$, with the last term l. This is the rule of Āryabhaṭa: mean of the first and the last term × number of terms.`), s('Example: 12 + 15 + … + 99 has 30 terms. 30 × (12 + 99) ÷ 2 = 1665')],
    answer: r`$S_n = \frac{n(a + l)}{2}$`,
    proofs: [...P.gauss, ...P.sumAP],
  },
  {
    id: 'gap-9',
    label: 'Page 187: what may a and r be?',
    q: [r`The book defines a GP with the first term a and the ratio r. Are all values allowed? And why is the nth term $ar^{n-1}$?`],
    idea: 'The ratio is a quotient. We must not divide by 0.',
    steps: [s('With a = 0 we get 0, 0, 0, …, and 0 ÷ 0 has no value. With r = 0 we get a, 0, 0, …, and again we cannot form all ratios.'), s('So for a GP we need **a ≠ 0 and r ≠ 0**. Negative ratios are fine: 1, −1, 1, −1, … has r = −1.'), s('The book leaves Examples 6, 7 and 8 open. The answers: yes, r = 2; yes, r = 3; yes, r = −1.')],
    answer: 'a ≠ 0 and r ≠ 0',
    proofs: P.nthGP,
  },
  {
    id: 'gap-10',
    label: 'Page 190: stage 0 and the wrong start',
    q: [r`For the Sierpiński triangle the book gives $t_n = 3^n$, and then the recursive rule $t_1 = 1$, $t_n = 3t_{n-1}$ for n ≥ 2.`],
    idea: 'Put n = 1 into both rules.',
    steps: [s(r`The explicit rule gives $t_1 = 3^1 = 3$. The recursive rule says $t_1 = 1$. Both cannot be true.`), s(r`The stages begin with **0**. So the correct recursive rules are $t_0 = 1$, $t_n = 3t_{n-1}$ and $s_0 = 1$, $s_n = \frac{3}{4}s_{n-1}$, both for n ≥ 1.`), s('The book also says on page 176 that n in tₙ is “a non-negative integer”. Usually we begin with n = 1. But we may begin with 0, if we say so.')],
    answer: r`$t_0 = 1$, $t_n = 3t_{n-1}$ for n ≥ 1`,
  },
  {
    id: 'gap-11',
    label: 'Page 191: does the area really go to 0?',
    q: ['The book says that the black area gets “closer and closer to 0”. Why does it not stop at 0.1, for example?'],
    idea: 'After every 3 stages, less than half is left.',
    steps: [s('1 → 0.75 → 0.5625 → 0.42. After 3 stages, less than ½. After 6 stages, less than ¼. After 30 stages, less than 1/1000.'), s('So each positive number is too large at some time. But the area is never exactly 0.')],
    answer: 'Yes. It comes as close to 0 as you like.',
    proofs: P.toZero,
  },
  {
    id: 'gap-12',
    label: 'Page 193: a formula for the sum of a GP',
    q: ['For the bouncing ball (Exercise Set 8.3, Question 5) we must add terms of a GP. The book gives no formula.'],
    idea: 'Multiply the sum by r, and subtract.',
    steps: [s(r`$S = \frac{a(1 - r^n)}{1 - r}$ for r ≠ 1`), s(r`Example: 48 + 28.8 + 17.28 + 10.368 + 6.2208 with a = 48, r = 0.6, n = 5: $S = \frac{48 \times (1 - 0.07776)}{0.4} = 110.6688$`), s('For five terms you can also simply add. For 50 terms the formula is a great help.')],
    answer: r`$S = \frac{a(1 - r^n)}{1 - r}$`,
    proofs: P.sumGP,
  },
  {
    id: 'gap-13',
    label: 'Small misprints in the chapter',
    q: ['Some numbers in the figures do not fit.'],
    idea: 'Calculate them again.',
    steps: [s('**Page 193, Fig. 8.11:** the 4th bounce is marked “7.9 ft”. It must be 7.59 ft: 10.125 × 0.75 = 7.59375.'), s('**Page 191, Fig. 8.9:** on the y-axis, 45 comes directly after 35. The number 40 is missing, although the spaces are equal. So the point (5, 48) is drawn too low.')],
    answer: 'Two places to correct with a pencil',
  },
]
