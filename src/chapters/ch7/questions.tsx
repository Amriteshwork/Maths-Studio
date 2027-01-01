import { build, choice, parts, text, yesNo } from '../../components/parts'
import { wordIs } from '../ch3/checks'
import { numIs } from '../../lib/checkers'
import { outcomesAre, prob } from './checks'
import { ids } from './ids'
import * as S from './solutionData'

const P = (label: string, p: number, q = 1) => text(label, prob(p, q), 'like 3/8, 0.375 or 37.5%')
const N = (label: string, v: number) => text(label, numIs(v, 0.001))
const SCALE = ['impossible', 'less likely', 'even chance', 'more likely', 'certain']

export const ex71 = build(S.ex71, ids.ex71, [
  [parts(choice('(i) The next Monday will come after Sunday.', SCALE, 4, 'It is always like this.'), choice('(ii) It will snow in Mumbai in July.', SCALE, 0, 'July in Mumbai is hot. Snow needs air near 0 °C.'), choice('(iii) An elephant will walk through your classroom today.', SCALE, 1, 'Very unlikely. But elephants exist, so it is not strictly impossible.'), choice('(iv) You will greet at least one friend at school tomorrow.', SCALE, 3, 'You do it on almost every school day. But you could be ill.')), ['Can it happen at all? Must it happen?']],
])

export const ex72 = build(S.ex72, ids.ex72, [
  [parts(P('(i) Probability that a sweet from the sample is green:', 8, 30), N('(ii) Yellow sweets in the large bag, about:', 140)), ['(i) How many of the 30 sweets are green?', '(ii) The bag is 20 times as large as the sample.']],
  [parts(P('(i) Probability of the Arts Club:', 11, 40), N('(ii) Students in the school who prefer the Sports Club, about:', 180)), ['800 ÷ 40 = 20']],
  [parts(P('Example: 9 heads in 20 tosses. The experimental probability of heads is', 9, 20), P('(iv) You toss the fair coin once more. The probability of tails is', 1, 2)), ['First do your own 20 tosses. The lesson “Experimental probability” has a tally for them.', 'Does the coin know what happened before?']],
  [parts(P('Example: in 100 tosses, the cup landed on its side 65 times. The experimental probability of “side” is', 65, 100), yesNo('There are 3 positions. Is each probability ⅓?', false, 'The three positions are not equally likely.')), ['Do the experiment with a real cup, and use the tally in the lesson.', 'Number of times ÷ number of trials']],
  [parts(P('P(even number) =', 1, 2)), ['Which even numbers are on the die?']],
  [parts(P('(i) Experimental probability of a 3:', 3, 12), P('(ii) Theoretical probability of a 3:', 1, 6), choice('(iii) With 6000 rolls, we expect about', ['600 threes', '1000 threes', '1500 threes'], 1, '6000 ÷ 6')), ['(i) Use the data. (ii) Use the die.']],
])

export const ex73 = build(S.ex73, ids.ex73, [
  [parts(N('n(S) =', 6)), ['How many faces does the die have?']],
  [parts(N('(i) Die and coin together: n(S) =', 12), text('(ii) Integers from −5 to +5, with both ends. S =', outcomesAre(['-5', '-4', '-3', '-2', '-1', '0', '1', '2', '3', '4', '5']), '−5, −4, …'), choice('(iii) The colours green and red in the box are', ['equally likely', 'not equally likely'], 1, 'There are more red balls than green balls.')), ['(i) Each number goes with H and with T.', '(ii) Do not forget 0.']],
  [parts(N('(i) Number of combinations:', 6), choice('(ii) The event “Samosa” has', ['1 outcome', '2 outcomes', '3 outcomes'], 1, 'Samosa with Chai, and Samosa with Lassi')), ['Make a table with 3 rows and 2 columns.']],
])

export const ex74 = build(S.ex74, ids.ex74, [
  [parts(P('The branch “apple” has the probability', 1, 3), N('(ii) Number of pairs in the sample space:', 4), P('(iii) P(apple and banana) =', 1, 6)), ['There are 3 fruits in basket A.', 'Multiply along the path.']],
  [parts(N('(i) Number of pairs of colours:', 9), P('P(both red) =', 9, 81), P('(ii) P(same colour) =', 29, 81)), ['The pen is put back. So both have 9 pens.', 'Add red–red, black–black and green–green.']],
])

