import { build, choice, parts, text, yesNo } from '../../components/parts'
import { numIs } from '../../lib/checkers'
import type { Rat } from '../../lib/rational'
import { wordIs } from '../ch3/checks'
import { ratIs } from '../ch3/checks'
import { listIs, ruleIs } from './checks'
import { ids } from './ids'
import * as S from './solutionData'

const r = String.raw
const N = (label: string, v: number, tol = 0.001) => text(label, numIs(v, tol))
const L = (label: string, v: (number | Rat)[]) => text(label, listIs(v), 'with commas: 1, 2, …')
const R = (label: string, f: (n: number) => number, from = 1, hint = 'like 3n − 1') => text(label, ruleIs(f, from), hint)
const POW = 'like 2·5^(n−1)'

export const exText = build(S.exText, ids.text, [
  [parts(L('The next four terms:', [16, 19, 22, 25]), L('The first 10 sums:', [1, 5, 12, 22, 35, 51, 70, 92, 117, 145])), ['What is the difference between two terms?', 'Each new sum is the last sum plus the next term.']],
  [parts(L('t₅, t₆, t₇, t₈:', [15, 21, 28, 36])), ['t₄ = 10. Add 5, then 6, ….']],
  [parts(N('53rd term:', 105), N('108th term:', 215), N('1170th term:', 2339)), ['Put n = 53 into 2n − 1.']],
  [parts(L('(i) 1st, 2nd, 3rd, 12th, 18th, 50th term:', [-4, -1, 2, 29, 47, 143]), N('(ii) 332 is the term with the number n =', 113), yesNo('(iii) Is 557 a term?', true, '3n = 564, so n = 188.')), ['(ii) Solve 3n − 7 = 332.', '(iii) Solve 3n − 7 = 557. Is n a natural number?']],
  [parts(R('(i) 2, 5, 8, 11, …: tₙ =', (n) => 3 * n - 1), R('(ii) −5, −1, 3, 7, …: tₙ =', (n) => 4 * n - 9), choice('The points lie on', ['a circle', 'a straight line', 'a curve that goes up faster and faster'], 1, 'Equal steps to the right give equal steps up.')), ['a + (n − 1) × d']],
  [parts(R('(i) tₙ =', (n) => 2 * n - 1.5), R('(ii) tₙ =', (n) => 2 * n - 0.5)), ['The common difference is 2 both times.']],
  [parts(choice('2, 5, 8, 11, …', [r`$t_1 = 2$, $t_n = t_{n-1} + 3$`, r`$t_1 = 3$, $t_n = t_{n-1} + 2$`, r`$t_1 = 2$, $t_n = 3t_{n-1}$`], 0, 'Start with 2, and add 3 each time.'), choice('1.5, 3.5, 5.5, …', [r`$t_1 = 2$, $t_n = t_{n-1} + 1.5$`, r`$t_1 = 1.5$, $t_n = t_{n-1} + 2$`, r`$t_1 = 0.5$, $t_n = t_{n-1} + 2$`], 1, 'Start with 1.5, and add 2 each time.')), ['First term, and then the step']],
  [parts(R('(i) 2, 10, 50, …: tₙ =', (n) => 2 * 5 ** (n - 1), 1, POW), text('(ii) The common ratio of 4, 8/3, 16/9, …:', ratIs(2, 3), 'like 2/5'), R('(ii) tₙ =', (n) => 4 * (2 / 3) ** (n - 1), 1, 'like 7·(2/5)^(n−1)'), text('(iii) The common ratio of 3, −3/2, 3/4, …:', ratIs(-1, 2), 'like −2/5')), ['Divide the second term by the first one.', 'Check also the next ratios.']],
  [parts(choice('The recursive rule is', [r`$t_1 = 3$, $t_n = 10t_{n-1}$`, r`$t_1 = 3$, $t_n = t_{n-1} + 27$`, r`$t_1 = 10$, $t_n = 3t_{n-1}$`], 0, '3 × 10 = 30, 30 × 10 = 300')), ['Test the third term, too.']],
])

