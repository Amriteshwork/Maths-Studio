import { build, choice, parts, text, yesNo } from '../../components/parts'
import { rootIs } from '../ch1/checks'
import { between, cyclicN, numbersAre, ratIs, wordIs } from './checks'
import { ids } from './ids'
import * as S from './solutionData'

const r = String.raw
const FR = 'like 3/4 or -3/4'
const LIST = 'like 1/8, 1/5, 0.3'
const RT = 'like √29 or 5.39'
const TERM = ['terminates', 'repeats']
const KIND = ['rational', 'irrational']
const dec = (label: string, want: string) => text(label, (raw) => (raw.trim().replace(/^\./, '0.') === want ? { ok: true } : { ok: false, msg: 'Not quite. Check the division.' }), 'a decimal')

export const ex31 = build(S.ex31, ids.ex31, [
  [parts(text('Number of ingots:', ratIs(90))), ['How many groups of 2 bags are in 12 bags?']],
  [parts(choice('They are all', ['odd numbers, and nothing more', 'prime numbers', 'multiples of 11'], 1, 'By which numbers can you divide 11, 13, 17 and 19?'), text('The next three:', numbersAre([23, 29, 31]), 'like 1, 2, 3')), ['Test 20, 21, 22, 23, … one after the other.']],
  [parts(yesNo('Are natural numbers closed under subtraction?', false, 'Try 3 − 5.'), choice('Which example shows it?', ['8 − 3', '4 − 9', '10 − 1'], 1, 'Look for a result that is not a natural number.')), ['One example that fails is enough.']],
  [parts(text('On one hand you can count to', ratIs(12)), text('With the 5 fingers of the other hand for the full groups you reach', ratIs(60))), ['The thumb points. How many fingers are left?']],
])

export const ex32 = build(S.ex32, ids.ex32, [
  [parts(text('Temperature at midnight, in °C:', ratIs(-11))), ['Start at 4 and go 15 steps to the left.']],
  [parts(choice('The left side of the equation:', ['850 + 1200 + 450', '(−850) + 1200 + (−450)', '(−850) + 1200 + 450'], 1, 'Which of the three are debts or losses?'), text('Final standing, in ₹ (with the sign):', ratIs(-100))), ['Debts and losses are negative.']],
  [parts(text('(i)', ratIs(-60)), text('(ii)', ratIs(56)), text('(iii)', ratIs(14)), text('(iv)', ratIs(-5))), ['Different signs give a debt. Equal signs give a fortune. This is for × and ÷.', 'In (iii) a debt is taken away from zero.']],
  [parts(choice('10 − (−5) means:', ['You get a debt of 5.', 'A debt of 5 is taken away from you.', 'You lose 5.'], 1, 'The first minus means “take away”. The −5 is a debt.'), text('Now you own, in ₹:', ratIs(15))), ['What happens if a friend says “Forget the debt”?']],
])

export const ex33 = build(S.ex33, ids.ex33, [
  [parts(text('(i) 2 × 6 and 3 × 4 both give', ratIs(12)), text('(ii) 5 × 8 and 4 × 10 both give', ratIs(40)), text('(iii) (−3) × 10 and 5 × (−6) both give', ratIs(-30)), text('(iv) 9 × 1 and 3 × 3 both give', ratIs(9))), ['Compare the two cross products.']],
  [parts(text('(i)', ratIs(7, 10), FR), text('(ii)', ratIs(29, 24), FR), text('(iii)', ratIs(-5, 14), FR)), ['Use the denominators 10, 24 and 14.']],
  [parts(text('(i)', ratIs(7, 12), FR), text('(ii)', ratIs(5, 8), FR), text('(iii)', ratIs(-1, 9), FR)), ['Use the denominators 12, 8 and 9.', 'In (iii): minus a debt is plus a fortune.']],
  [parts(text('(i)', ratIs(1, 5), FR), text('(ii)', ratIs(35, 88), FR), text('(iii)', ratIs(-10, 49), FR)), ['Top times top, bottom times bottom.']],
  [parts(text('(i)', ratIs(20, 9), FR), text('(ii)', ratIs(56, 55), FR), text('(iii)', ratIs(-8, 5), FR)), ['Turn the second fraction upside down, and multiply.']],
  [parts(text('The left side:', ratIs(10, 3), FR), text('The right side:', ratIs(10, 3), FR)), ['Left: first add, then multiply.', 'Right: first multiply, then add.']],
  [parts(text('Result:', ratIs(1, 12), FR)), [r`Multiply 7/9 with 6/7, and 7/9 with 3/4.`]],
  [parts(text(r`$\frac{5}{6} \times \frac{3}{5} =$`, ratIs(1, 2), FR), choice('So the equation is true for', ['no number', 'only x = 0', 'every rational number'], 2, 'Compare both sides after you have multiplied out the brackets.')), ['Multiply out the brackets on the left side.']],
])

