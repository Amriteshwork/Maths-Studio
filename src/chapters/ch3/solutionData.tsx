import type { ReactNode } from 'react'
import { NumLine } from '../../components/NumLine'
import { Table } from '../../components/Table'
import type { Solution, SolutionSet, Step } from '../../components/WorkedSolutions'
import { SERIES } from '../../lib/palette'
import { expand } from '../../lib/rational'
import { DivisionTable, Line34, Spiral } from './figures'
import { gaps } from './gaps'
import * as P from './proofs'

const r = String.raw
const [BLUE, , , , , DEEP, , RED] = SERIES
const s = (t: string, why?: string, fig?: ReactNode): Step => ({ t, why, fig })
const Div = ({ p, q }: { p: number; q: number }) => { const d = expand(p, q); return <DivisionTable q={q} rows={d.rows} loop={d.loop} /> }

/* ---------------- Exercise Set 3.1 ---------------- */
export const ex31: Solution[] = [
  {
    id: '31-1',
    label: 'Question 1',
    q: ['A merchant in the port city of Lothal is exchanging bags of spices for copper ingots. He receives 15 ingots for every 2 bags of spices. If he brings 12 bags of spices to the market, how many copper ingots will he leave with?'],
    idea: 'How many groups of 2 bags are there in 12 bags?',
    steps: [s(r`$12 \div 2 = 6$ groups of 2 bags`), s(r`Each group brings 15 ingots: $6 \times 15 = 90$.`)],
    answer: '90 copper ingots',
    check: r`One bag is worth 7.5 ingots, and $12 \times 7.5 = 90$.`,
  },
  {
    id: '31-2',
    label: 'Question 2',
    q: ['Look at the sequence of numbers on one column of the Ishango bone: 11, 13, 17, 19. What do these numbers have in common? List the next three numbers that fit this pattern.'],
    idea: 'Try to divide each number by 2, 3, 5, 7, …',
    steps: [s('Each number can be divided only by 1 and by itself. So they are prime numbers.', 'They are all the primes between 10 and 20.'), s(r`Test the numbers after 19: $20 = 2 \times 10$, $21 = 3 \times 7$, $22 = 2 \times 11$. Then **23** is prime.`), s(r`$24, 25, 26, 27, 28$ are not prime. **29** is prime. $30$ is not prime. **31** is prime.`, r`$25 = 5 \times 5$ and $27 = 3 \times 9$.`)],
    answer: 'They are prime numbers. The next three are 23, 29 and 31.',
  },
  {
    id: '31-3',
    label: 'Question 3',
    q: ['We know that Natural Numbers are closed under addition (the sum of any two natural numbers is always a natural number). Are they closed under subtraction? Provide a couple of examples to justify your answer.'],
    idea: 'One example that fails is enough to show that the numbers are not closed.',
    steps: [s('$8 - 3 = 5$ is a natural number. But “closed” means that it must work **always**.'), s('$3 - 5 = -2$ is not a natural number.'), s('$4 - 4 = 0$ is not a natural number either.', 'In this book the natural numbers are 1, 2, 3, …')],
    answer: 'No. For example, 3 − 5 and 4 − 4 are not natural numbers.',
  },
  {
    id: '31-4',
    label: 'Question 4',
    star: true,
    q: ['Ancient Indians used the joints of their fingers to count, a practice still seen today. Each finger has 3 joints, and the thumb is used to count them. How many can you count on one hand? How does this relate to the ancient base-12 counting systems?'],
    idea: 'The thumb points. So only the other four fingers are counted.',
    steps: [s(r`4 fingers with 3 joints each: $4 \times 3 = 12$.`), s('So one hand is a full group of 12. After 12 we start again, just as we start again after 10 when we count fingers.', 'The size of the full group is called the base.'), s(r`Use the 5 fingers of the other hand to count the full groups: $5 \times 12 = 60$.`, 'We still meet 12 and 60: 12 things in a dozen, 12 hours on a clock, 60 minutes in an hour.')],
    answer: '12 on one hand. One full hand is one group of 12, and this is the idea of base 12.',
  },
]

/* ---------------- Exercise Set 3.2 ---------------- */
export const ex32: Solution[] = [
  {
    id: '32-1',
    label: 'Question 1',
    q: ['The temperature in the high-altitude desert of Ladakh is recorded as 4 °C at noon. By midnight, it drops by 15 °C. What is the midnight temperature?'],
    idea: 'To drop means to go to the left on the number line.',
    steps: [s('$4 - 15$', 'Start at 4 and go 15 steps to the left.', <NumLine lo={-12} hi={5} title="From 4 to −11" jumps={[{ a: 4, b: -11, c: RED, t: '−15' }]} marks={[{ x: 4, c: BLUE }, { x: -11, c: RED }]} />), s('After 4 steps we are at 0. There are $15 - 4 = 11$ steps left. So we arrive at $-11$.')],
    answer: '−11 °C',
  },
  {
    id: '32-2',
    label: 'Question 2',
    q: ['A spice trader takes a loan (debt) of ₹850. The next day, he makes a profit (fortune) of ₹1,200. The following week, he incurs a loss of ₹450. Write this sequence as an equation using integers and calculate his final financial standing.'],
    idea: 'Debts and losses are negative. Fortunes are positive. We begin with 0.',
    steps: [s('$(-850) + 1200 + (-450)$'), s('$(-850) + 1200 = 350$', 'The fortune is larger than the debt.'), s('$350 + (-450) = -100$')],
    answer: '(−850) + 1200 + (−450) = −100. He has a debt of ₹100.',
    check: 'All debts: 850 + 450 = 1300. The fortune: 1200. The debts are 100 larger.',
  },
  {
    id: '32-3',
    label: 'Question 3',
    q: ['Calculate the following using Brahmagupta’s laws:', r`(i) $(-12) \times 5$  (ii) $(-8) \times (-7)$  (iii) $0 - (-14)$  (iv) $(-20) \div 4$`],
    idea: 'First find the sign, then the size.',
    steps: [s(r`(i) debt × fortune = debt: $(-12) \times 5 = -60$`), s(r`(ii) debt × debt = fortune: $(-8) \times (-7) = 56$`), s('(iii) Taking away a debt of 14 from zero: $0 - (-14) = 0 + 14 = 14$'), s(r`(iv) $(-20) \div 4 = -5$`, r`Division asks: which number times 4 is −20? $(-5) \times 4 = -20$.`)],
    answer: '(i) −60  (ii) 56  (iii) 14  (iv) −5',
  },
  {
    id: '32-4',
    label: 'Question 4',
    q: ['Explain, using a real-world example of debt, why subtracting a negative number is the same as adding a positive number (e.g., 10 − (−5) = 15).'],
    idea: 'To subtract a negative number means: a debt is taken away.',
    steps: [s('Asha has ₹15 in her purse, but she owes her friend ₹5. Together she owns $15 + (-5) = 10$ rupees.'), s('Her friend says: “Forget the debt!” The debt of ₹5 is taken away: $10 - (-5)$.'), s('Now the ₹15 in the purse are all hers: $10 - (-5) = 15$.'), s('If instead someone gives her ₹5, she has $10 + 5 = 15$ too. So both have the same effect.')],
    answer: 'If a debt of ₹5 is cancelled, you are ₹5 richer. So 10 − (−5) = 10 + 5 = 15.',
  },
]

