import type { Solution } from '../../components/WorkedSolutions'
import { draws, oneEach } from '../../lib/chance'
import * as F from './figures'
import * as P from './proofs'

const r = String.raw
const s = (t: string, why?: string, fig?: React.ReactNode) => ({ t, why, fig })

/** Places where the chapter leaves something open, or has a slip, with the missing part. */
export const gaps: Solution[] = [
  {
    id: 'gap-1',
    label: 'Page 157: “equally likely to win or lose”?',
    q: ['The book says: if the probability of winning the hockey match is 0.5, “it is equally likely that your school will win or lose the match”.'],
    idea: 'On page 155, the book itself names three results: win, draw or lose.',
    steps: [s('P(win) = 0.5 only tells us P(not win) = 0.5.'), s('“Not win” means a draw or a defeat. For example: win 0.5, draw 0.2, lose 0.3. Then winning is more likely than losing.'), s('The sentence is true only if a draw is impossible.')],
    answer: 'Correct: it is equally likely that your school will win, or will **not win**.',
    proofs: P.complement,
  },
  {
    id: 'gap-2',
    label: 'Pages 159–161: when may we use the formula?',
    q: ['The theoretical probability is the number of favourable outcomes ÷ the number of possible outcomes. Is this always true?'],
    idea: 'Tomorrow it rains or it does not rain. Is the probability of rain always ½?',
    steps: [s('No! The formula needs **equally likely** outcomes. {Rain, No rain} and {Win, Lose, Draw} are correct sample spaces, but their outcomes are usually not equally likely.'), s('If the outcomes are not equally likely, each outcome has its own probability. All of them together add up to 1. The probability of an event is the sum for its outcomes.'), s('Example: the number of heads with three coins. The sample space {0, 1, 2, 3} has 4 outcomes, but P(0) is not ¼.', undefined, <F.FreqBars names={['0', '1', '2', '3']} counts={[1, 3, 3, 1]} />)],
    answer: 'First ask: are the outcomes equally likely? Only then count.',
    proofs: P.unequal,
  },
  {
    id: 'gap-3',
    label: 'Page 157: why does the scale end at 1?',
    q: ['The book says that probabilities lie between 0 and 1. Why?'],
    idea: 'You cannot have more favourable outcomes than outcomes.',
    steps: [s('The fraction “part ÷ whole” is never smaller than 0 and never greater than 1.'), s('So an answer like 1.3 or −0.2 is always a mistake.')],
    answer: '0 ≤ P(E) ≤ 1, for both kinds of probability',
    proofs: P.between,
  },
  {
    id: 'gap-4',
    label: 'Page 169: why do we multiply along the branches?',
    q: ['The book writes the probabilities on the branches. But it does not explain how to use them. In Exercise Set 7.4 the branches are not equally likely. What do we do then?'],
    idea: 'Count the single fruits, and not the kinds of fruit.',
    steps: [s('Basket A has 1 apple and 2 oranges. So the branch “orange” is two times as likely as the branch “apple”.', undefined, <F.Tree tree={oneEach({ apple: 1, orange: 2 }, { banana: 1, mango: 1 })} heads={['basket A', 'basket B']} on={(n) => n[0] === 'apple' && n[1] === 'banana'} />), s('**Along a path: multiply.** Take the path to the apple in one third of all cases. In half of these cases, a banana follows. Half of a third is a sixth.'), s('**Different paths: add.** No result can be on two paths at the same time.'), s('Check: all products together give 1.')],
    answer: 'Multiply along a path. Add the results of different paths.',
    proofs: [...P.branches, ...P.addition],
  },
  {
    id: 'gap-5',
    label: 'Page 168: must the steps be independent?',
    q: ['The book says that a multi-step experiment “involves a series of independent trials”. But in end-of-chapter Questions 10 and 13 (ii), the first ball is not put back.'],
    idea: 'What is in the basket before the second draw?',
    steps: [s('After a red ball, 3 red balls and 5 blue balls are left. After a blue ball, 4 red and 4 blue balls are left. So the second draw **depends** on the first one.', undefined, <F.Tree tree={draws({ red: 4, blue: 5 }, 2, false)} heads={['first', 'second']} />), s('A tree diagram works here too. Only the numbers on the second branches change.'), s('A surprise: if you do not look at the first ball, the second ball is red with the probability 4/9, just like the first one.')],
    answer: 'No. Steps may depend on each other. Then the branches have different numbers.',
    proofs: P.secondDraw,
  },
  {
    id: 'gap-6',
    label: 'Page 163: the Law of Large Numbers',
    q: ['The book says: with more trials, the experimental probability tends to get closer to the theoretical one. Why? And what exactly gets closer?'],
    idea: 'Look at D = heads − tails.',
    steps: [s('The **relative frequency** comes closer to ½. The **difference** D between heads and tails does not come closer to 0. It usually grows! But it grows much more slowly than n.'), s('The mean of D² after n tosses is exactly n. So the usual size of D is about √n.', '100 tosses: about 10. 10,000 tosses: about 100. 1,000,000 tosses: about 1000'), s('The relative frequency differs from ½ by D ÷ 2n. For 100 tosses this is about 0.05. For 1,000,000 tosses it is about 0.0005.'), s('The law does not promise anything for a single series of tosses. It says: bad series become very rare.')],
    answer: r`At most the fraction $\frac{1}{4ne^2}$ of all series is off by e or more.`,
    check: 'With e = 0.01 and n = 1,000,000 this is 1/400.',
    proofs: P.largeNumbers,
  },
  {
    id: 'gap-7',
    label: 'Page 164: why the coin has no memory',
    q: ['The book says that past tosses do not change the next one. Can we prove this?'],
    idea: 'Compare the two lists that begin with six heads.',
    steps: [s('HHHHHHH and HHHHHHT are equally likely. After six heads, one of these two must come.', undefined, <F.Cards items={['HHHHHHH', 'HHHHHHT']} on={[1]} title="Two lists" />), s('Seven heads are very rare: 1 of 128 lists. But six heads and then tails is just as rare: also 1 of 128.')],
    answer: 'After every series of tosses, the chance is ½ again.',
    proofs: P.gambler,
  },
  {
    id: 'gap-8',
    label: 'Page 172, Question 11: an outcome with the probability 1?',
    q: ['The question asks for “an outcome that has a probability of 1” for two dice.'],
    idea: 'Outcome and event are not the same.',
    steps: [s('With two fair dice, each single outcome, like (3, 5), has the probability 1/36. No outcome has the probability 1.'), s('But there are **events** with the probability 1: for example “the sum is at least 2”. It contains all 36 outcomes.'), s('An outcome is one single result. An event is a collection of outcomes.', 'Page 160 mixes the two words, too. The definition on page 167 is the right one.')],
    answer: 'It must say “an **event** that has a probability of 1”.',
  },
  {
    id: 'gap-9',
    label: 'Small things in the chapter',
    q: ['Some small places in the book need a correction or a decision.'],
    idea: 'Read exactly.',
    steps: [s(r`**Pages 163 and 164:** $\frac{1}{6} = 0.1666\ldots$ is written as 0.16, 0.166 and 16.6%. Rounded correctly it is 0.17, 0.167 and 16.7%, as on page 161.`), s('**Page 167, Question 2 (ii):** “between −5 and +5” is not clear. With both ends there are 11 numbers, and without them there are 9. We use both ends, and say so in the question.'), s('**Page 171, Question 7:** the table begins with “less than 4000” and “4001 to 9000”. A tyre that lasts exactly 4000 km has no place. We read the second column as “4000 to 9000”.'), s('**Page 163:** 600 mangoes for 1500 students is an estimate. It also assumes that one class is like the whole school. Young and old students may like different fruits!')],
    answer: 'Four small notes for the margin',
  },
]
