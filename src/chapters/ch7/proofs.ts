import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw
const DEF = 'Definition: favourable outcomes ÷ all outcomes'
const EQ = 'All outcomes are equally likely'

export const between: Proof[] = [
  {
    given: 'An experiment has n equally likely outcomes. An event E consists of f of them.',
    prove: r`$0 \le P(E) \le 1$`,
    rows: [
      [r`$0 \le f \le n$`, 'We count f outcomes among n outcomes. A number of things is never negative'],
      [r`$\frac{0}{n} \le \frac{f}{n} \le \frac{n}{n}$`, 'Divide by the positive number n'],
      [r`$0 \le P(E) \le 1$`, DEF],
      ['P(E) = 0 exactly when f = 0, and P(E) = 1 exactly when f = n', 'Impossible: no outcome fits. Certain: every outcome fits'],
    ],
  },
  {
    given: 'In n trials, an event E occurred k times.',
    prove: 'The experimental probability also lies between 0 and 1.',
    rows: [
      [r`$0 \le k \le n$`, 'E occurs at most once in each trial'],
      [r`$0 \le \frac{k}{n} \le 1$`, 'Divide by n'],
    ],
  },
]
export const complement: Proof[] = [
  {
    given: 'n equally likely outcomes, and f of them belong to the event E.',
    prove: 'P(not E) = 1 − P(E)',
    rows: [
      ['n − f outcomes do not belong to E', 'Each outcome belongs to E, or it does not'],
      [r`$P(\text{not } E) = \frac{n - f}{n} = \frac{n}{n} - \frac{f}{n}$`, DEF],
      ['P(not E) = 1 − P(E)', 'n ÷ n = 1'],
    ],
  },
]
export const addition: Proof[] = [
  {
    given: 'n equally likely outcomes. A has f outcomes, B has g outcomes, and no outcome belongs to both.',
    prove: 'P(A or B) = P(A) + P(B)',
    rows: [
      ['“A or B” has f + g outcomes', 'No outcome is counted two times'],
      [r`$P(A \text{ or } B) = \frac{f + g}{n} = \frac{f}{n} + \frac{g}{n}$`, DEF],
      ['= P(A) + P(B)', 'The same definition again'],
    ],
  },
]
export const branches: Proof[] = [
  {
    given: 'The first step has n equally likely outcomes. After each of them, the second step has m equally likely outcomes. The event A is described by f outcomes of the first step. After each of these, g outcomes of the second step belong to B.',
    prove: r`P(first A, then B) = $\frac{f}{n} \times \frac{g}{m}$`,
    rows: [
      ['There are n × m pairs (first outcome, second outcome)', 'Each of the n outcomes is followed by m outcomes'],
      ['All pairs are equally likely', 'In each step, no outcome is preferred'],
      ['f × g pairs are favourable', 'Each of the f outcomes is followed by g good outcomes'],
      [r`$P = \frac{f \times g}{n \times m} = \frac{f}{n} \times \frac{g}{m}$`, DEF],
      ['This also works when nothing is put back. Then m = n − 1, and g may depend on the first draw', 'We only used: after each first outcome there are m second outcomes'],
    ],
  },
]
export const gambler: Proof[] = [
  {
    given: 'A fair coin is tossed k + 1 times. The first k tosses were all heads.',
    prove: r`The probability of tails in the next toss is $\frac{1}{2}$.`,
    rows: [
      ['All lists of k + 1 letters H and T are equally likely', 'In each toss, H and T have the same chance'],
      ['Only two lists begin with k heads: HH…HH and HH…HT', 'Only the last letter is free'],
      ['These two lists are equally likely, and one of them ends with T', 'Row 1'],
      [r`So the probability is $\frac{1}{2}$, for every k`, DEF],
    ],
  },
]
export const fours: Proof[] = [
  {
    given: 'A fair die shows 4 in each of the first 8 rolls.',
    prove: r`The probability of a 4 in the 9th roll is $\frac{1}{6}$.`,
    rows: [
      ['All lists of 9 numbers from 1 to 6 are equally likely', 'The die is fair'],
      ['Six lists begin with eight 4s', 'The last number is 1, 2, 3, 4, 5 or 6'],
      [r`One of these six ends with 4. So $P = \frac{1}{6} \approx 0.167$`, DEF],
    ],
  },
]
export const largeNumbers: Proof[] = [
  {
    given: 'A fair coin is tossed n times. All lists of H and T are equally likely. Let D be (number of heads) − (number of tails), and let M be the mean of D² over all these lists.',
    prove: 'M = n',
    rows: [
      ['Without any toss, D = 0. So the mean of D² is 0', 'n = 0'],
      ['One more toss changes D to D + 1 or to D − 1. Each list gets both continuations', 'Heads adds 1, tails subtracts 1'],
      [r`The mean of the two new squares is $\frac{(D+1)^2 + (D-1)^2}{2} = D^2 + 1$`, r`$(D+1)^2 + (D-1)^2 = 2D^2 + 2$`],
      ['So the mean of D² grows by exactly 1 with each toss', 'This is true for each list, so also for the mean'],
      ['After n tosses it is n', 'Start at 0, and add 1 n times'],
    ],
  },
  {
    given: 'The same coin, and a small positive number e, for example e = 0.01. Call a list “bad” if its relative frequency of heads differs from ½ by e or more.',
    prove: r`At most the fraction $\frac{1}{4ne^2}$ of all lists is bad. This comes as close to 0 as you like.`,
    rows: [
      [r`Let h be the number of heads. Then $h = \frac{n + D}{2}$, so $\frac{h}{n} - \frac{1}{2} = \frac{D}{2n}$`, 'heads + tails = n, and heads − tails = D'],
      [r`For a bad list, $D^2 \ge 4n^2e^2$`, r`$\frac{D}{2n}$ is at least e, or at most −e. Multiply by 2n, and square`],
      [r`Let b be the fraction of bad lists. Then the mean of D² is at least $b \times 4n^2e^2$`, 'The other lists have D² ≥ 0'],
      [r`So $b \times 4n^2e^2 \le n$, and $b \le \frac{1}{4ne^2}$`, 'The mean is n (first proof). Divide'],
      [r`Keep e fixed, and let n grow. Then $\frac{1}{4ne^2}$ comes as close to 0 as you like`, 'The denominator becomes larger and larger'],
    ],
  },
]
export const pairApple: Proof[] = [
  {
    given: 'Basket A has the fruits a, o₁, o₂ (one apple, two oranges). Basket B has b and m (banana, mango).',
    prove: r`P(apple and banana) = $\frac{1}{6}$`,
    rows: [
      ['There are 3 × 2 = 6 pairs: ab, am, o₁b, o₁m, o₂b, o₂m', 'Each fruit of A with each fruit of B'],
      ['They are equally likely', 'We pick at random from each basket'],
      [r`Only ab is favourable. So $P = \frac{1}{6}$`, DEF],
    ],
  },
]
export const sameColour: Proof[] = [
  {
    given: '3 red, 4 black and 2 green pens. You pick one and put it back. Then your friend picks one.',
    prove: r`P(same colour) = $\frac{29}{81}$`,
    rows: [
      ['There are 9 × 9 = 81 equally likely pairs of pens', 'The pen was put back, so your friend also has 9 pens'],
      ['3 × 3 = 9 pairs are red–red, 4 × 4 = 16 are black–black, 2 × 2 = 4 are green–green', 'Count each colour alone'],
      [r`$P = \frac{9 + 16 + 4}{81} = \frac{29}{81}$`, DEF],
    ],
  },
]
export const secondDraw: Proof[] = [
  {
    given: 'A bag has R red balls and B blue balls, n = R + B. Two balls are drawn, and nothing is put back.',
    prove: r`The second ball is red with the probability $\frac{R}{n}$, the same as for the first ball.`,
    rows: [
      ['There are n(n − 1) equally likely pairs', 'n balls for the first place, n − 1 for the second'],
      ['R(R − 1) pairs are red–red, and B × R pairs are blue–red', 'The second ball is red in both cases'],
      [r`$P = \frac{R(R - 1) + BR}{n(n - 1)} = \frac{R(R + B - 1)}{n(n - 1)}$`, 'Take out the factor R'],
      [r`$P = \frac{R(n - 1)}{n(n - 1)} = \frac{R}{n}$`, 'R + B = n. Cancel n − 1'],
    ],
  },
]
export const diceSum: Proof[] = [
  {
    given: 'Two fair dice, and the sum of their numbers.',
    prove: r`P(sum is a prime number greater than 5) = $\frac{2}{9}$`,
    rows: [
      ['There are 6 × 6 = 36 equally likely pairs', 'Each number of the first die with each number of the second die'],
      ['The sum lies between 2 and 12. The prime numbers greater than 5 in this range are 7 and 11', '6, 8, 10, 12 are even, and 9 = 3 × 3'],
      ['Sum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Sum 11: (5,6), (6,5)', 'List all pairs'],
      [r`$P = \frac{6 + 2}{36} = \frac{2}{9}$`, DEF],
    ],
  },
]
export const colours: Proof[] = [
  {
    given: '4 red, 3 green and 2 blue balls. Two balls are drawn without replacement.',
    prove: r`P(different colours) = $\frac{13}{18}$`,
    rows: [
      ['There are 9 × 8 = 72 equally likely ordered pairs', '9 balls for the first draw, 8 for the second'],
      ['4 × 3 + 3 × 2 + 2 × 1 = 20 pairs have the same colour', 'After one red ball, 3 red balls are left, and so on'],
      ['72 − 20 = 52 pairs have different colours', 'All other pairs'],
      [r`$P = \frac{52}{72} = \frac{13}{18}$`, 'Divide both by 4'],
    ],
  },
]
export const fourDigits: Proof[] = [
  {
    given: 'Four-digit numbers with the digits 1, 2, 3, 4, each used once. All of them are equally likely.',
    prove: r`P(even) = $\frac{1}{2}$`,
    rows: [
      ['There are 4 × 3 × 2 × 1 = 24 numbers', '4 choices for the first digit, then 3, then 2, then 1'],
      ['A number is even exactly when its last digit is 2 or 4', 'Rule for even numbers'],
      ['There are 2 × 3 × 2 × 1 = 12 even numbers', 'First choose the last digit (2 ways), then the other three'],
      [r`$P = \frac{12}{24} = \frac{1}{2}$`, DEF],
    ],
  },
]
export const guessing: Proof[] = [
  {
    given: '3 questions with 4 options each. The student guesses, so all answer sheets are equally likely.',
    prove: r`P(exactly 2 correct) = $\frac{9}{64}$`,
    rows: [
      ['There are 4 × 4 × 4 = 64 answer sheets', '4 options for each question'],
      ['There are 3 ways to choose the one wrong question', 'Question 1, 2 or 3'],
      ['For the wrong question there are 3 wrong options. For the two others there is 1 correct option each', '4 − 1 = 3'],
      [r`So 3 × 3 = 9 sheets are favourable, and $P = \frac{9}{64}$`, DEF],
    ],
  },
]
export const circle: Proof[] = [
  {
    given: 'A rectangle with the sides 3 m and 2 m, and inside it a circle with the diameter 1 m. A very small drop lands at random in the rectangle. “At random” means: for regions of equal area, the chance is equal.',
    prove: r`P(in the circle) = $\frac{\pi}{24} \approx 0.13$`,
    rows: [
      ['The probability of a region is area of the region ÷ area of the rectangle', 'Cut the rectangle into many tiny squares of equal area. They are equally likely. Count those in the region'],
      ['The rectangle has the area 3 × 2 = 6 m²', 'Length × width'],
      [r`The circle has the area $\pi \times \left(\frac{1}{2}\right)^2 = \frac{\pi}{4}$ m²`, 'The radius is half of the diameter (Chapter 6)'],
      [r`$P = \frac{\pi}{4} \div 6 = \frac{\pi}{24} \approx 0.13$`, 'Divide'],
    ],
  },
]
export const unequal: Proof[] = [
  {
    given: 'Three fair coins are tossed. X is the number of heads.',
    prove: r`0, 1, 2 and 3 heads have the probabilities $\frac{1}{8}$, $\frac{3}{8}$, $\frac{3}{8}$, $\frac{1}{8}$.`,
    rows: [
      ['There are 2 × 2 × 2 = 8 equally likely lists', EQ],
      ['X = 0: TTT. X = 3: HHH', 'One list each'],
      ['X = 1: HTT, THT, TTH. X = 2: HHT, HTH, THH', 'Three lists each'],
      [r`The probabilities are $\frac{1}{8}, \frac{3}{8}, \frac{3}{8}, \frac{1}{8}$. Their sum is 1`, '1 + 3 + 3 + 1 = 8'],
    ],
  },
]