/* ---------------- Exercise Set 3.3 ---------------- */
export const ex33: Solution[] = [
  {
    id: '33-1',
    label: 'Question 1',
    q: ['Prove that the following rational numbers are equal:', r`(i) $\frac{2}{3}$ and $\frac{4}{6}$  (ii) $\frac{5}{4}$ and $\frac{10}{8}$  (iii) $-\frac{3}{5}$ and $-\frac{6}{10}$  (iv) $\frac{9}{3}$ and 3`],
    idea: r`$\frac{a}{b} = \frac{c}{d}$ if $ad = bc$.`,
    steps: [s(r`(i) $2 \times 6 = 12$ and $3 \times 4 = 12$. So they are equal.`), s(r`(ii) $5 \times 8 = 40$ and $4 \times 10 = 40$. So they are equal.`), s(r`(iii) Write the sign in the numerator: $\frac{-3}{5}$ and $\frac{-6}{10}$. $(-3) \times 10 = -30$ and $5 \times (-6) = -30$. So they are equal.`), s(r`(iv) Write 3 as $\frac{3}{1}$. $9 \times 1 = 9$ and $3 \times 3 = 9$. So they are equal.`)],
    answer: 'In each part the two cross products are the same: 12, 40, −30 and 9. So the numbers are equal.',
    proofs: P.crossMultiply,
  },
  {
    id: '33-2',
    label: 'Question 2',
    q: ['Find the sum:', r`(i) $\frac{2}{5} + \frac{3}{10}$  (ii) $\frac{7}{12} + \frac{5}{8}$  (iii) $-\frac{4}{7} + \frac{3}{14}$`],
    idea: 'We can only add pieces of the same size. So find a common denominator.',
    steps: [s(r`(i) $\frac{2}{5} + \frac{3}{10} = \frac{4}{10} + \frac{3}{10} = \frac{7}{10}$`), s(r`(ii) The smallest common multiple of 12 and 8 is 24: $\frac{14}{24} + \frac{15}{24} = \frac{29}{24}$`), s(r`(iii) $-\frac{8}{14} + \frac{3}{14} = \frac{-8 + 3}{14} = -\frac{5}{14}$`)],
    answer: r`(i) $\frac{7}{10}$  (ii) $\frac{29}{24}$  (iii) $-\frac{5}{14}$`,
  },
  {
    id: '33-3',
    label: 'Question 3',
    q: ['Find the difference:', r`(i) $\frac{5}{6} - \frac{1}{4}$  (ii) $\frac{11}{8} - \frac{3}{4}$  (iii) $-\frac{7}{9} - \left(-\frac{2}{3}\right)$`],
    idea: 'Find a common denominator. Subtracting a negative number means adding.',
    steps: [s(r`(i) $\frac{10}{12} - \frac{3}{12} = \frac{7}{12}$`), s(r`(ii) $\frac{11}{8} - \frac{6}{8} = \frac{5}{8}$`), s(r`(iii) $-\frac{7}{9} + \frac{2}{3} = -\frac{7}{9} + \frac{6}{9} = -\frac{1}{9}$`)],
    answer: r`(i) $\frac{7}{12}$  (ii) $\frac{5}{8}$  (iii) $-\frac{1}{9}$`,
  },
  {
    id: '33-4',
    label: 'Question 4',
    q: ['Find the product:', r`(i) $\frac{2}{3} \times \frac{3}{10}$  (ii) $\frac{7}{11} \times \frac{5}{8}$  (iii) $-\frac{4}{7} \times \frac{5}{14}$`],
    idea: 'Numerator times numerator, denominator times denominator.',
    steps: [s(r`(i) $\frac{2 \times 3}{3 \times 10} = \frac{6}{30} = \frac{1}{5}$`), s(r`(ii) $\frac{7 \times 5}{11 \times 8} = \frac{35}{88}$`, '35 and 88 have no common factor.'), s(r`(iii) $-\frac{4 \times 5}{7 \times 14} = -\frac{20}{98} = -\frac{10}{49}$`, 'A debt times a fortune is a debt.')],
    answer: r`(i) $\frac{1}{5}$  (ii) $\frac{35}{88}$  (iii) $-\frac{10}{49}$`,
  },
  {
    id: '33-5',
    label: 'Question 5',
    q: ['Find the quotient:', r`(i) $\frac{2}{3} \div \frac{3}{10}$  (ii) $\frac{7}{11} \div \frac{5}{8}$  (iii) $-\frac{4}{7} \div \frac{5}{14}$`],
    idea: 'Dividing by a fraction is the same as multiplying by its reciprocal.',
    steps: [s(r`(i) $\frac{2}{3} \times \frac{10}{3} = \frac{20}{9}$`), s(r`(ii) $\frac{7}{11} \times \frac{8}{5} = \frac{56}{55}$`), s(r`(iii) $-\frac{4}{7} \times \frac{14}{5} = -\frac{56}{35} = -\frac{8}{5}$`)],
    answer: r`(i) $\frac{20}{9}$  (ii) $\frac{56}{55}$  (iii) $-\frac{8}{5}$`,
    check: r`(iii) $-\frac{8}{5} \times \frac{5}{14} = -\frac{8}{14} = -\frac{4}{7}$`,
  },
  {
    id: '33-6',
    label: 'Question 6',
    q: [r`Show that: $\left(\frac{1}{2} + \frac{3}{4}\right) \times \frac{8}{3} = \frac{1}{2} \times \frac{8}{3} + \frac{3}{4} \times \frac{8}{3}$`],
    idea: 'Calculate both sides on their own, and compare.',
    steps: [s(r`Left side: $\frac{1}{2} + \frac{3}{4} = \frac{5}{4}$, and $\frac{5}{4} \times \frac{8}{3} = \frac{40}{12} = \frac{10}{3}$`), s(r`Right side: $\frac{1}{2} \times \frac{8}{3} = \frac{4}{3}$ and $\frac{3}{4} \times \frac{8}{3} = 2$. The sum is $\frac{4}{3} + \frac{6}{3} = \frac{10}{3}$`), s('Both sides are equal.', 'This is the distributive law.')],
    answer: r`Both sides are $\frac{10}{3}$.`,
    proofs: P.distributive,
  },
  {
    id: '33-7',
    label: 'Question 7',
    q: [r`Simplify the following using the distributive property: $\frac{7}{9}\left(\frac{6}{7} - \frac{3}{4}\right)$`],
    idea: 'Multiply each number in the brackets. Then a lot can be cancelled.',
    steps: [s(r`$\frac{7}{9} \times \frac{6}{7} - \frac{7}{9} \times \frac{3}{4}$`), s(r`$= \frac{6}{9} - \frac{21}{36} = \frac{2}{3} - \frac{7}{12}$`), s(r`$= \frac{8}{12} - \frac{7}{12} = \frac{1}{12}$`)],
    answer: r`$\frac{1}{12}$`,
    check: r`The brackets first: $\frac{24}{28} - \frac{21}{28} = \frac{3}{28}$, and $\frac{7}{9} \times \frac{3}{28} = \frac{21}{252} = \frac{1}{12}$.`,
  },
  {
    id: '33-8',
    label: 'Question 8',
    q: [r`Find the rational number $x$ such that: $\frac{5}{6}\left(x + \frac{3}{5}\right) = \frac{5}{6}x + \frac{1}{2}$`],
    idea: 'Use the distributive law on the left side.',
    steps: [s(r`Left side: $\frac{5}{6}x + \frac{5}{6} \times \frac{3}{5} = \frac{5}{6}x + \frac{15}{30} = \frac{5}{6}x + \frac{1}{2}$`), s('This is exactly the right side. So the equation says nothing about $x$.'), s(r`Test it. For $x = 0$ both sides are $\frac{1}{2}$. For $x = 1$ both sides are $\frac{4}{3}$.`, r`$\frac{5}{6} \times \frac{8}{5} = \frac{4}{3}$ and $\frac{5}{6} + \frac{1}{2} = \frac{4}{3}$`)],
    answer: 'The equation is true for **every** rational number $x$. There is not just one solution, although the question sounds like it.',
  },
]

