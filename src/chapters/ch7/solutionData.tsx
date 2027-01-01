import type { ReactNode } from 'react'
import { Table } from '../../components/Table'
import type { Solution, SolutionSet, Step } from '../../components/WorkedSolutions'
import { draws, oneEach } from '../../lib/chance'
import * as F from './figures'
import { gaps } from './gaps'
import * as P from './proofs'

const r = String.raw
const s = (t: string, why?: string, fig?: ReactNode): Step => ({ t, why, fig })
const coins3 = ['HHH', 'HHT', 'HTH', 'HTT', 'THH', 'THT', 'TTH', 'TTT']

/* ---------------- Exercise Set 7.1 ---------------- */
export const ex71: Solution[] = [
  {
    id: '71-1',
    label: 'Question 1',
    q: ['Rank the following events on a scale from 0 (Impossible) to 1 (Certain). Label each event: Impossible, less likely, equally likely (even chance), more likely, certain. Give reasons.', '(i) The next Monday will come after Sunday. (ii) It will snow in Mumbai in July. (iii) An elephant will walk through your classroom today. (iv) You will greet at least one friend at school tomorrow.'],
    idea: 'Ask for each event: can it happen? Must it happen?',
    steps: [s('(i) **Certain**, 1. Monday always follows Sunday.'), s('(ii) **Impossible**, 0 (or extremely close to 0). In July, Mumbai has about 27 °C. Snow needs air near 0 °C.'), s('(iii) **Less likely**, very close to 0. Elephants exist, and one could escape. So it is not strictly impossible. If your classroom is on the second floor, you may say: impossible.'), s('(iv) **More likely**, close to 1. But you may be ill, or tomorrow may be a holiday.'), s('Order: (ii), (iii), (iv), (i)', 'These are subjective probabilities. What counts is a good reason.', <F.ChanceScale marks={[{ p: 0, label: '(ii)', color: F.RED }, { p: 0.03, label: '(iii)', color: F.ORANGE, row: 1 }, { p: 0.95, label: '(iv)', color: F.BLUE, row: 1 }, { p: 1, label: '(i)', color: F.GREEN }]} />)],
    answer: '(i) certain (ii) impossible (iii) less likely, almost impossible (iv) more likely',
  },
]

