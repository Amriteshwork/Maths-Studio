import { MeanLine } from '../../components/Charts'
import type { Solution } from '../../components/WorkedSolutions'
import * as P from './proofs'

const r = String.raw

/** Places where the chapter leaves something open, with the missing part. */
export const gaps: Solution[] = [
  {
    id: 'gap-1',
    label: 'Pages 9 and 10: any number of groups',
    q: ['The book proves the formula for the combined average for two groups and states it for three. Does it work for any number of groups?'],
    idea: 'Average × number gives back the sum of each group.',
    steps: [{ t: 'Nothing in the argument depends on the number of groups. We add up as many sums as there are groups.' }],
    answer: 'Yes, for any number of groups.',
    proofs: P.combined,
  },
  {
    id: 'gap-2',
    label: 'Page 10: when exactly may we average the averages?',
    q: ['The book shows that equal sizes are enough. Are equal sizes also necessary?'],
    idea: 'Set the two formulas equal, and factorise.',
    steps: [{ t: 'For two groups we get the condition $(a - b)(n - m) = 0$.' }, { t: 'So there are two cases: the sizes are equal ($n = m$), or the averages are equal ($a = b$).' }, { t: 'With three or more groups it can also work by chance. For example, groups of sizes 1, 2, 1 with the averages 10, 20, 30: the combined average is $\\frac{10 + 40 + 30}{4} = 20$, and the simple average is 20 too.' }],
    answer: 'For two groups: exactly when the sizes are equal **or** the averages are equal.',
    proofs: P.averageOfAverages,
  },
  {
    id: 'gap-3',
    label: 'Pages 10 and 14: two small misprints',
    q: [r`Page 10 writes $\frac{12.8 + 15.8 + 18}{3} = \frac{46.63}{3} = 15.53$. Page 14 writes $\frac{60 + 64 + 73}{3} = 65.6$ percent. Are these correct?`],
    idea: 'Calculate again.',
    steps: [{ t: r`$12.8 + 15.8 + 18 = 46.6$, and not 46.63. The result $46.6 \div 3 \approx 15.53$ is right.` }, { t: r`$60 + 64 + 73 = 197$ and $197 \div 3 = 65.666\ldots$ Rounded to one decimal this is 65.7, and not 65.6.` }],
    answer: 'Read **46.6** on page 10 and **65.7%** on page 14.',
  },
  {
    id: 'gap-4',
    label: 'Pages 11 and 12: “closer to the larger quantity”',
    q: ['The book says that the concentration of a mixture is closer to that of the larger quantity. How much closer? And can the result ever lie outside the given values?'],
    idea: 'Measure the distances from the weighted mean to the two values.',
    steps: [
      { t: 'In Example 4 the weights are 500 and 200. The distances from the mean to 10 and to 20 are in the ratio 200 : 500. So the mean is closer to 10.', fig: <MeanLine title="Lemonade" min={5} max={25} unit="%" items={[{ label: '500 mL', x: 10, w: 500 }, { label: '200 mL', x: 20, w: 200 }]} /> },
      { t: r`Check: the distance to 10 is $\frac{2}{7}$ of the way from 10 to 20, so the mean is $10 + \frac{20}{7} \approx 12.86$.` },
      { t: 'This is the law of the seesaw: the heavier side sits closer to the balance point.' },
      { t: 'The weights must be positive. A weight of 0 means that the value does not count, and the sum of the weights must not be 0.' },
    ],
    answer: 'The distances are in the **opposite** ratio of the weights. The weighted mean always lies between the smallest and the largest value.',
    proofs: P.between,
  },
  {
    id: 'gap-5',
    label: 'Page 17: the minus signs in Question 7',
    q: [r`In options (b), (c) and (d) the book prints “$= -14.925$”.`],
    idea: 'Can an average weight be negative?',
    steps: [{ t: 'All the langurs have positive weights. So their average is positive, and the minus sign cannot be right.' }, { t: 'Without it, (b) is correct, because $x + y = 60$. Options (c) and (d) stay wrong.' }],
    answer: 'Read “$= 14.925$”. Then **(a) and (b)** are correct. As printed, only (a) is.',
  },
  {
    id: 'gap-6',
    label: 'Pages 18 and 20: a week or a month?',
    q: ['Table 10.2 gives the “average weekly expenditure” of three families. Fig. 10.2 shows the same numbers as “expenditure of three families in a month”.'],
    idea: 'Does any answer depend on it?',
    steps: [{ t: 'The numbers are the same, so one of the two titles is wrong. The book does not say which.' }, { t: 'All the questions compare amounts or shares. These do not change if we read “week” or “month” in both places.' }],
    answer: 'The titles do not agree, but all the answers stay the same.',
  },
  {
    id: 'gap-7',
    label: 'Page 25: Naveen’s monsoon and winter',
    q: ['The text says: “For Naveen’s garden: 40% in summer, 35% in monsoon, and 25% in winter.” The chart on page 24 shows something else.'],
    idea: 'Compare with the chart and with Cases 1 and 2.',
    steps: [{ t: 'The chart shows 25% for the monsoon and 35% for the winter.' }, { t: r`Case 1 confirms the chart: $\frac{30}{120} \times 100 = 25$ percent in the monsoon and $\frac{42}{120} \times 100 = 35$ percent in winter.` }, { t: 'None of the four statements (i) to (iv) is affected.' }],
    answer: 'The text swaps the two values. Correct: **25% in the monsoon and 35% in winter**.',
  },
  {
    id: 'gap-8',
    label: 'Page 26: why can’t we go back from a 100% chart?',
    q: ['The chapter summary says that a 100% stacked bar chart can be made from a stacked bar chart, “but not vice versa”. Why?'],
    idea: 'Find two different stacked charts with the same shares.',
    steps: [{ t: 'Double every part of a bar. Every amount changes, but every share stays the same.' }, { t: 'So the 100% chart looks the same for both, and it cannot tell us which one was meant.' }, { t: 'If the total of each bar is given too, we can go back: part = share × total ÷ 100.' }],
    answer: 'Many different stacked charts have the same 100% chart. With the totals we can go back, and without them we cannot.',
    proofs: P.percentChart,
  },
  {
    id: 'gap-9',
    label: 'Page 27: the axis of Fig. 10.6',
    q: ['The left axis of Fig. 10.6 is marked 0%, 25%, 55%, 75%, 100%. And the parts of the first column add up to only 99%.'],
    idea: 'Which value lies halfway between 0% and 100%?',
    steps: [{ t: 'The mark beside 12 hours must be **50%**, because 12 is half of 24. “55%” is a misprint.' }, { t: r`Children: $38 + 13 + 22 + 26 = 99$. There is a very thin part without a number, for unpaid work. It is the missing 1%.` }, { t: 'The other columns add up to 100%.' }],
    answer: 'Read **50%** instead of 55%. The unlabelled thin strip in the first column is about 1%.',
  },
]