/* ---------------- Exercise Set 3.4 ---------------- */
export const ex34: Solution[] = [
  {
    id: '34-1',
    label: 'Question 1',
    q: [r`Represent the rational numbers $\frac{2}{3}$, $-\frac{5}{4}$ and $1\frac{1}{2}$ on a single number line.`],
    idea: 'We need thirds, quarters and halves. Twelve equal parts in each unit work for all three.',
    steps: [s('12 is a common multiple of 3, 4 and 2. Divide each unit into 12 equal parts.'), s(r`$\frac{2}{3} = \frac{8}{12}$: 8 parts to the right of 0.`), s(r`$-\frac{5}{4} = -\frac{15}{12}$: 15 parts to the left of 0. It lies between −2 and −1.`), s(r`$1\frac{1}{2} = \frac{3}{2} = \frac{18}{12}$: 18 parts to the right of 0, in the middle between 1 and 2.`, undefined, <Line34 />)],
    answer: r`From left to right: $-\frac{5}{4}, \frac{2}{3}, 1\frac{1}{2}$`,
  },
  {
    id: '34-2',
    label: 'Question 2',
    q: [r`Find three distinct rational numbers that lie strictly between $-\frac{1}{2}$ and $\frac{1}{4}$.`],
    idea: 'Write both numbers with the same large denominator.',
    steps: [s(r`$-\frac{1}{2} = -\frac{4}{8}$ and $\frac{1}{4} = \frac{2}{8}$`), s(r`Between −4 and 2 there are the integers −3, −2, −1, 0, 1. So we can choose $-\frac{3}{8}$, $-\frac{1}{8}$ and $\frac{1}{8}$.`, 'The number 0 is also fine, because it is rational.')],
    answer: r`For example $-\frac{3}{8}, -\frac{1}{8}, \frac{1}{8}$. There are infinitely many other answers.`,
  },
  {
    id: '34-3',
    label: 'Question 3',
    q: [r`Simplify the expression: $\left(-\frac{1}{4}\right) + \left(\frac{5}{12}\right)$`],
    idea: '12 is a multiple of 4.',
    steps: [s(r`$-\frac{1}{4} = -\frac{3}{12}$`), s(r`$-\frac{3}{12} + \frac{5}{12} = \frac{2}{12} = \frac{1}{6}$`)],
    answer: r`$\frac{1}{6}$`,
  },
  {
    id: '34-4',
    label: 'Question 4',
    q: [r`A tailor has $15\frac{3}{4}$ metres of fine silk. If making one kurta requires $2\frac{1}{4}$ metres of silk, exactly how many kurtas can he make?`],
    idea: r`How often does $2\frac{1}{4}$ fit into $15\frac{3}{4}$? This is a division.`,
    steps: [s(r`$15\frac{3}{4} = \frac{63}{4}$ and $2\frac{1}{4} = \frac{9}{4}$`), s(r`$\frac{63}{4} \div \frac{9}{4} = \frac{63}{4} \times \frac{4}{9} = \frac{63}{9} = 7$`, '63 quarters, and 9 quarters for each kurta.')],
    answer: '7 kurtas, and no silk is left.',
    check: r`$7 \times 2\frac{1}{4} = 14 + \frac{7}{4} = 15\frac{3}{4}$`,
  },
  {
    id: '34-5',
    label: 'Question 5',
    q: ['Find three rational numbers between 3.1415 and 3.1416.'],
    idea: 'Write one more zero at the end: 3.14150 and 3.14160.',
    steps: [s('Now there are numbers between: 3.14151, 3.14152, 3.14153, …, 3.14159.'), s(r`All of them are rational. For example, $3.14151 = \frac{314151}{100000}$.`)],
    answer: 'For example 3.14151, 3.14152 and 3.14153',
  },
  {
    id: '34-6',
    label: 'Question 6',
    star: true,
    q: ['Can you think of other way(s) to find a rational number between any two rational numbers?'],
    idea: 'The average is only one way. Look for others.',
    steps: [
      s(r`**A common denominator.** $\frac{1}{2} = \frac{6}{12}$ and $\frac{3}{4} = \frac{9}{12}$. Between them lie $\frac{7}{12}$ and $\frac{8}{12}$. If there is no space, choose a larger denominator.`),
      s('**Decimals.** Write both as decimals, and add more digits. Between 0.5 and 0.75 lies 0.6.'),
      s(r`**Other parts of the way.** Go one third of the way from $a$ to $b$: $a + \frac{b - a}{3}$.`, 'Any fraction between 0 and 1 works in place of one third.'),
      s(r`**Add tops and bottoms.** Between $\frac{1}{2}$ and $\frac{3}{4}$ lies $\frac{1 + 3}{2 + 4} = \frac{4}{6} = \frac{2}{3}$.`, r`This works for all positive denominators. If $\frac{a}{b} < \frac{c}{d}$, then $ad < bc$. So $a(b + d) < b(a + c)$, which means $\frac{a}{b} < \frac{a + c}{b + d}$. The other side is similar.`),
    ],
    answer: r`Yes: a larger common denominator, more decimal digits, $a + \frac{b - a}{3}$, or $\frac{a + c}{b + d}$.`,
  },
]