/* ---------------- Exercise Set 7.2 ---------------- */
export const ex72: Solution[] = [
  {
    id: '72-1',
    label: 'Question 1',
    q: ['A teacher mixes a large bag of sweets of different colours and randomly selects a sample of 30 sweets: 10 red, 8 green, 7 yellow, 5 blue.', '(i) Calculate the probability that a randomly picked sweet from the sample is green.', '(ii) If there are 600 sweets in total in the large bag, estimate how many are likely to be yellow, based on the sample results.'],
    idea: 'The sample is a small picture of the whole bag.',
    steps: [s(r`(i) 8 of 30 sweets are green: $\frac{8}{30} = \frac{4}{15} \approx 0.267$`, undefined, <F.FreqBars names={['red', 'green', 'yellow', 'blue']} counts={[10, 8, 7, 5]} colors={[F.RED, F.GREEN, '#eab308', F.BLUE]} />), s(r`(ii) The relative frequency of yellow is $\frac{7}{30}$. So we expect $\frac{7}{30} \times 600 = 140$ yellow sweets.`, 'The bag is 20 times as large as the sample: 20 × 7 = 140')],
    answer: r`(i) $\frac{4}{15} \approx 0.267$ (ii) about 140`,
  },
  {
    id: '72-2',
    label: 'Question 2',
    q: ['A random sample of 40 students is asked about their favourite club: 14 Science Club, 11 Arts Club, 9 Sports Club, 6 Debate Club. Assume there are 800 students in the whole school.', '(i) What is the probability that a randomly chosen student from the sample prefers the Arts Club?', '(ii) Using the sample results, estimate how many students in the whole school are likely to prefer the Sports Club.'],
    idea: 'relative frequency × size of the school',
    steps: [s(r`(i) $\frac{11}{40} = 0.275$`), s(r`(ii) $\frac{9}{40} \times 800 = 180$`, '800 ÷ 40 = 20, and 20 × 9 = 180')],
    answer: '(i) 11/40 = 0.275 = 27.5% (ii) about 180 students',
    check: '14 + 11 + 9 + 6 = 40',
  },
  {
    id: '72-3',
    label: 'Question 3',
    q: ['Toss a coin 20 times and record the result each time (heads or tails).', '(i) How many times did you get heads? (ii) How many times did you get tails? (iii) Calculate the experimental probability of getting heads. (iv) If you toss the coin once more, what is the probability of getting tails?'],
    idea: 'Parts (i) to (iii) depend on your tosses. Part (iv) does not.',
    steps: [s('(i), (ii) This is one possible result: HTTHH TTTHT HTHHT THTTH. There are 9 heads and 11 tails. Your numbers will be different, but their sum is 20.'), s(r`(iii) With this example: $\frac{9}{20} = 0.45$`), s(r`(iv) $\frac{1}{2}$, if the coin is fair. The coin does not know what happened before.`, 'To say “more tails now, because there were many heads” is the Gambler’s Fallacy.')],
    answer: '(i)–(iii) your own data; heads ÷ 20 (iv) ½',
  },
  {
    id: '72-4',
    label: 'Question 4',
    q: ['Toss a paper cup into the air 100 times. After each toss record whether the cup lands on its bottom, upside down on its top or on its side. Assign probabilities to the outcomes by using experimental probability.'],
    fig: <F.Cups />,
    idea: 'There is no theory for a cup. We have to try.',
    steps: [s('You must do this experiment yourself. Here is an invented example: bottom 12 times, top 23 times, side 65 times.'), s('Divide by 100: P(bottom) ≈ 0.12, P(top) ≈ 0.23, P(side) ≈ 0.65', undefined, <F.FreqBars names={['bottom', 'top', 'side']} counts={[12, 23, 65]} colors={[F.BLUE, F.ORANGE, F.GREEN]} />), s('The three numbers add up to 1. Another cup gives other numbers.'), s('There are 3 outcomes, but the probabilities are not ⅓ each. The cup is not symmetrical like a coin or a die.')],
    answer: 'number of times ÷ 100, for each position',
    check: '0.12 + 0.23 + 0.65 = 1',
  },
  {
    id: '72-5',
    label: 'Question 5',
    q: ['What is the probability of getting an even number when rolling a fair 6-sided die?'],
    idea: 'Count the even numbers from 1 to 6.',
    steps: [s('Favourable: 2, 4, 6. These are 3 of 6 equally likely outcomes.', undefined, <F.Dice on={[2, 4, 6]} />), s(r`$P(\text{even}) = \frac{3}{6} = \frac{1}{2}$`)],
    answer: '½ = 50%',
  },
  {
    id: '72-6',
    label: 'Question 6',
    q: ['Suppose you roll a 6-sided die 12 times and get a ‘3’ three times.', '(i) What is the experimental probability of rolling a ‘3’? (ii) What is the theoretical probability of rolling a ‘3’?', '(iii) Why might these probabilities be different? What would you expect to happen if you roll the die 60, 600, or 6000 times?'],
    idea: 'Experimental: look at the data. Theoretical: look at the die.',
    steps: [s(r`(i) $\frac{3}{12} = \frac{1}{4} = 0.25$`), s(r`(ii) $\frac{1}{6} \approx 0.167$`), s('(iii) 12 rolls are few. We expect 2 threes, but 1, 3 or 4 threes are quite normal, just by chance.'), s('With 60 rolls we expect about 10 threes, with 600 about 100, and with 6000 about 1000. The relative frequency usually comes closer and closer to 0.167. This is the Law of Large Numbers.'), s('If after 6000 rolls the relative frequency is still 0.25, the die is almost surely not fair.')],
    answer: '(i) ¼ (ii) ⅙ (iii) chance has a large effect on few trials; with many trials the two numbers come closer',
  },
]