export const ex34 = build(S.ex34, ids.ex34, [
  [
    parts(
      choice('−5/4 lies between', ['−1 and 0', '−2 and −1', '1 and 2'], 1, '5/4 is a little more than 1.'),
      choice('2/3 lies', ['to the left of 1/2', 'to the right of 1/2', 'to the right of 1'], 1, 'Compare 4/6 and 3/6.'),
      text('With 12 parts in each unit, 1 1/2 is this many parts to the right of 0:', ratIs(18)),
    ),
    ['Find a number of parts that works for thirds, quarters and halves.'],
  ],
  [parts(text('Three numbers:', between([-1, 2], [1, 4], 3), LIST)), ['Write both with the denominator 8.']],
  [parts(text('Result:', ratIs(1, 6), FR)), ['−1/4 = −3/12']],
  [parts(text('Number of kurtas:', ratIs(7))), ['Write both lengths in quarters of a metre.', '63 quarters divided by 9 quarters']],
  [parts(text('Three numbers:', between([31415, 10000], [31416, 10000], 3), 'three decimals')), ['3.1415 = 3.14150 and 3.1416 = 3.14160']],
  [parts(choice('Which one always lies between two different positive fractions a/b and c/d?', ['(a + c)/(b + d)', '(a × c)/(b × d)', 'a/d'], 0, 'Test it with 1/2 and 3/4.'), text('One number between 1/2 and 3/4 that is not the average 5/8:', (raw) => (ratIs(5, 8)(raw).ok ? { ok: false, msg: 'This is the average. Find another one.' } : between([1, 2], [3, 4], 1)(raw)), FR)), ['Try a common denominator, or decimals.']],
])

export const ex35 = build(S.ex35, ids.ex35, [
  [parts(choice('7/20', TERM, 0, 'Look at the prime factors of 20.'), choice('4/15', TERM, 1, 'Look at the prime factors of 15.'), choice('13/250', TERM, 0, 'Look at the prime factors of 250.'), dec('7/20 =', '0.35'), choice('4/15 =', [r`$0.\overline{26}$`, r`$0.2\overline{6}$`, '$0.26$'], 1, 'Which remainder comes back?'), dec('13/250 =', '0.052')), ['20 = 2 × 2 × 5, 15 = 3 × 5, 250 = 2 × 5 × 5 × 5']],
  [
    parts(text('The repeating block of 1/13:', wordIs('076923', 'Not quite. Do not forget a zero at the beginning.'), 'the digits'), text('The repeating block of 2/13:', wordIs('153846'), 'the digits'), yesNo('Is it a shift of the first block?', false, 'Compare the digits.'), choice('The twelve fractions form', ['one ring', 'two rings of six', 'twelve different blocks'], 1, 'Which numerators are remainders of 1 ÷ 13?')),
    ['Start: 10 ÷ 13 = 0, 100 ÷ 13 = 7, remainder 9.'],
  ],
  [
    parts(choice('(i)', KIND, 0, 'Is 81 a perfect square?'), choice('(ii)', KIND, 1, 'Is 12 a perfect square?'), choice('(iii)', KIND, 0, 'In (iii) a block repeats.'), choice('(iv)', KIND, 0, 'In (iv) a block repeats.'), choice('(v)', KIND, 1, 'In (v), does the same block come again and again?'), choice('(vi)', KIND, 0, 'In (vi) the decimal ends.'), text('(iii) as a fraction:', ratIs(1, 3, true), 'like 3/4'), text('(iv) as a fraction:', ratIs(4115, 33333, true), 'like 3/4')),
    ['Rational numbers have decimals that end or repeat.', 'A block of 5 digits: multiply by 100000.'],
  ],
  [parts(text('10x − x =', ratIs(9)), text('So x =', ratIs(1)), yesNo('Is there a number between 0.999… and 1?', false, 'How large would the difference be?')), ['10x = 9.999…']],
  [parts(text('A number n like this (not 7):', cyclicN, 'a whole number')), ['Look at prime numbers after 13.', 'The block must have n − 1 digits.']],
])