/* ---------------- Exercise Set 3.5 ---------------- */
export const ex35: Solution[] = [
  {
    id: '35-1',
    label: 'Question 1',
    q: [r`Without performing long division, determine which of the following rational numbers will have terminating decimals and which will be repeating: $\frac{7}{20}$, $\frac{4}{15}$ and $\frac{13}{250}$. Then check your answers by explicitly performing the long divisions and expressing these rational numbers as decimals.`],
    idea: 'Reduce the fraction. Then look at the prime factors of the denominator.',
    steps: [s(r`$20 = 2^2 \times 5$: only 2 and 5. So it terminates. $\frac{7}{20} = \frac{35}{100} = 0.35$`, undefined, <Div p={7} q={20} />), s(r`$15 = 3 \times 5$: there is a factor 3. So it repeats. $\frac{4}{15} = 0.2\overline{6}$`, 'The remainder 10 comes back.', <Div p={4} q={15} />), s(r`$250 = 2 \times 5^3$: only 2 and 5. So it terminates. $\frac{13}{250} = \frac{52}{1000} = 0.052$`, undefined, <Div p={13} q={250} />)],
    answer: r`$\frac{7}{20} = 0.35$ and $\frac{13}{250} = 0.052$ terminate. $\frac{4}{15} = 0.2\overline{6}$ repeats.`,
  },
  {
    id: '35-2',
    label: 'Question 2',
    q: [r`Perform the long division for $\frac{1}{13}$. Identify the repeating block of digits. Does it show cyclic properties if you evaluate $\frac{2}{13}$? Now compute $\frac{3}{13}, \frac{4}{13}$, etc. What do you notice?`],
    idea: 'Write down the remainders. They tell you which fractions belong together.',
    steps: [
      s(r`$\frac{1}{13} = 0.\overline{076923}$`, undefined, <Div p={1} q={13} />),
      s(r`$\frac{2}{13} = 0.\overline{153846}$. These are other digits. So it is not a shift of 076923.`),
      s('All twelve fractions:', undefined, <Table head={['Ring of 076923', 'Ring of 153846']} rows={[[1, 2], [3, 5], [4, 6], [9, 7], [10, 8], [12, 11]].map((row) => row.map((k) => `${k}/13 = 0.${expand(k, 13).rep}…`))} />),
      s('The remainders of 1 ÷ 13 are 1, 10, 9, 12, 3, 4. Exactly these numerators belong to the first ring. The other six belong to the second ring.', 'The division of 3 by 13 starts at the remainder 3. From there on, the steps are the same as in 1 ÷ 13.'),
    ],
    answer: r`The block is 076923. $\frac{2}{13}$ is not a shift of it. There are two rings: 1, 3, 4, 9, 10, 12 share 076923, and 2, 5, 6, 7, 8, 11 share 153846.`,
  },
  {
    id: '35-3',
    label: 'Question 3',
    q: ['Classify the following numbers as rational or irrational:', r`(i) $\sqrt{81}$  (ii) $\sqrt{12}$  (iii) 0.33333 …  (iv) 0.123451234512345 …`, '(v) 1.01001000100001 … (Notice the pattern: Is it repeating a single block?)', '(vi) 23.560185612239874790120', 'Find the explicit fractions in case they are rational.'],
    idea: 'A number is rational exactly when its decimal ends or repeats.',
    steps: [
      s(r`(i) $\sqrt{81} = 9 = \frac{9}{1}$: rational`),
      s(r`(ii) 12 is not a perfect square, so $\sqrt{12}$ is irrational.`, r`$\sqrt{12} = 2\sqrt{3}$. If it were rational, half of it, $\sqrt{3}$, would be rational too.`),
      s(r`(iii) $0.\overline{3} = \frac{3}{9} = \frac{1}{3}$: rational`),
      s(r`(iv) The block 12345 repeats: $0.\overline{12345} = \frac{12345}{99999} = \frac{4115}{33333}$: rational`, 'We divide numerator and denominator by 3. We suppose that the block goes on in the same way.'),
      s('(v) There is always one more zero than before. So no block repeats, and the decimal never ends: irrational.', 'A pattern is not enough. The same block must come again and again.'),
      s(r`(vi) The decimal ends, so it is rational: $\frac{23560185612239874790120}{10^{21}} = \frac{589004640305996869753}{25000000000000000000}$`, 'There are 21 digits after the point. Divide both numbers by 40.'),
    ],
    answer: r`Rational: (i) 9, (iii) $\frac{1}{3}$, (iv) $\frac{4115}{33333}$, (vi) $\frac{589004640305996869753}{25000000000000000000}$. Irrational: (ii) and (v).`,
  },
  {
    id: '35-4',
    label: 'Question 4',
    q: [r`The number $0.\overline{9}$ (which means 0.99999 …) is a rational number. Using algebra (let $x = 0.\overline{9}$, multiply by 10, and subtract), explain why $0.\overline{9}$ is exactly equal to 1.`],
    idea: 'Multiply by 10. Then the endless parts are the same.',
    steps: [s(r`$x = 0.\overline{9}$ and $10x = 9.\overline{9}$`), s('Subtract: $9x = 9$. So $x = 1$.'), s(r`Another way: $\frac{1}{3} = 0.\overline{3}$. Three times this is $1 = 0.\overline{9}$.`), s('If two numbers are different, there is a number between them, for example their average. But no number fits between 0.999… and 1.', 'So they are the same number with two names.')],
    answer: r`$0.\overline{9} = 1$, exactly.`,
    proofs: P.nines,
  },
  {
    id: '35-5',
    label: 'Question 5',
    star: true,
    q: [r`We have seen that the repeating block of $\frac{1}{7}$ is a cyclic number. Try to find more numbers ($n$) whose reciprocals ($\frac{1}{n}$) produce decimals with repeating blocks that are cyclic.`],
    idea: r`For $\frac{1}{7}$ all remainders 1 to 6 appear. Look for an $n$ where all remainders from 1 to $n - 1$ appear.`,
    steps: [
      s('If all $n - 1$ remainders appear, then each fraction $\\frac{k}{n}$ starts at another place of the same ring. So the block is cyclic.'),
      s(r`Test the primes after 7. 11 has the block 09 (2 digits) and 13 has 6 digits: too short. **17** has all 16 digits: $\frac{1}{17} = 0.\overline{0588235294117647}$.`),
      s(r`**19** has all 18 digits: $\frac{1}{19} = 0.\overline{052631578947368421}$.`),
      s('Below 100 these numbers work: 7, 17, 19, 23, 29, 47, 59, 61, 97.', 'They are all prime. Nobody has proved so far that there are infinitely many of them.'),
    ],
    answer: 'For example 17, 19 and 23. Below 100: 7, 17, 19, 23, 29, 47, 59, 61, 97.',
  },
]