/* ---------------- Exercise Set 7.3 ---------------- */
export const ex73: Solution[] = [
  {
    id: '73-1',
    label: 'Question 1',
    q: ['When a single 6-sided die is rolled, what is the total number of possible outcomes in the sample space?'],
    idea: 'List them.',
    steps: [s('S = {1, 2, 3, 4, 5, 6}', undefined, <F.Dice />), s('n(S) = 6')],
    answer: '6',
  },
  {
    id: '73-2',
    label: 'Question 2',
    q: ['For the following experiments write down the sample space S.', '(i) Rolling a die and tossing a coin together. (ii) Choosing a random integer between −5 and +5. (iii) A box containing 5 green and 7 red balls. One ball is drawn at random.'],
    idea: 'Go through the possibilities in a fixed order. Then you forget nothing.',
    steps: [s('(i) S = {1H, 2H, 3H, 4H, 5H, 6H, 1T, 2T, 3T, 4T, 5T, 6T}, n(S) = 6 × 2 = 12', undefined, <F.Cards items={[1, 2, 3, 4, 5, 6].map((n) => n + 'H').concat([1, 2, 3, 4, 5, 6].map((n) => n + 'T'))} />), s('(ii) S = {−5, −4, −3, −2, −1, 0, 1, 2, 3, 4, 5}, n(S) = 11', 'This is with both ends. Strictly between −5 and +5 there are only 9 integers: −4 to 4. The question is not clear here.'), s('(iii) If we only look at the colour: S = {green, red}, n(S) = 2. These two are **not** equally likely.'), s('To calculate probabilities, number the balls: S = {G1, …, G5, R1, …, R7}, n(S) = 12. These are equally likely. So P(green) = 5/12.')],
    answer: '(i) 12 outcomes (ii) 11 integers from −5 to 5 (or 9 without the ends) (iii) {green, red}',
  },
  {
    id: '73-3',
    label: 'Question 3',
    q: ['In a village fair, there are 3 popular snacks: Samosa, Pakora, and Bhaji. For drinks, villagers can choose either Chai or Lassi.', '(i) List the sample space of all possible snack and drink combinations. (ii) List the event ‘Selecting Samosa as a snack.’'],
    idea: 'Each snack goes with each drink.',
    steps: [s('(i) 3 × 2 = 6 combinations:', undefined, <Table head={['', 'Chai', 'Lassi']} rows={[['Samosa', 'Samosa, Chai', 'Samosa, Lassi'], ['Pakora', 'Pakora, Chai', 'Pakora, Lassi'], ['Bhaji', 'Bhaji, Chai', 'Bhaji, Lassi']]} />), s('(ii) The first row of the table: E = {(Samosa, Chai), (Samosa, Lassi)}')],
    answer: '(i) 6 combinations (ii) {(Samosa, Chai), (Samosa, Lassi)}',
  },
]

/* ---------------- Exercise Set 7.4 ---------------- */
export const ex74: Solution[] = [
  {
    id: '74-1',
    label: 'Question 1',
    q: ['There are two fruit baskets A and B. Basket A has one apple and two oranges. Basket B has one banana and one mango. You randomly pick one fruit from each basket.', '(i) Draw a tree diagram showing all possible pairs of fruits. (ii) List the sample space. (iii) What is the probability of picking one apple and one banana?'],
    idea: 'There are two oranges. So “orange” is two times as likely as “apple”.',
    steps: [s('(i)', undefined, <F.Tree tree={oneEach({ apple: 1, orange: 2 }, { banana: 1, mango: 1 })} heads={['basket A', 'basket B']} on={(n) => n[0] === 'apple' && n[1] === 'banana'} />), s('(ii) S = {(apple, banana), (apple, mango), (orange, banana), (orange, mango)}'), s(r`(iii) Multiply along the path: $\frac{1}{3} \times \frac{1}{2} = \frac{1}{6}$`), s('Be careful: the sample space has 4 pairs, but the answer is not ¼. The pairs with an orange are more likely.')],
    answer: r`(iii) $\frac{1}{6} \approx 0.167$`,
    check: '1/6 + 1/6 + 1/3 + 1/3 = 1',
    proofs: P.pairApple,
  },
  {
    id: '74-2',
    label: 'Question 2',
    q: ['You have a box containing 3 red pens, 4 black pens and 2 green pens. You pick a pen (without looking) from the box and put it back. Then your friend does the same.', '(i) What are the possible outcomes of the pen colours? Can you draw a tree diagram? (ii) Can you use the tree diagram to guess the probability that both of you pick pens of the same colour?'],
    idea: 'Three paths have the same colour two times. Add them.',
    steps: [s('(i) 3 × 3 = 9 pairs of colours. The pen is put back, so the numbers for your friend are the same.', undefined, <F.Tree tree={draws({ red: 3, black: 4, green: 2 }, 2, true)} heads={['you', 'friend']} on={(n) => n[0] === n[1]} />), s(r`(ii) red–red: $\frac{3}{9} \times \frac{3}{9} = \frac{9}{81}$, black–black: $\frac{4}{9} \times \frac{4}{9} = \frac{16}{81}$, green–green: $\frac{2}{9} \times \frac{2}{9} = \frac{4}{81}$`), s(r`Together: $\frac{9 + 16 + 4}{81} = \frac{29}{81} \approx 0.358$`, 'It is not 3/9. The 9 paths are not equally likely.')],
    answer: r`(ii) $\frac{29}{81} \approx 0.358$`,
    proofs: P.sameColour,
  },
]