export const ex81 = build(S.ex81, ids.ex81, [
  [parts(L('(i) tₙ = 3n − 4:', [-1, 2, 5, 8, 11]), L('(ii) tₙ = 2 − 5n:', [-3, -8, -13, -18, -23]), L('(iii) tₙ = n² − 2n + 3:', [2, 3, 6, 11, 18])), ['Put in n = 1, 2, 3, 4, 5.', '(iii) For n = 2: 4 − 4 + 3']],
  [parts(N('10th term:', 47), N('15th term:', 72)), ['5 × 10 − 3']],
  [parts(N('97 is the term with the number', 20), N('172 is the term with the number', 35)), ['Solve 5n − 3 = 97.']],
  [parts(N('n =', 122)), ['5n = 610']],
  [parts(L('First five terms:', [-5, -2, 1, 4, 7]), R('Explicit rule: tₙ =', (n) => 3 * n - 8), N('52 is the term with the number', 20)), ['Add 3 each time.', 'From −5 to 52 it is 57. How many steps of 3 are this?']],
  [parts(L('T₄, T₅, T₆, T₇, T₈:', [7, 13, 24, 44, 81])), ['T₄ = 4 + 2 + 1']],
])

export const ex82 = build(S.ex82, ids.ex82, [
  [parts(N('10th term:', 48), N('26th term:', 128)), ['a = 3, d = 5', 'To the 10th term there are 9 steps.']],
  [parts(N('−81 is the term with the number', 35), yesNo('Is 0 a term?', true, '24 − 3n = 0 gives n = 8.')), ['d = −3', 'How many steps of 3 lead from 21 down to −81?']],
  [parts(R('tₙ =', (n) => 14 - 3 * n), choice('Recursive rule', [r`$t_1 = 11$, $t_n = t_{n-1} + 3$`, r`$t_1 = 11$, $t_n = t_{n-1} - 3$`, r`$t_1 = 14$, $t_n = t_{n-1} - 3$`], 1, 'Start with 11, and subtract 3 each time.')), ['11 + (n − 1) × (−3)']],
  [parts(N('Common difference d =', 2), N('29th term:', 64)), ['a + 2d = 12 and a + 49d = 106', 'Subtract the two equations.']],
  [parts(N('How many numbers?', 30), N('Their sum:', 1665)), ['The first is 12, and the last is 99.', 'Forwards and backwards: each pair has the sum 111.']],
  [parts(N('Number of years:', 10)), ['The income must grow by 2,00,000.']],
  [parts(N('Number of marbles:', 325)), ['25 × 26 ÷ 2']],
])

export const ex83 = build(S.ex83, ids.ex83, [
  [parts(N('12th term:', 3072)), ['How many steps are from the 8th to the 12th term?']],
  [parts(N('10th term:', 9765625), R('tₙ =', (n) => 5 ** n, 1, 'like 3^n')), ['5 × 5 × … × 5']],
  [parts(N('730 is the term with the number', 7), R('Explicit rule: tₙ =', (n) => 3 ** (n - 1) + 1, 1, 'like 2^(n−1) + 5')), ['2, 4, 10, 28, …', 'Subtract 1 from each term.']],
  [parts(N('4374 is the term with the number', 8), R('tₙ =', (n) => 2 * 3 ** (n - 1), 1, POW), choice('Recursive rule', [r`$t_1 = 2$, $t_n = 3t_{n-1}$`, r`$t_1 = 3$, $t_n = 2t_{n-1}$`, r`$t_1 = 2$, $t_n = t_{n-1} + 4$`], 0, '2, 6, 18: multiply by 3.')), ['4374 ÷ 2 = 2187. Which power of 3 is it?']],
  [parts(text('(i) Height after the 5th bounce in m:', numIs(6.2208, 0.006)), text('(ii) Total distance in m:', numIs(301.3376, 0.06))), ['(i) Multiply 80 by 0.6, five times.', '(ii) The first 80 m are only down. All other heights count two times: up and down.']],
  [parts(N('128 is the term with the number', 13)), [r`The ratio is $\sqrt{2}$.`, 'Look at every second term.']],
  [parts(L('(i) Stages 0 to 3:', [1, 8, 64, 512]), L('(ii) Stages 4 and 5:', [4096, 32768]), R('(iii) Number at stage n:', (n) => 8 ** n, 0, 'like 3^n'), R('(iv) Red area at stage n:', (n) => (8 / 9) ** n, 0, 'like (3/4)^n'), choice('When n grows, the area', ['comes as close to 0 as you like', 'stays above ½', 'becomes 0 at stage 9'], 0, 'After each 6 stages, less than half is left. But it is never 0.')), ['One square becomes 8 smaller squares.', '8 of 9 parts stay.']],
])