const P2 = (label: string, p: number, q: number) => text(label, ratIs(p, q, true), 'like 3/4')
export const exEnd = build(S.exEnd, ids.end, [
  [parts(dec('(i) 3/50 =', '0.06'), choice('(ii) 2/9 =', ['$0.2$', r`$0.\overline{2}$`, r`$0.\overline{29}$`], 1, 'Does the remainder ever become 0?')), ['20 ÷ 9 = 2, remainder 2']],
  [
    parts(choice('We begin with:', ['Suppose √5 is irrational.', 'Suppose √5 = p/q in lowest terms.', 'Suppose p and q are even.'], 1, 'In a proof by contradiction we assume the opposite.'), choice('From p² = 5q² we get:', ['5 divides p', 'p is even', 'q = 5'], 0, 'p² is 5 times an integer.'), choice('The contradiction is:', ['p² is larger than q²', '5 divides both p and q', 'q = 0'], 1, 'What did we assume about common factors?')),
    ['Use the proof for √2. Replace 2 by 5.'],
  ],
  [parts(P2('(i)', 63, 5), P2('(ii)', 3, 250), P2('(iii)', 1511, 495), P2('(iv)', 1223, 990), P2('(v)', 23, 99), P2('(vi)', 37, 18), P2('(vii)', 1913, 900), P2('(viii)', 2813, 900), P2('(ix)', 21623, 9999)), ['Move the decimal point so that the block starts right after it.', 'Then move it by one more block, and subtract.']],
  [parts(choice('(i) 0.532 lies between', ['0.52 and 0.53', '0.53 and 0.54', '0.54 and 0.55'], 1, 'Look at the first two digits.'), P2('(ii) As a fraction:', 52, 45), text('Divide the part from 1 to 2 into 45 equal parts. It is mark number', ratIs(7))), ['(ii) 100x = 115.555… and 10x = 11.555…']],
  [parts(text('Six numbers:', between([3, 1], [4, 1], 6), LIST)), ['3 = 21/7 and 4 = 28/7']],
  [parts(text('Five numbers:', between([2, 5], [3, 5], 5), LIST)), ['Use the denominator 30, or decimals: 0.4 and 0.6']],
  [parts(text('Five numbers:', between([1, 6], [2, 5], 5), LIST)), ['Use the denominator 30.']],
  [parts(text('x =', ratIs(2))), ['5x/15 + 3x/15']],
  [parts(choice('ab is', ['positive', 'negative', 'sometimes positive, sometimes negative'], 1, 'Multiply the equation by b.'), text('ab is always', ratIs(-1))), ['Multiply the equation by b.']],
  [parts(yesNo('Can p be divisible by 2 and by 5?', false, 'Then p would end in 0.'), yesNo('Must the lowest denominator be divisible by 2⁴ or 5⁴?', true, 'Which factors can be cancelled?'), P2('Example: 0.0016 in lowest terms', 1, 625)), ['The last digit of p is not 0.']],
  [parts(choice('18/125', TERM, 0, '125 = 5 × 5 × 5'), text('Number of decimal places:', ratIs(3))), ['Multiply by 8/8.']],
  [parts(text('Number of decimal places:', ratIs(3))), ['How do you get a power of 10 from 2 × 2 × 2 × 5?']],
  [parts(text('How many integers lie strictly between 21 and 30?', ratIs(8)), text('Five numbers between 7/12 and 5/6:', between([7, 12], [5, 6], 5), LIST), text('How many integers lie strictly between 14 and 20?', ratIs(5)), yesNo('Must the difference be more than n + 1?', false, 'Look at 14 and 20 with n = 5.')), ['7/12 = 21/36 and 5/6 = 30/36']],
  [parts(choice('(x + y + z)² =', ['x² + y² + z²', 'x² + y² + z² + 2(xy + yz + zx)', 'x² + y² + z² + xy + yz + zx'], 1, 'Each mixed product appears twice.'), text('So x² + y² + z² =', ratIs(0)), yesNo('Can one of the squares be positive?', false, 'Then another one would have to be negative.')), ['Square the first equation.']],
  [parts(choice('Add a to both sides of a < b:', ['2a < a + b', '2a < 2b', 'a + b < 2b'], 0, 'a + a < a + b'), choice('Add b to both sides of a < b:', ['2a < a + b', '2a < 2b', 'a + b < 2b'], 2, 'a + b < b + b'), yesNo('Is the statement true for a = b?', false, 'What is the average of 3 and 3?')), ['Then divide by 2.']],
  [parts(text('First triangle:', rootIs(2), RT), text('Second triangle:', rootIs(3), RT), text('Third triangle:', rootIs(4), RT), text('Number of triangles:', ratIs(10)), text('Last triangle:', rootIs(11), RT)), ['Each hypotenuse is a side of the next triangle.']],
])