/* ---------------- End of chapter ---------------- */
const different = (n: string[]) => n[0] !== n[1]
export const exEnd: Solution[] = [
  {
    id: 'e-1',
    label: 'Question 1',
    q: ['Fill in the blanks.', '(i) The probability of an impossible event is ___. (ii) The set of all possible outcomes of a random experiment is called the ___. (iii) The probability of an event that is certain to happen is ___. (iv) Tossing a fair coin has a probability of ___ for getting heads.'],
    idea: 'Think of the probability scale.',
    steps: [s('(i) 0'), s('(ii) sample space'), s('(iii) 1'), s('(iv) ½ = 0.5', 'One of two equally likely outcomes')],
    answer: '(i) 0 (ii) sample space (iii) 1 (iv) ½',
    proofs: P.between,
  },
  {
    id: 'e-2',
    label: 'Question 2',
    q: ['In a survey of 50 students, 15 students said they liked football. The number of students who like football is 15, and the ___ (frequency/relative frequency) is ___ (fill in the fraction or decimal).'],
    idea: 'Frequency is a number of students. Relative frequency is a part of the whole.',
    steps: [s(r`The frequency is 15. The relative frequency is $\frac{15}{50} = \frac{3}{10} = 0.3$`)],
    answer: 'relative frequency; 15/50 = 0.3',
  },
  {
    id: 'e-3',
    label: 'Question 3',
    q: ['Which of the following experiments have equally likely outcomes? Explain.', '(i) A driver attempts to start a car. The car starts or does not start. (ii) Tossing a fair coin once. (iii) Rolling a fair 6-sided die. (iv) Choosing a marble randomly from a bag that contains 3 red marbles and 7 blue marbles. (v) A baby is born. It is a boy or a girl.'],
    idea: 'Two outcomes are not always equally likely!',
    steps: [s('(i) No. A good car starts almost always.'), s('(ii) Yes. The two sides of a fair coin have the same chance.'), s('(iii) Yes. The six faces of a fair die have the same chance.'), s('(iv) The **colours** are not equally likely: red 3/10, blue 7/10. But the 10 single marbles are equally likely.'), s('(v) Almost. We usually calculate with ½. Real data show a little more boys: about 51 of 100 babies.', 'Here only statistics can tell us the truth.')],
    answer: '(ii) and (iii) yes; (i) and (iv) no; (v) approximately yes',
  },
  {
    id: 'e-4',
    label: 'Question 4',
    q: ['Write the sample space and calculate the probability.', '(i) Two coins are tossed at the same time. What is the probability of getting at least one head? (ii) Ten identical cards numbered 1 to 10 are placed in a box. One card is drawn at random. What is the probability of an even number? (iii) A die is rolled once. What is the probability of a number greater than 4? (iv) A bag contains 3 red balls, 2 blue balls, and 1 green ball. What is the probability that the ball is not red? (v) Three coins are tossed. What is the probability of exactly two heads?'],
    idea: 'Write S. Mark the favourable outcomes. Count.',
    steps: [s(r`(i) S = {HH, HT, TH, TT}. “At least one head” is HH, HT, TH: $\frac{3}{4}$`, 'Or: 1 − P(no head) = 1 − ¼', <F.Cards items={['HH', 'HT', 'TH', 'TT']} on={[0, 1, 2]} />), s(r`(ii) S = {1, 2, …, 10}. Even: 2, 4, 6, 8, 10. $\frac{5}{10} = \frac{1}{2}$`), s(r`(iii) S = {1, 2, 3, 4, 5, 6}. Greater than 4: 5, 6. $\frac{2}{6} = \frac{1}{3}$`, undefined, <F.Dice on={[5, 6]} />), s(r`(iv) S = {R1, R2, R3, B1, B2, G}. Not red: B1, B2, G. $\frac{3}{6} = \frac{1}{2}$`), s(r`(v) 8 outcomes. Exactly two heads: HHT, HTH, THH. $\frac{3}{8}$`, undefined, <F.Cards items={coins3} on={[1, 2, 4]} />)],
    answer: '(i) ¾ (ii) ½ (iii) ⅓ (iv) ½ (v) ⅜',
    proofs: P.complement,
  },
  {
    id: 'e-5',
    label: 'Question 5',
    q: ['A bag has 3 candies: strawberry, lemon, and mint. One is picked at random. What is the probability of picking a strawberry candy?'],
    idea: 'One of three',
    steps: [s(r`S = {strawberry, lemon, mint}. $P(\text{strawberry}) = \frac{1}{3} \approx 0.333$`)],
    answer: '⅓',
  },
  {
    id: 'e-6',
    label: 'Question 6',
    q: ['A child has 2 shirts (one red and one blue) and 3 types of pants (jeans, khakis, and shorts). List all the possible combinations of outfits. Display your answer in a table format.'],
    idea: 'One row for each shirt, one column for each type of pants',
    steps: [s('2 × 3 = 6 outfits', undefined, <Table head={['', 'jeans', 'khakis', 'shorts']} rows={[['red shirt', 'red, jeans', 'red, khakis', 'red, shorts'], ['blue shirt', 'blue, jeans', 'blue, khakis', 'blue, shorts']]} />)],
    answer: '6 outfits',
  },
  {
    id: 'e-7',
    label: 'Question 7',
    q: ['A tyre company records distances before replacement in 1000 cases. Find the probability that a randomly chosen tyre lasts: (i) less than 4000 km, (ii) between 4000 and 14000 km, (iii) more than 14000 km.'],
    fig: <Table head={['Distance (km)', 'Less than 4000', '4001 to 9000', '9001 to 14000', 'More than 14000']} rows={[['Number of cases', 20, 210, 325, 445]]} />,
    idea: 'number of cases ÷ 1000',
    steps: [s(r`(i) $\frac{20}{1000} = 0.02$`), s(r`(ii) Two columns belong to this event: $\frac{210 + 325}{1000} = \frac{535}{1000} = 0.535$`), s(r`(iii) $\frac{445}{1000} = 0.445$`)],
    answer: '(i) 0.02 (ii) 0.535 (iii) 0.445',
    check: '0.02 + 0.535 + 0.445 = 1',
  },
  {
    id: 'e-8',
    label: 'Question 8',
    q: ['The letters of the word ‘PEACE’ are placed on cards. Leela draws a card without looking.', '(i) What is the probability that it is a P, E or C? (ii) What is the probability that it is not an E?'],
    fig: <F.Cards items={['P', 'E', 'A', 'C', 'E']} title="Cards" />,
    idea: 'There are 5 cards. Two of them show E.',
    steps: [s(r`(i) P, E, C, E are 4 of 5 cards: $\frac{4}{5} = 0.8$`, 'Shorter: only the A does not fit. 1 − ⅕ = ⅘'), s(r`(ii) P, A, C are 3 of 5 cards: $\frac{3}{5} = 0.6$`)],
    answer: '(i) ⅘ (ii) ⅗',
  },
  {
    id: 'e-9',
    label: 'Question 9',
    star: true,
    q: ['A game of chance consists of spinning an arrow which comes to rest pointing at one of the numbers 1 to 8, and these are equally likely outcomes. What is the probability that it will point at (i) 8? (ii) an odd number? (iii) a number greater than 2? (iv) a number less than 9? (v) a multiple of 3?'],
    fig: <F.Wheel />,
    idea: 'n(S) = 8 in every part',
    steps: [s(r`(i) $\frac{1}{8}$`), s(r`(ii) 1, 3, 5, 7: $\frac{4}{8} = \frac{1}{2}$`), s(r`(iii) 3, 4, 5, 6, 7, 8: $\frac{6}{8} = \frac{3}{4}$`), s(r`(iv) All 8 numbers: $\frac{8}{8} = 1$. This event is certain.`), s(r`(v) 3 and 6: $\frac{2}{8} = \frac{1}{4}$`, undefined, <F.Wheel on={[3, 6]} turn={112} />)],
    answer: '(i) ⅛ (ii) ½ (iii) ¾ (iv) 1 (v) ¼',
  },
  {
    id: 'e-10',
    label: 'Question 10',
    star: true,
    q: ['A basket contains 4 red balls and 5 blue balls. One ball is drawn and laid aside, and a second ball is drawn. Draw a tree diagram to represent the possible outcomes and probabilities.', '(i) What is the probability of drawing a red ball and then a blue ball? (ii) What is the probability of drawing 2 blue balls?'],
    idea: 'After the first draw only 8 balls are left.',
    steps: [s('The tree:', undefined, <F.Tree tree={draws({ red: 4, blue: 5 }, 2, false)} heads={['first', 'second']} on={(n) => n[1] === 'blue'} />), s(r`(i) $\frac{4}{9} \times \frac{5}{8} = \frac{20}{72} = \frac{5}{18}$`), s(r`(ii) $\frac{5}{9} \times \frac{4}{8} = \frac{20}{72} = \frac{5}{18}$`)],
    answer: r`Both are $\frac{5}{18} \approx 0.278$`,
    check: '1/6 + 5/18 + 5/18 + 5/18 = 1',
    proofs: P.branches,
  },
  {
    id: 'e-11',
    label: 'Question 11',
    star: true,
    q: ['I throw a pair of 6-sided dice. Write down an event that has a probability of 0 and an outcome that has a probability of 1.'],
    idea: 'The sum lies between 2 and 12.',
    steps: [s('Probability 0: “the sum is 1”, or “the sum is 13”.'), s('Probability 1: “the sum is less than 13”.', 'This is an event. A single outcome like (3, 5) has only the probability 1/36. See “Gaps filled”.')],
    answer: 'For example: “the sum is 13” and “the sum is at most 12”',
  },
  {
    id: 'e-12',
    label: 'Question 12',
    star: true,
    q: ['Write the sample space and calculate the probability.', '(i) Two dice are rolled. What is the probability that the sum is a prime number greater than 5? (ii) A bag contains 4 red, 3 green, and 2 blue balls. Two balls are drawn without replacement. What is the probability that both are of different colours? (iii) Three coins are tossed. What is the probability that the first coin shows heads and exactly two heads occur in total? (iv) A four-digit number is formed using the digits 1, 2, 3, and 4 with no repetition. What is the probability that the number is even? (v) A student takes a test with 3 questions, each having 4 options, with only one correct answer. What is the probability that the student guesses and gets exactly 2 answers correct?'],
    idea: 'Do not write everything. Count in an orderly way.',
    steps: [
      s(r`(i) S has 6 × 6 = 36 pairs. The sum must be 7 (6 pairs) or 11 (2 pairs): $\frac{8}{36} = \frac{2}{9}$`, undefined, <F.Grid36 on={(a, b) => a + b === 7 || a + b === 11} />),
      s(r`(ii) Same colour: $\frac{4}{9} \times \frac{3}{8} + \frac{3}{9} \times \frac{2}{8} + \frac{2}{9} \times \frac{1}{8} = \frac{12 + 6 + 2}{72} = \frac{5}{18}$. Different colours: $1 - \frac{5}{18} = \frac{13}{18}$`, 'S = {RR, RG, RB, GR, GG, GB, BR, BG, BB}. These are not equally likely.', <F.Tree tree={draws({ red: 4, green: 3, blue: 2 }, 2, false)} heads={['first', 'second']} on={different} />),
      s(r`(iii) S has 8 outcomes. Favourable: HHT and HTH. $\frac{2}{8} = \frac{1}{4}$`, 'THH has two heads, but the first coin shows tails.', <F.Cards items={coins3} on={[1, 2]} />),
      s(r`(iv) S has 4 × 3 × 2 × 1 = 24 numbers, from 1234 to 4321. The last digit must be 2 or 4. Two of the four digits are even, and each digit is equally often the last one: $\frac{12}{24} = \frac{1}{2}$`),
      s(r`(v) S has 4 × 4 × 4 = 64 answer sheets. Each question is right with $\frac{1}{4}$, and wrong with $\frac{3}{4}$. Three paths have exactly two right answers: $3 \times \frac{1}{4} \times \frac{1}{4} \times \frac{3}{4} = \frac{9}{64} \approx 0.14$`, undefined, <F.Tree tree={draws({ right: 1, wrong: 3 }, 3, true)} heads={['question 1', 'question 2', 'question 3']} on={(n) => n.filter((t) => t === 'right').length === 2} />),
    ],
    answer: '(i) 2/9 (ii) 13/18 (iii) ¼ (iv) ½ (v) 9/64',
    proofs: [...P.diceSum, ...P.colours, ...P.fourDigits, ...P.guessing],
  },
  {
    id: 'e-13',
    label: 'Question 13',
    star: true,
    q: ['A box contains 4 balls numbered 1 to 4. Record a sample space using a tree diagram for the following experiments:', '(i) A ball is drawn, and the number is recorded. Then the ball is returned, and a second ball is drawn and recorded. (ii) A ball is drawn and recorded. Without replacing the first ball, the experimenter draws and records a second ball. (iii) What are the sizes of these two sample spaces?'],
    idea: 'With replacement, each number can come again.',
    steps: [s('(i) After each first number, 4 numbers are possible.', undefined, <F.Tree tree={draws({ 1: 1, 2: 1, 3: 1, 4: 1 }, 2, true)} heads={['first', 'second']} p={false} product={false} />), s('(ii) After each first number, only the 3 other numbers are possible. 11, 22, 33 and 44 are missing.', undefined, <F.Tree tree={draws({ 1: 1, 2: 1, 3: 1, 4: 1 }, 2, false)} heads={['first', 'second']} p={false} product={false} />), s('(iii) 4 × 4 = 16 and 4 × 3 = 12')],
    answer: '(iii) 16 and 12',
  },
  {
    id: 'e-14',
    label: 'Question 14',
    star: true,
    q: ['List the elements of a sample space for the simultaneous tossing of a coin and drawing of a card from a set of 6 cards numbered 1 through 6.'],
    idea: 'Each side of the coin goes with each card.',
    steps: [s('2 × 6 = 12 outcomes', undefined, <F.Cards items={['H', 'T'].flatMap((c) => [1, 2, 3, 4, 5, 6].map((n) => c + n))} />), s('It has the same form as the sample space for a coin and a die.')],
    answer: 'S = {H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6}',
  },
  {
    id: 'e-15',
    label: 'Question 15',
    star: true,
    q: ['Three coins are tossed, and the number of heads is recorded. Which of the following lists is a sample space for this experiment? Why do the other lists fail to qualify as a sample space?', '(i) {1, 2, 3} (ii) {0, 1, 2} (iii) {0, 1, 2, 3, 4} (iv) {0, 1, 2, 3}'],
    idea: 'Every possible result must be there, and no impossible one.',
    steps: [s('(i) No. 0 is missing: TTT has no heads.'), s('(ii) No. 3 is missing: HHH has three heads.'), s('(iii) No. 4 heads are not possible with three coins.'), s('(iv) Yes. It contains all possible numbers of heads, each once.'), s('But be careful: these four outcomes are not equally likely.', undefined, <F.FreqBars names={['0', '1', '2', '3']} counts={[1, 3, 3, 1]} />)],
    answer: '(iv)',
    proofs: P.unequal,
  },
  {
    id: 'e-16',
    label: 'Question 16',
    star: true,
    q: ['Suppose you drop a dye at random on the rectangular region shown. What is the probability that it will land inside the circle with a diameter of 1 m?'],
    fig: <F.Dart />,
    idea: 'We cannot count points. We compare areas.',
    steps: [s('Area of the rectangle: 3 × 2 = 6 m²'), s(r`Area of the circle: $\pi \times \left(\frac{1}{2}\right)^2 = \frac{\pi}{4} \approx 0.785$ m²`, 'The radius is ½ m, and not 1 m!'), s(r`$P = \frac{\pi}{4} \div 6 = \frac{\pi}{24} \approx 0.131$`)],
    answer: r`$\frac{\pi}{24} \approx 0.131$, about 13%`,
    proofs: P.circle,
  },
]