export const exEnd = build(S.exEnd, ids.end, [
  [parts(N('Common difference d =', 7), N('31st term:', 178)), ['5 steps lead from 38 to 73.']],
  [parts(L('The first four terms:', [4, 10, 16, 22])), ['2d = 12']],
  [parts(N('The smallest one:', 105), N('The largest one:', 994), N('How many?', 128)), ['999 ÷ 7 = 142 and a remainder']],
  [parts(N('How many?', 60)), ['12, 16, …, 248']],
  [parts(choice('The common ratio can be', ['only 2', '2 or −2', '4'], 1, 'r² = 4'), N('With r = −2 the first term is', 4)), ['The fifth term is r² times the third term.', 'a(1 + r) = −4']],
  [parts(N('5 consecutive numbers: the first one is', 18), N('8 consecutive numbers: the first one is', 9), choice('Are there other ways with at least two numbers?', ['yes', 'no'], 1, 'Only 5 × 40 and 8 × 25 fit. See the full proof.')), ['With 5 numbers, the middle one is 100 ÷ 5.', 'k × (first + last) = 200']],
  [parts(N('End of the 2nd hour:', 120), N('End of the 4th hour:', 480), R('End of the nth hour:', (n) => 30 * 2 ** n, 1, 'like 5·3^n')), ['Double it n times.']],
  [parts(L('The first three terms:', [-13, -8, -3])), ['2a + 10d = 24 and 2a + 14d = 44']],
  [parts(N('n =', 45)), ['n(n + 1) > 2000']],
  [parts(N('131072 is the term with the number', 9), R('tₙ =', (n) => 2 * 4 ** (n - 1), 1, POW)), ['r = 4', r`$131072 = 2^{17}$`]],
  [parts(N('The middle term:', -1), choice('The common ratio is', [r`$\frac{4}{3}$ or $\frac{3}{4}$`, r`$-\frac{4}{3}$ or $-\frac{3}{4}$`, r`$-\frac{2}{3}$ or $-\frac{3}{2}$`], 1, r`$(3r + 4)(4r + 3) = 0$`)), [r`Write the terms as $\frac{m}{r}$, m, mr.`, 'The product is m³.']],
  [parts(choice('y ÷ x =', [r`$r^6$`, r`$r^{10}$`, r`$6r$`], 0, '6 steps lead from the 4th to the 10th term.'), choice('So we know', [r`$y^2 = xz$`, r`$2y = x + z$`, r`$y = xz$`], 0, 'y/x = z/y')), ['How many steps are there from 4 to 10, and from 10 to 16?']],
  [parts(N('The middle term:', 6), L('The three terms, from small to large:', [2, 6, 18])), ['The product of the outer terms is the square of the middle term.', '(p + m)(p − m) = 364 and p + m = 26']],
  [parts(L('P₁, …, P₈:', [1, 2, 4, 8, 16, 32, 64, 128]), R('Explicit formula: Pₙ =', (n) => 2 ** (n - 1), 1, 'like 3^(n−1)')), ['P₃ = 1 + 2 + 1']],
  [parts(L('W₁, …, W₈:', [1, 2, 3, 5, 8, 13, 21, 34]), text('It is the sequence of', (s) => wordIs('virahanka')(s.normalize('NFD').replace(/[^a-z]/gi, '').replace(/fibonacci|sequence/gi, '') || (/fibonacci/i.test(s) ? 'virahanka' : '')), 'a name')), ['W₄ = W₁ + W₂ + 2', 'Each term is the sum of the two terms before.']],
])