/* ---------------- End-of-chapter exercises ---------------- */
const conv = (part: string, x: string, ...lines: string[]) => s(`(${part}) $x = ${x}$. ${lines.join(' ')}`)
export const exEnd: Solution[] = [
  {
    id: 'e1',
    label: 'Question 1',
    q: ['Convert the following rational numbers in the form of a terminating decimal or non-terminating and repeating decimal, whichever the case may be, by the process of long division:', r`(i) $\frac{3}{50}$  (ii) $\frac{2}{9}$`],
    idea: 'Divide, and watch the remainders.',
    steps: [s(r`(i) $\frac{3}{50} = 0.06$. The remainder 0 appears, so the decimal terminates.`, undefined, <Div p={3} q={50} />), s(r`(ii) $\frac{2}{9} = 0.\overline{2}$. The remainder 2 comes back at once, so the digit 2 repeats.`, undefined, <Div p={2} q={9} />)],
    answer: r`(i) 0.06, terminating  (ii) $0.\overline{2}$, non-terminating and repeating`,
  },
  {
    id: 'e2',
    label: 'Question 2',
    q: [r`Prove that $\sqrt{5}$ is an irrational number.`],
    idea: r`Proof by contradiction, as for $\sqrt{2}$. Here we look at divisibility by 5.`,
    steps: [s(r`Suppose $\sqrt{5} = \frac{p}{q}$ in lowest terms. Then $p^2 = 5q^2$.`), s('So 5 divides $p^2$, and then 5 divides $p$.', 'The full proof shows why.'), s('Put $p = 5k$: $25k^2 = 5q^2$, so $q^2 = 5k^2$. Then 5 divides $q$ too.'), s('So $p$ and $q$ have the common factor 5. But the fraction was in lowest terms. This is a contradiction.')],
    answer: r`$\sqrt{5}$ is irrational.`,
    proofs: P.root5,
  },
  {
    id: 'e3',
    label: 'Question 3',
    q: [r`Convert the following decimal numbers in the form of $\frac{p}{q}$.`, r`(i) 12.6  (ii) 0.0120  (iii) $3.0\overline{52}$  (iv) $1.2\overline{35}$  (v) $0.\overline{23}$`, r`(vi) $2.0\overline{5}$  (vii) $2.12\overline{5}$  (viii) $3.12\overline{5}$  (ix) $2.\overline{1625}$`],
    idea: 'Terminating: use 10, 100, … as the denominator. Repeating: make two equations with the same endless part, and subtract.',
    steps: [
      s(r`(i) $12.6 = \frac{126}{10} = \frac{63}{5}$`),
      s(r`(ii) $0.0120 = \frac{12}{1000} = \frac{3}{250}$`, 'The last zero does not change the value.'),
      conv('iii', r`3.0\overline{52}`, r`$1000x = 3052.\overline{52}$ and $10x = 30.\overline{52}$. Subtract: $990x = 3022$, so $x = \frac{3022}{990} = \frac{1511}{495}$`),
      conv('iv', r`1.2\overline{35}`, r`$1000x = 1235.\overline{35}$ and $10x = 12.\overline{35}$. Subtract: $990x = 1223$, so $x = \frac{1223}{990}$`),
      conv('v', r`0.\overline{23}`, r`$100x = 23.\overline{23}$. Subtract: $99x = 23$, so $x = \frac{23}{99}$`),
      conv('vi', r`2.0\overline{5}`, r`$100x = 205.\overline{5}$ and $10x = 20.\overline{5}$. Subtract: $90x = 185$, so $x = \frac{185}{90} = \frac{37}{18}$`),
      conv('vii', r`2.12\overline{5}`, r`$1000x = 2125.\overline{5}$ and $100x = 212.\overline{5}$. Subtract: $900x = 1913$, so $x = \frac{1913}{900}$`),
      conv('viii', r`3.12\overline{5}`, r`$1000x = 3125.\overline{5}$ and $100x = 312.\overline{5}$. Subtract: $900x = 2813$, so $x = \frac{2813}{900}$`),
      conv('ix', r`2.\overline{1625}`, r`$10000x = 21625.\overline{1625}$. Subtract: $9999x = 21623$, so $x = \frac{21623}{9999}$`),
    ],
    answer: r`(i) $\frac{63}{5}$  (ii) $\frac{3}{250}$  (iii) $\frac{1511}{495}$  (iv) $\frac{1223}{990}$  (v) $\frac{23}{99}$  (vi) $\frac{37}{18}$  (vii) $\frac{1913}{900}$  (viii) $\frac{2813}{900}$  (ix) $\frac{21623}{9999}$`,
  },
  {
    id: 'e4',
    label: 'Question 4',
    q: ['Locate the following rational numbers on the number line.', r`(i) 0.532  (ii) $1.1\overline{5}$`],
    idea: 'Zoom in: each digit divides the part before into 10 equal parts.',
    steps: [
      s('(i) 0.532 lies between 0.5 and 0.6. Divide this part into 10 equal parts: it lies between 0.53 and 0.54. Divide again: it is the second mark after 0.53.', undefined, (
        <>
          <NumLine lo={0} hi={1} step={0.1} title="0.532 between 0.5 and 0.6" marks={[{ x: 0.532, t: '0.532', up: true }]} />
          <NumLine lo={0.5} hi={0.6} step={0.01} title="0.532 between 0.53 and 0.54" marks={[{ x: 0.532, t: '0.532', up: true }]} />
          <NumLine lo={0.53} hi={0.54} step={0.001} title="0.532 on the second mark after 0.53" marks={[{ x: 0.532, t: '0.532', up: true }]} />
        </>
      )),
      s(r`(ii) Here zooming never ends: 1.1, 1.15, 1.155, … But as a fraction it is easy: $90x = 115 - 11 = 104$, so $1.1\overline{5} = \frac{104}{90} = \frac{52}{45} = 1\frac{7}{45}$.`),
      s('Divide the part between 1 and 2 into 45 equal parts. Our number is the 7th mark after 1.', 'This is the exact place.', <NumLine lo={1} hi={2} parts={45} title="1.1555… on the 7th of 45 parts" marks={[{ x: 52 / 45, t: '52/45', up: true, c: DEEP }]} />),
    ],
    answer: r`(i) Between 0.53 and 0.54, on the 2nd of ten parts  (ii) $\frac{52}{45}$: on the 7th of 45 equal parts between 1 and 2`,
  },
  {
    id: 'e5',
    label: 'Question 5',
    q: ['Find 6 rational numbers between 3 and 4.'],
    idea: 'For 6 numbers we need 7 equal parts.',
    steps: [s(r`$3 = \frac{21}{7}$ and $4 = \frac{28}{7}$`), s(r`Between 21 and 28 there are exactly 6 integers: 22, 23, 24, 25, 26, 27.`)],
    answer: r`For example $\frac{22}{7}, \frac{23}{7}, \frac{24}{7}, \frac{25}{7}, \frac{26}{7}, \frac{27}{7}$`,
  },
  {
    id: 'e6',
    label: 'Question 6',
    q: [r`Find 5 rational numbers between $\frac{2}{5}$ and $\frac{3}{5}$.`],
    idea: 'Between 2 and 3 there is no integer. So make the denominator 6 times larger.',
    steps: [s(r`$\frac{2}{5} = \frac{12}{30}$ and $\frac{3}{5} = \frac{18}{30}$`), s('The integers between 12 and 18 are 13, 14, 15, 16, 17.')],
    answer: r`For example $\frac{13}{30}, \frac{14}{30}, \frac{15}{30}, \frac{16}{30}, \frac{17}{30}$`,
  },
  {
    id: 'e7',
    label: 'Question 7',
    q: [r`Find 5 rational numbers between $\frac{1}{6}$ and $\frac{2}{5}$.`],
    idea: '30 is a common denominator.',
    steps: [s(r`$\frac{1}{6} = \frac{5}{30}$ and $\frac{2}{5} = \frac{12}{30}$`), s('Between 5 and 12 there are six integers: 6, 7, 8, 9, 10, 11. Choose five of them.')],
    answer: r`For example $\frac{6}{30}, \frac{7}{30}, \frac{8}{30}, \frac{9}{30}, \frac{10}{30}$`,
  },
  {
    id: 'e8',
    label: 'Question 8',
    q: [r`If $\frac{x}{3} + \frac{x}{5} = \frac{16}{15}$, find the rational number $x$.`],
    idea: 'Write the left side with the denominator 15.',
    steps: [s(r`$\frac{5x}{15} + \frac{3x}{15} = \frac{8x}{15}$`), s(r`$\frac{8x}{15} = \frac{16}{15}$, so $8x = 16$ and $x = 2$.`, 'Equal denominators, so the numerators are equal.')],
    answer: '$x = 2$',
    check: r`$\frac{2}{3} + \frac{2}{5} = \frac{10}{15} + \frac{6}{15} = \frac{16}{15}$`,
  },
  {
    id: 'e9',
    label: 'Question 9',
    q: [r`Let $a$ and $b$ be two non-zero rational numbers such that $a + \frac{1}{b} = 0$. Without assigning any numerical values, determine whether $ab$ is positive or negative. Justify your answer.`],
    idea: 'Multiply the equation by $b$.',
    steps: [s(r`$a + \frac{1}{b} = 0$. Multiply both sides by $b$: $ab + 1 = 0$.`, r`$b \neq 0$`), s('So $ab = -1$. This is negative.')],
    answer: '$ab$ is negative. It is always exactly −1.',
    proofs: P.negativeProduct,
  },
  {
    id: 'e10',
    label: 'Question 10',
    q: [r`A rational number has a terminating decimal expansion whose last non-zero digit occurs in the 4th decimal place. Show that such a number can be written in the form $\frac{p}{10^4}$, where $p$ is an integer not divisible by 10. Is it necessary that the denominator of this rational number, when written in the lowest form, is divisible by $2^4$ or $5^4$? Give reasons.`],
    idea: 'Move the decimal point 4 places. Then ask which factors can be cancelled.',
    steps: [s(r`An example: $0.0375 = \frac{375}{10^4} = \frac{3}{80}$, and $80 = 2^4 \times 5$.`), s(r`Another one: $0.0016 = \frac{16}{10^4} = \frac{1}{625}$, and $625 = 5^4$.`), s('In general, $p$ does not end in 0. So 2 and 5 cannot both be factors of $p$. So all four factors 2, or all four factors 5, remain in the denominator.')],
    answer: 'Yes, it is necessary. The lowest denominator is always divisible by $2^4$ or by $5^4$.',
    proofs: P.fourPlaces,
  },
  {
    id: 'e11',
    label: 'Question 11',
    q: [r`Without performing division, determine whether the decimal expansion of $\frac{18}{125}$ is terminating or non-terminating. If it terminates, state the number of decimal places.`],
    idea: '$125 = 5^3$',
    steps: [s('18 and 125 have no common factor. The denominator $5^3$ has only the prime factor 5. So the decimal terminates.'), s(r`Multiply by $2^3$: $\frac{18 \times 8}{125 \times 8} = \frac{144}{1000} = 0.144$`, '$5^3 \\times 2^3 = 10^3$')],
    answer: 'It terminates after 3 decimal places (0.144).',
  },
  {
    id: 'e12',
    label: 'Question 12',
    q: [r`A rational number in its lowest form has denominator $2^3 \times 5$. How many decimal places will its decimal expansion have? Explain your answer.`],
    idea: 'We need equally many factors 2 and 5 to get a power of 10.',
    steps: [s(r`There are three factors 2, but only one factor 5. Multiply by $5^2$: $2^3 \times 5^3 = 10^3$.`), s(r`So the number is $\frac{p \times 25}{1000}$. It needs at most 3 places.`), s(r`It needs all 3: $p$ is odd, because the fraction is in lowest form. So $25p$ is odd and does not end in 0.`, r`For example $\frac{1}{40} = 0.025$ and $\frac{7}{40} = 0.175$.`)],
    answer: 'Exactly 3 decimal places: the larger one of the two exponents 3 and 1',
  },
  {
    id: 'e13',
    label: 'Question 13',
    star: true,
    q: [r`Let $a = \frac{7}{12}$ and $b = \frac{5}{6}$. Express both $a$ and $b$ in the form $\frac{k_1}{m}$ and $\frac{k_2}{m}$ where $k_1$, $k_2$ and $m$ are integers and $k_2 - k_1 > 6$. Using the same denominator $m$, write exactly five distinct rational numbers lying between $a$ and $b$ keeping an integer numerator. Explain why the condition $k_2 - k_1 > n + 1$ is necessary to find $n$ such rational numbers between the two rational numbers $a$ and $b$ using this method.`],
    idea: 'With the denominator 12 the numerators are 7 and 10. The difference 3 is too small, so make the denominator larger.',
    steps: [
      s(r`$\frac{7}{12}$ and $\frac{5}{6} = \frac{10}{12}$: the difference is 3. Multiply by 3: $a = \frac{21}{36}$ and $b = \frac{30}{36}$. Now $k_2 - k_1 = 9 > 6$.`),
      s(r`Between 21 and 30 there are 8 integers. Choose five: $\frac{22}{36}, \frac{23}{36}, \frac{24}{36}, \frac{25}{36}, \frac{26}{36}$.`),
      s('Why do we need a large difference? Strictly between $k_1$ and $k_2$ there are exactly $k_2 - k_1 - 1$ integers. For $n$ numbers we need $k_2 - k_1 - 1 \\geq n$.'),
      s(r`**The book is a little too strict.** We need $k_2 - k_1 \geq n + 1$, and not “$> n + 1$”. Example: $a = \frac{14}{24}$ and $b = \frac{20}{24}$. The difference is 6, not more than 6. But $\frac{15}{24}, \frac{16}{24}, \frac{17}{24}, \frac{18}{24}, \frac{19}{24}$ are exactly five numbers.`, 'So “> n + 1” is enough, but it is not necessary.'),
    ],
    answer: r`$a = \frac{21}{36}$, $b = \frac{30}{36}$; for example $\frac{22}{36}, \frac{23}{36}, \frac{24}{36}, \frac{25}{36}, \frac{26}{36}$. There are $k_2 - k_1 - 1$ integers between, so we need $k_2 - k_1 \geq n + 1$.`,
    proofs: P.gapCount,
  },
  {
    id: 'e14',
    label: 'Question 14',
    star: true,
    q: ['Three rational numbers $x, y, z$ satisfy $x + y + z = 0$ and $xy + yz + zx = 0$. Show that all the rational numbers $x, y, z$ must be simultaneously zero.'],
    idea: 'Square the first equation. Then the second one appears.',
    steps: [s('$(x + y + z)^2 = x^2 + y^2 + z^2 + 2(xy + yz + zx)$'), s('With the two given equations: $0 = x^2 + y^2 + z^2 + 0$.'), s('Squares are never negative. Their sum can only be 0 if each square is 0.')],
    answer: '$x = y = z = 0$',
    proofs: P.allZero,
  },
  {
    id: 'e15',
    label: 'Question 15',
    star: true,
    q: [r`Show that the rational number $\frac{(a + b)}{2}$ lies between the rational numbers $a$ and $b$.`],
    idea: 'Start with $a < b$. Add $a$ on both sides, and then add $b$ on both sides.',
    steps: [s('The book does not say it, but $a$ and $b$ must be different. We may take $a < b$.', r`If $a = b$, then $\frac{a + b}{2} = a$, and nothing lies between.`), s(r`$a + a < a + b$ gives $a < \frac{a + b}{2}$.`), s(r`$a + b < b + b$ gives $\frac{a + b}{2} < b$.`, undefined, <NumLine lo={0} hi={8} names={() => null} title="The average in the middle" marks={[{ x: 2, t: 'a', c: BLUE }, { x: 4, t: '(a + b) : 2', c: RED, up: true }, { x: 6, t: 'b', c: BLUE }]} />)],
    answer: r`For $a < b$: $a < \frac{a + b}{2} < b$.`,
    proofs: P.average,
  },
  {
    id: 'e16',
    label: 'Question 16',
    q: ['Find the lengths of the hypotenuses of all the right triangles in Fig. 3.14 which is referred to as the square root spiral.'],
    fig: <Spiral n={10} labels={false} />,
    idea: 'Begin with the triangle that has two sides of length 1. Each hypotenuse is a side of the next triangle.',
    steps: [
      s(r`Triangle 1: $\sqrt{1^2 + 1^2} = \sqrt{2}$`),
      s(r`Triangle 2: $\sqrt{(\sqrt{2})^2 + 1^2} = \sqrt{3}$`),
      s(r`Triangle 3: $\sqrt{(\sqrt{3})^2 + 1^2} = \sqrt{4} = 2$`),
      s('The number under the root grows by 1 each time. There are 10 triangles in the figure.', undefined, <Spiral n={10} />),
      s(r`So the last hypotenuse is $\sqrt{11}$.`),
    ],
    answer: r`$\sqrt{2}, \sqrt{3}, \sqrt{4} = 2, \sqrt{5}, \sqrt{6}, \sqrt{7}, \sqrt{8}, \sqrt{9} = 3, \sqrt{10}, \sqrt{11}$`,
    proofs: P.spiral,
  },
]