/* ---------------- Think and Reflect ---------------- */
const think: Solution[] = [
  {
    id: 't1',
    label: 'Page 155: three questions to a friend',
    q: ['Is it going to rain today? Will our school win the hockey match tomorrow? Will I be chosen in the lucky draw? Can we predict these outcomes with 100% certainty?'],
    idea: 'How do we know the chance?',
    steps: [s('No. In all three cases we know the possible results, but not the real one.'), s('Rain and hockey: we use experience and feeling, or data. Two people may give different numbers.'), s('Lucky draw: here we can calculate. With 500 students, each one has the probability 1/500.')],
    answer: 'No. But we can say how likely each result is.',
  },
  {
    id: 't2',
    label: 'Page 156: the toss in cricket',
    q: ['A coin is tossed to decide which team will bat first. This is considered to be fair. Can you explain why?'],
    idea: 'Both captains have the same chance.',
    steps: [s('A fair coin shows heads and tails with the probability ½ each.'), s('Nobody can know the result in advance, and nobody can change it. So no team has an advantage.'), s('It stays fair even if the coin is **not** fair: the captain who calls does not know which side is preferred, and can choose freely.', 'If the captain calls H or T at random, the chance is ½ for every coin: half of p plus half of 1 − p is ½.')],
    answer: 'Each team has the chance ½, and nobody can cheat.',
  },
  {
    id: 't3',
    label: 'Page 157: predict the coin',
    q: ['Ask your friend to predict the outcome of a ₹1 coin you toss. Could your friend know it for certain?'],
    idea: 'To guess is not to know.',
    steps: [s('Your friend is right in about half of the tosses. This is what guessing gives.'), s('Try it 20 times. Somebody who is right 20 times in a row would be very surprising: the chance is 1 in 1,048,576.', '2 × 2 × … × 2 (20 times) = 1,048,576')],
    answer: 'No. All results are known, but no single toss can be predicted.',
  },
  {
    id: 't4',
    label: 'Page 163: a 4 eight times in a row',
    q: ['I have rolled a 4 on a fair die 8 times in succession. What is the probability of rolling a 4 again?'],
    idea: 'The die has no memory.',
    steps: [s(r`It is still $\frac{1}{6} \approx 0.167$.`), s('But in real life, be suspicious! Eight 4s in a row with a fair die have the probability 1 in 1,679,616. Perhaps this die is not fair. Then a 4 is **more** likely, and not less.', '6 × 6 × … × 6 (8 times) = 1,679,616')],
    answer: r`$\frac{1}{6}$, if the die is fair`,
    proofs: P.fours,
  },
  {
    id: 't5',
    label: 'Page 163: a better sample',
    q: ['Why should a sample be large, and why should it include students from different classes?'],
    idea: 'Two different mistakes are possible.',
    steps: [s('**Too small:** the result depends on luck. One student more or less changes a sample of 10 by 10%, but a sample of 100 only by 1%.'), s('**Not representative:** if you ask only the cricket team about sports, even 1000 answers give a wrong picture. A larger sample does not repair this.'), s('Good: put all names in a box, and draw 100 of them.')],
    answer: 'Large, to make luck less important. Mixed, to make it fair.',
  },
  {
    id: 't6',
    label: 'Page 167: a more detailed sample space',
    q: ['{Rain, No Rain} or {No Rain, Drizzle, Light Rain, Heavy Rain}: which sample space is right?'],
    idea: 'It depends on your question.',
    steps: [s('“Do I need an umbrella?” The first one is enough.'), s('“Will the river flood?” You need the second one.'), s('Both follow the rules: every result is there, and no result is there two times.', '{Rain, Drizzle, No Rain} would be wrong, if drizzle also counts as rain.')],
    answer: 'Both. Choose the one that fits the question.',
  },
  {
    id: 't7',
    label: 'Page 169: one head and one tail',
    q: ['A fair coin is tossed two times. Can you calculate the probability of getting one head and one tail?'],
    idea: 'There are two ways: HT and TH.',
    steps: [s('The tree has two paths with one H and one T.', undefined, <F.Tree tree={draws({ H: 1, T: 1 }, 2, true)} heads={['first', 'second']} on={different} />), s(r`$\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$`), s('The results “two heads, one of each, two tails” are three results, but they are not equally likely. Even famous mathematicians made this mistake!', 'In 1754 d’Alembert wrote in the great French encyclopedia that “at least one head” has the probability ⅔. Correct is ¾.')],
    answer: r`$\frac{1}{2}$`,
  },
]

export const solutionSets: SolutionSet[] = [
  { slug: '7.1', tab: 'Set 7.1', title: 'Exercise Set 7.1: The probability scale', page: 'page 159', items: ex71 },
  { slug: '7.2', tab: 'Set 7.2', title: 'Exercise Set 7.2: Measuring probability', page: 'pages 165–166', items: ex72 },
  { slug: '7.3', tab: 'Set 7.3', title: 'Exercise Set 7.3: Sample spaces and events', page: 'pages 167–168', items: ex73 },
  { slug: '7.4', tab: 'Set 7.4', title: 'Exercise Set 7.4: Tree diagrams', page: 'page 169', items: ex74 },
  { slug: 'end', tab: 'End of chapter', title: 'End-of-chapter exercises', page: 'pages 169–173', items: exEnd },
  { slug: 'gaps', tab: 'Gaps filled', title: 'Gaps in the textbook, filled', page: 'pages 157–172', items: gaps },
  { slug: 'think', tab: 'Think and Reflect', title: 'Think and Reflect, and questions in the text', page: 'pages 155–169', items: think },
]