export const exEnd = build(S.exEnd, ids.end, [
  [parts(P('(i) Probability of an impossible event:', 0), text('(ii) The set of all possible outcomes is called the', wordIs('samplespace', 'It has two words. Read the first lines of lesson 7.3.'), 'two words'), P('(iii) Probability of a certain event:', 1), P('(iv) Probability of heads with a fair coin:', 1, 2)), ['Look at the two ends of the probability scale.']],
  [parts(choice('Which word is missing?', ['frequency', 'relative frequency'], 1, '15 is the frequency. A fraction of the whole is the relative frequency.'), P('Its value:', 15, 50)), ['A part of the whole: 15 of 50']],
  [parts(yesNo('(i) A car starts or does not start. Equally likely?', false, 'A good car starts almost always.'), yesNo('(ii) A fair coin. Equally likely?', true, 'This is what “fair” means.'), yesNo('(iii) A fair die. Equally likely?', true, 'All six faces have the same chance.'), yesNo('(iv) The colour of a marble: 3 red, 7 blue. Equally likely?', false, 'Red 3/10, blue 7/10. Only the single marbles are equally likely.'), choice('(v) A baby is a boy or a girl.', ['approximately equally likely', 'far from equally likely'], 0, 'About 51 of 100 babies are boys.')), ['Is there a reason why one outcome should come more often?']],
  [parts(P('(i) Two coins. P(at least one head) =', 3, 4), P('(ii) Cards 1 to 10. P(even) =', 1, 2), P('(iii) A die. P(greater than 4) =', 1, 3), P('(iv) 3 red, 2 blue, 1 green. P(not red) =', 1, 2), P('(v) Three coins. P(exactly two heads) =', 3, 8)), ['(i) Only TT has no head.', '(iii) 4 is not greater than 4.', '(v) Three coins have 2 × 2 × 2 outcomes.']],
  [parts(P('P(strawberry) =', 1, 3)), ['How many candies are in the bag?']],
  [parts(N('Number of outfits:', 6)), ['Draw a table with 2 rows and 3 columns.']],
  [parts(P('(i) Less than 4000 km:', 20, 1000), P('(ii) Between 4000 and 14000 km:', 535, 1000), P('(iii) More than 14000 km:', 445, 1000)), ['(ii) Two columns belong together.']],
  [parts(P('(i) P(P, E or C) =', 4, 5), P('(ii) P(not E) =', 3, 5)), ['There are two cards with E.']],
  [parts(P('(i) P(8) =', 1, 8), P('(ii) P(odd number) =', 1, 2), P('(iii) P(greater than 2) =', 3, 4), P('(iv) P(less than 9) =', 1), P('(v) P(multiple of 3) =', 1, 4)), ['There are 8 equally likely numbers.']],
  [parts(P('(i) P(first red, then blue) =', 5, 18), P('(ii) P(two blue balls) =', 5, 18)), ['One ball is laid aside. How many are left?', 'Multiply along the path.']],
  [parts(choice('Which event has the probability 0?', ['The sum is 2.', 'The sum is 1.', 'Both dice show 6.'], 1, 'The smallest sum is 1 + 1 = 2.'), choice('Which event has the probability 1?', ['The sum is at most 12.', 'The sum is 7.', 'The sum is at least 3.'], 0, 'The largest sum is 6 + 6 = 12. The sum 2 is possible, too.')), ['Which sums are possible?']],
  [parts(P('(i) P(sum is a prime number greater than 5) =', 2, 9), P('(ii) P(different colours) =', 13, 18), P('(iii) P(first coin H, and exactly two heads) =', 1, 4), P('(iv) P(even number) =', 1, 2), P('(v) P(exactly 2 correct) =', 9, 64)), ['(i) Only the sums 7 and 11 fit.', '(ii) First find the probability of the same colour.', '(iv) Look at the last digit.', '(v) Which question is wrong? There are 3 possibilities.']],
  [parts(N('(iii) Size of the sample space in (i), with replacement:', 16), N('(iii) Size of the sample space in (ii), without replacement:', 12), choice('Which outcome belongs only to (i)?', ['12', '33', '41'], 1, 'The ball 3 can come again only if it is put back.')), ['How many branches follow after the first ball?']],
  [parts(text('S =', outcomesAre(['H', 'T'].flatMap((c) => [1, 2, 3, 4, 5, 6].map((n) => c + n)), true), 'H1, H2, …')), ['There are 2 × 6 outcomes.', 'Type them with commas: H1, H2, …']],
  [parts(choice('The sample space is', ['{1, 2, 3}', '{0, 1, 2}', '{0, 1, 2, 3, 4}', '{0, 1, 2, 3}'], 3, 'From no heads to three heads'), yesNo('Are its outcomes equally likely?', false, 'One head comes in three ways, but no heads only in one way.')), ['What is the smallest possible number of heads? And the largest?']],
  [parts(text('Area of the rectangle in m²:', numIs(6, 0.001)), P('P(inside the circle) =', Math.PI / 24)), ['Compare the area of the circle with the area of the rectangle.', 'The radius is 0.5 m.', 'Type a decimal with two or three places.']],
])