/* ---------------- Think and Reflect ---------------- */
const think: Solution[] = [
  {
    id: 't1',
    label: 'Page 46: minus times minus',
    q: ['Why does a negative times a negative equal a positive?'],
    idea: 'Think of a debt that is taken away.',
    steps: [s(r`$(-3) \times 4$: you get 4 debts of ₹3. You are ₹12 poorer.`), s(r`$(-3) \times (-4)$: 4 debts of ₹3 are taken away. You are ₹12 richer.`), s('The story explains the meaning. The proof below shows that there is no other choice if the distributive law is to stay true.')],
    answer: 'To take away debts makes you richer. So the product of two negative numbers is positive.',
    proofs: P.debtTimesDebt,
  },
  {
    id: 't2',
    label: 'Page 47: why must q not be 0?',
    q: [r`Can you explain why we need $q \neq 0$ in the definition of a rational number?`],
    idea: 'A division is the reverse of a multiplication.',
    steps: [s(r`Suppose $\frac{5}{0}$ were a number $x$. Then $x \times 0 = 5$. But every number times 0 is 0. So there is no such $x$.`), s(r`Suppose $\frac{0}{0}$ were a number $x$. Then $x \times 0 = 0$. This is true for every $x$. So there is no single answer.`)],
    answer: 'With q = 0 there is either no answer or no single answer. So a fraction with the denominator 0 has no meaning.',
  },
  {
    id: 't3',
    label: 'Page 49: denominators and the distributive law',
    q: ['1. While adding or subtracting two rational numbers having different denominators, how will you make the denominators equal?', '2. Verify the distributive law for rational numbers.'],
    idea: 'Equivalent fractions have the same value, but other denominators.',
    steps: [s(r`(1) Find a common multiple of the two denominators. Then multiply numerator and denominator of each fraction by the right number. For $\frac{5}{6}$ and $\frac{1}{4}$ we use 12: $\frac{10}{12}$ and $\frac{3}{12}$.`, r`The product of the denominators always works: $\frac{a}{b} + \frac{c}{d} = \frac{ad + bc}{bd}$. The smallest common multiple keeps the numbers small.`), s(r`(2) An example with $p = \frac{1}{2}$, $q = \frac{1}{3}$, $r = -\frac{3}{4}$. Left: $\frac{1}{2}\left(\frac{4}{12} - \frac{9}{12}\right) = -\frac{5}{24}$. Right: $\frac{1}{6} - \frac{3}{8} = \frac{4}{24} - \frac{9}{24} = -\frac{5}{24}$.`), s('An example is not a proof. The proof for all rational numbers is below.')],
    answer: '1. Use a common multiple of the denominators.  2. Both sides are always equal.',
    proofs: P.distributive,
  },
  {
    id: 't4',
    label: 'Page 51: 8/5 and −7/4',
    q: [r`Try and represent $\frac{8}{5}$ and $-\frac{7}{4}$ on a number line.`],
    idea: 'Write them as mixed numbers.',
    steps: [s(r`$\frac{8}{5} = 1\frac{3}{5}$: divide the part between 1 and 2 into 5 equal parts, and go 3 parts to the right of 1.`, undefined, <NumLine lo={-2} hi={2} parts={5} title="8/5 on the number line" marks={[{ x: 1.6, t: '8/5', up: true, c: BLUE }]} />), s(r`$-\frac{7}{4} = -1\frac{3}{4}$: divide the part between −2 and −1 into 4 equal parts, and go 3 parts to the left of −1.`, undefined, <NumLine lo={-2} hi={2} parts={4} title="−7/4 on the number line" marks={[{ x: -1.75, t: '−7/4', up: true, c: RED }]} />)],
    answer: r`$\frac{8}{5}$ lies between 1 and 2, and $-\frac{7}{4}$ lies between −2 and −1.`,
  },
  {
    id: 't5',
    label: 'Page 55: the other roots',
    q: [r`Try to prove the irrationality of $\sqrt{3}$ using the approach of proof by contradiction. Will the same approach work for $\sqrt{5}$, $\sqrt{7}$, or $\sqrt{10}$?`],
    idea: 'Replace “even” by “divisible by 3”.',
    steps: [s(r`For $\sqrt{3}$ the same steps work. We only need: if 3 divides $p^2$, then 3 divides $p$.`), s(r`For $\sqrt{5}$ and $\sqrt{7}$ it works in the same way, because 5 and 7 are prime.`), s(r`10 is not prime, but the approach still works. $p^2 = 10q^2$ is even, so $p = 2k$. Then $2k^2 = 5q^2$. So $5q^2$ is even, and $q$ is even too.`, 'We only use the factor 2 of 10.'), s(r`It does not work for $\sqrt{4}$. From $p^2 = 4q^2$ we get that $p$ is even, but nothing about $q$. This is good, because $\sqrt{4} = 2$ is rational!`)],
    answer: r`Yes, it works for all of them, and for each $\sqrt{n}$ where $n$ is not a perfect square.`,
    proofs: [...P.root3, ...P.rootN],
  },
  {
    id: 't6',
    label: 'Page 56: lengths √3, √5 and √n',
    q: [r`Try to extend this method for constructing line segments of lengths $\sqrt{3}$ and $\sqrt{5}$ using a ruler and a compass. Generalise this method to construct a line segment of any length of the form $\sqrt{n}$, where $n$ is a positive integer.`],
    idea: 'Use the last hypotenuse as a side of the next triangle.',
    steps: [s(r`OB has the length $\sqrt{2}$. Draw a perpendicular on OB through B. Mark D on it with BD = 1. Then $OD = \sqrt{2 + 1} = \sqrt{3}$.`), s(r`Two more steps give $\sqrt{4}$ and $\sqrt{5}$. There is also a shortcut: legs 2 and 1 give $\sqrt{4 + 1} = \sqrt{5}$.`), s(r`In general, legs $\sqrt{n - 1}$ and 1 give the hypotenuse $\sqrt{n}$. Put the compass at O, and turn this length onto the number line.`, undefined, <Spiral n={4} turned />)],
    answer: r`Each new right triangle with a side of length 1 takes us from $\sqrt{n - 1}$ to $\sqrt{n}$. So every $\sqrt{n}$ can be constructed.`,
    proofs: P.spiral,
  },
  {
    id: 't7',
    label: 'Page 57: 10/3 and 11/12',
    q: [r`Try to find the decimal expansions of $\frac{10}{3}$ and $\frac{11}{12}$. What do you observe about the repetition of the digits after the decimal point?`],
    idea: 'Divide, and watch where the repeating block begins.',
    steps: [s(r`$\frac{10}{3} = 3.\overline{3}$: the block begins directly after the decimal point.`, undefined, <Div p={10} q={3} />), s(r`$\frac{11}{12} = 0.91\overline{6}$: two digits, 9 and 1, do not repeat. Then 6 repeats.`, undefined, <Div p={11} q={12} />), s(r`$12 = 2^2 \times 3$. The factor 3 makes the decimal repeat. The two factors 2 make two digits before the block.`)],
    answer: r`$3.\overline{3}$ is pure repeating. In $0.91\overline{6}$ the repetition begins only after two digits.`,
  },
  {
    id: 't8',
    label: 'Page 58: which decimals terminate?',
    q: [r`The decimal expansion of $\frac{p}{q}$ will be terminating precisely when the prime factors of $q$ are only 2, only 5 or both 2 and 5. Can you explain why?`],
    idea: '10 = 2 × 5. So powers of 10 contain only the primes 2 and 5.',
    steps: [s('If $q$ has only the factors 2 and 5, we can multiply until we get a power of 10.'), s('“Precisely when” also says: if there is another prime factor, the decimal does not terminate. The book does not explain this direction. The proof below does.')],
    answer: 'A decimal terminates exactly when we can write the fraction with a denominator 10, 100, 1000, …',
    proofs: P.terminating,
  },
  {
    id: 't9',
    label: 'Page 64: the square root of −1',
    q: ['What is the square root of −1?'],
    idea: 'What sign can a square have?',
    steps: [s('The square of a positive number is positive. The square of a negative number is positive too. And $0^2 = 0$.'), s('So no real number has the square −1.'), s('Mathematicians invented a new number $i$ with $i^2 = -1$. It does not lie on the number line.')],
    answer: 'There is no real square root of −1. It is a new number, $i$.',
  },
]

export const solutionSets: SolutionSet[] = [
  { slug: '3.1', tab: 'Set 3.1', title: 'Exercise Set 3.1: Counting', page: 'page 43', items: ex31 },
  { slug: '3.2', tab: 'Set 3.2', title: 'Exercise Set 3.2: Integers', page: 'page 46', items: ex32 },
  { slug: '3.3', tab: 'Set 3.3', title: 'Exercise Set 3.3: Rational numbers', page: 'pages 49–50', items: ex33 },
  { slug: '3.4', tab: 'Set 3.4', title: 'Exercise Set 3.4: The number line', page: 'pages 52–53', items: ex34 },
  { slug: '3.5', tab: 'Set 3.5', title: 'Exercise Set 3.5: Decimals', page: 'pages 61–62', items: ex35 },
  { slug: 'end', tab: 'End of chapter', title: 'End-of-chapter exercises', page: 'pages 64–66', items: exEnd },
  { slug: 'gaps', tab: 'Gaps filled', title: 'Gaps in the textbook, filled', page: 'pages 41–67', items: gaps },
  { slug: 'think', tab: 'Think and Reflect', title: 'Think and Reflect', page: 'pages 46–64', items: think },
]
