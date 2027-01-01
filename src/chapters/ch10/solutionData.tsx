import type { ReactNode } from 'react'
import { MeanLine, StackedChart } from '../../components/Charts'
import type { Solution, SolutionSet, Step } from '../../components/WorkedSolutions'
import { BodyChart, BodyTable, DayByAge, DisabilityChart, FamilyStack, GoldLine, OrbitChart, PlayChart, PowerChart, SpeciesChart, Table } from './figures'
import { gaps } from './gaps'
import * as P from './proofs'

const r = String.raw
const s = (t: string, why?: string, fig?: ReactNode): Step => ({ t, why, fig })

/* ---------------- Exercise Set 10.1 ---------------- */
export const ex101: Solution[] = [
  {
    id: '101-1',
    label: 'Question 1',
    q: ['The average score of students on a test in Section A is 72 and that of students in Section B is 76. What is the combined average of both the sections, given that Section A has 30 students and Section B has 25 students?'],
    idea: 'Average × number of students gives the total score. Add the totals, then divide by all the students.',
    steps: [
      s(r`Total score of Section A: $72 \times 30 = 2160$.`),
      s(r`Total score of Section B: $76 \times 25 = 1900$.`),
      s(r`Total of all: $2160 + 1900 = 4060$. Number of students: $30 + 25 = 55$.`),
      s(r`Combined average: $\frac{4060}{55} \approx 73.82$.`, 'The simple average of 72 and 76 is 74. Section A is bigger, so the answer is pulled a little towards 72.'),
    ],
    answer: 'About **73.82**',
  },
  {
    id: '101-2',
    label: 'Question 2',
    q: [r`A farmer mixes three equal quantities of fertilisers. The first one contains $\frac{1}{10}$ nitrogen, the second contains $\frac{9}{50}$ nitrogen, and the third contains $\frac{3}{60}$ nitrogen. What is the fraction of nitrogen in the mixture?`],
    idea: 'The quantities are equal, so the simple average works.',
    steps: [
      s('Let each quantity be $y$. The mixture is $3y$.'),
      s(r`Nitrogen in the mixture: $\frac{1}{10}y + \frac{9}{50}y + \frac{3}{60}y$.`),
      s(r`Write the fractions with denominator 100: $\frac{10}{100} + \frac{18}{100} + \frac{5}{100} = \frac{33}{100}$.`, '3/60 = 1/20 = 5/100.'),
      s(r`Fraction of nitrogen: $\frac{33}{100}y \div 3y = \frac{11}{100}$.`, 'The y cancels, so the size of each quantity does not matter.'),
    ],
    answer: r`$\frac{11}{100}$, which is 11%`,
  },
  {
    id: '101-3',
    label: 'Question 3',
    q: ['(Śrīdharācārya, Pāṭīgaṇita, c. 750 CE) Varṇa was the measure of gold purity in ancient India. 16 varṇa meant pure gold, and $k$ varṇa meant that the alloy was $k/16$ gold. A goldsmith melts together three pieces of gold: 9 units at 12 varṇa, 5 units at 10 varṇa, and 17 units at 11 varṇa. Find the purity in varṇa of the combined gold.'],
    idea: 'The purity is a concentration. Use the weighted mean with the number of units as weights.',
    steps: [
      s(r`Multiply each purity by its weight: $12 \times 9 = 108$, $10 \times 5 = 50$, $11 \times 17 = 187$.`),
      s('Add: $108 + 50 + 187 = 345$.'),
      s('Total weight: $9 + 5 + 17 = 31$ units.'),
      s(r`Purity: $\frac{345}{31} \approx 11.13$ varṇa.`, undefined, <MeanLine title="Gold pieces" min={9} max={13} items={[{ label: '9 units', x: 12, w: 9 }, { label: '5 units', x: 10, w: 5 }, { label: '17 units', x: 11, w: 17 }]} unit=" varṇa" />),
    ],
    answer: 'About **11.13 varṇa**',
    check: 'In karat this is 11.13 × 24/16, about 16.7 karat',
  },
  {
    id: '101-4',
    label: 'Question 4',
    q: ['The average rainfall per day in the months of May, June, and July in a certain location are 3.5 mm, 10 mm and 8.7 mm respectively. Write an expression that gives their combined average.'],
    idea: 'The months do not have the same number of days. The days are the weights.',
    steps: [
      s('May has 31 days, June has 30 and July has 31.'),
      s(r`Total rain: $3.5 \times 31 + 10 \times 30 + 8.7 \times 31$.`),
      s('Total days: $31 + 30 + 31 = 92$.'),
      s(r`Combined average: $\frac{3.5 \times 31 + 10 \times 30 + 8.7 \times 31}{31 + 30 + 31}$ mm per day.`),
      s(r`Its value is $\frac{108.5 + 300 + 269.7}{92} = \frac{678.2}{92} \approx 7.37$ mm per day.`),
    ],
    answer: r`$\frac{31(3.5) + 30(10) + 31(8.7)}{92}$, about 7.37 mm per day`,
  },
  {
    id: '101-5',
    label: 'Question 5',
    q: ['Calculate the concentration of spice mix in these two scenarios.', '(i) A 100 mL kashayam with 5% spice mix, a 200 mL one with 10%, and a 300 mL one with 15% are combined.', '(ii) A 300 mL kashayam with 5% spice mix, a 200 mL one with 10%, and a 100 mL one with 15% are mixed.'],
    idea: 'Find the spice in each part, add, and divide by the total volume. Both totals are 600 mL.',
    steps: [
      s('(i) Spice: 5% of 100 is 5 mL, 10% of 200 is 20 mL, and 15% of 300 is 45 mL. Together: $5 + 20 + 45 = 70$ mL.'),
      s(r`Concentration: $\frac{70}{600} \times 100 \approx 11.67$ percent.`),
      s('(ii) Spice: 5% of 300 is 15 mL, 10% of 200 is 20 mL, and 15% of 100 is 15 mL. Together: $15 + 20 + 15 = 50$ mL.'),
      s(r`Concentration: $\frac{50}{600} \times 100 \approx 8.33$ percent.`, 'The same three concentrations give different answers, because the weights are different.'),
    ],
    answer: '(i) about **11.67%**  (ii) about **8.33%**',
  },
]

/* ---------------- Exercise Set 10.2 ---------------- */
export const ex102: Solution[] = [
  {
    id: '102-1',
    label: 'Question 1',
    q: [
      'Savitri’s marks in Kashmiri are: 35 out of 50 in internal tests, 44 out of 60 in the project, and 80 out of 100 in the final exam. The annual percentage score combines the internals, project, and final exam in the ratio 3 : 4 : 5. Which of the following expression(s) gives her annual score (as a percentage)?',
      r`(i) $\dfrac{35 \times 3 + 44 \times 4 + 80 \times 5}{3+4+5}$`,
      r`(ii) $\dfrac{\frac{35}{100} \times 3 + \frac{44}{100} \times 4 + \frac{80}{100} \times 5}{3+4+5}$`,
      r`(iii) $\dfrac{\frac{35}{50} \times 3 + \frac{44}{60} \times 4 + \frac{80}{100} \times 5}{3+4+5} \times 100$`,
      r`(iv) $\dfrac{\left(\frac{35}{50} \times 100\right) \times 3 + \left(\frac{44}{60} \times 100\right) \times 4 + \left(\frac{80}{100} \times 100\right) \times 5}{3+4+5}$`,
    ],
    idea: 'The tests have different maximum marks (50, 60, 100). Each score must first become a fraction or a percentage of its own maximum.',
    steps: [
      s('(i) is wrong. It mixes 35 out of 50 with 80 out of 100 as if all had the same maximum.'),
      s('(ii) is wrong. It divides every score by 100, but the first two tests are out of 50 and 60.'),
      s('(iii) is right. It uses the correct fractions, finds their weighted mean, and changes the result to a percentage at the end.'),
      s('(iv) is right. It changes each score to a percentage first, and then finds the weighted mean.', 'Multiplying every value by 100 before or after averaging gives the same result.'),
      s(r`The value is $\frac{70 \times 3 + 73.33 \times 4 + 80 \times 5}{12} \approx \frac{903.33}{12} \approx 75.28$ percent.`),
    ],
    answer: '**(iii) and (iv)**. Her annual score is about 75.28%.',
  },
]

/* ---------------- Exercise Set 10.3 ---------------- */
export const ex103: Solution[] = [
  {
    id: '103-1',
    label: 'Question 1',
    q: ['A stationery shop owner made ₹8000 selling books, of which 30% is the profit amount, and ₹1000 selling book covers, of which 50% is the profit amount. What is the percentage of profit on the total sales?'],
    idea: 'Find the profit in rupees from each. Then compare the total profit with the total sales.',
    steps: [
      s(r`Profit on books: $0.3 \times 8000 = 2400$ rupees.`),
      s(r`Profit on covers: $0.5 \times 1000 = 500$ rupees.`),
      s('Total profit: $2400 + 500 = 2900$. Total sales: $8000 + 1000 = 9000$.'),
      s(r`Percentage: $\frac{2900}{9000} \times 100 \approx 32.22$.`, 'It is close to 30%, because most of the sales came from books.'),
    ],
    answer: 'About **32.22%**',
  },
  {
    id: '103-2',
    label: 'Question 2',
    q: ['A white stork’s migration is tracked. The average daily distance travelled, calculated over 20 days, is 44.5 km. On the 21st day, it flew 55 km. What is the average daily distance travelled over these 21 days? Make a guess before you calculate.'],
    idea: '44.5 km stands for 20 days and 55 km for only 1 day. So guess a little more than 44.5.',
    steps: [s(r`Distance in the first 20 days: $44.5 \times 20 = 890$ km.`), s('Distance in 21 days: $890 + 55 = 945$ km.'), s(r`Average: $945 \div 21 = 45$ km.`)],
    answer: '**45 km** per day',
    check: 'Day 21 is 10.5 km above the old average. Shared over 21 days, that adds 0.5 km: 44.5 + 0.5 = 45 ✓',
  },
  {
    id: '103-3',
    label: 'Question 3',
    q: ['A 600 mL solution with 5% salt is mixed with a 300 mL solution with 8% sugar. What are the concentrations of salt and sugar in the mixture?', '(i) Salt: 5%, Sugar: 8%', '(ii) Salt: 13%, Sugar: 3%', '(iii) Salt: 6%, Sugar: 6%', '(iv) Salt: 5.55%, Sugar: 8.88%', '(v) Salt: 3.33%, Sugar: 2.67%', '(vi) Salt: 4.1%, Sugar: 7.08%'],
    idea: 'Mixing adds water to both. The amounts of salt and sugar stay the same, but the volume grows to 900 mL. So both percentages must fall.',
    steps: [
      s(r`Salt: 5% of 600 is $30$ units. In 900 mL: $\frac{30}{900} \times 100 \approx 3.33$ percent.`, 'The second solution has 0% salt.'),
      s(r`Sugar: 8% of 300 is $24$ units. In 900 mL: $\frac{24}{900} \times 100 \approx 2.67$ percent.`, 'The first solution has 0% sugar.'),
      s('Only option (v) matches. In fact, (v) is the only option in which salt is below 5% and sugar is below 4%.'),
    ],
    answer: '**(v)** Salt: 3.33%, Sugar: 2.67%',
  },
  {
    id: '103-4',
    label: 'Question 4',
    q: [r`At a panipuri (golgappa) stall, the concentration of spice in the pani (spiced water) was 8%. Many customers complained that it was too spicy. What quantity of regular water should be mixed into the 10 litres of pani so that the spice level is reduced to $\frac{3}{4}$th of the original concentration?`],
    idea: 'Adding water does not change the amount of spice. Only the total volume changes.',
    steps: [
      s(r`New concentration: $\frac{3}{4} \times 8 = 6$ percent.`),
      s(r`Spice in the pani: $0.08 \times 10 = 0.8$ litres.`),
      s(r`Let $w$ litres of water be added. Then $\frac{0.8}{10 + w} = 0.06$.`, 'Regular water has 0% spice.'),
      s(r`So $10 + w = \frac{0.8}{0.06} = \frac{40}{3}$, and $w = \frac{40}{3} - 10 = \frac{10}{3}$.`),
    ],
    answer: r`$\frac{10}{3}$ litres, which is about **3.33 litres**`,
    check: 'To get 3/4 of the concentration, the volume must become 4/3 of 10 L, which is 13.33 L ✓',
  },
  {
    id: '103-5',
    label: 'Question 5',
    q: ['In a physical fitness evaluation, the final marks combine the marks for strength, flexibility, and agility in the ratio 4 : 5 : 6. Rashi has scored 60, 65, and 70. Keerthi has scored 55, 65, and 75 respectively.', '(i) Find out whose total is more without calculating.', '(ii) What are their final marks?'],
    idea: 'Compare the two mark lists. Where do they differ, and which of those parts has more weight?',
    steps: [
      s('(i) Both have 65 in flexibility. Keerthi has 5 less in strength (weight 4) and 5 more in agility (weight 6).'),
      s('Agility has more weight, so Keerthi gains more than she loses. **Keerthi’s** total is more.'),
      s(r`(ii) Rashi: $\frac{60 \times 4 + 65 \times 5 + 70 \times 6}{15} = \frac{240 + 325 + 420}{15} = \frac{985}{15} \approx 65.67$.`),
      s(r`Keerthi: $\frac{55 \times 4 + 65 \times 5 + 75 \times 6}{15} = \frac{220 + 325 + 450}{15} = \frac{995}{15} \approx 66.33$.`),
    ],
    answer: '(i) Keerthi  (ii) Rashi: about **65.67**, Keerthi: about **66.33**',
  },
  {
    id: '103-6',
    label: 'Question 6',
    q: ['A restaurant collected ratings from 10 customers on a scale of 1 to 5. The table shows how many customers gave each rating. What is the average rating if the metrics are combined with the weights food : ambience : service = 6 : 5 : 4?'],
    fig: <Table head={['Rating', 5, 4, 3, 2, 1]} rows={[['Food', 5, 3, 2, 0, 0], ['Ambience', 0, 4, 5, 1, 0], ['Service', 1, 2, 2, 4, 1]]} />,
    idea: 'There are two rounds. First find the average rating of each metric. Then combine the three averages with the weights 6, 5, 4.',
    steps: [
      s(r`Food: $\frac{5 \times 5 + 4 \times 3 + 3 \times 2}{10} = \frac{43}{10} = 4.3$.`, 'The number of customers is the weight of each rating.'),
      s(r`Ambience: $\frac{4 \times 4 + 3 \times 5 + 2 \times 1}{10} = \frac{33}{10} = 3.3$.`),
      s(r`Service: $\frac{5 \times 1 + 4 \times 2 + 3 \times 2 + 2 \times 4 + 1 \times 1}{10} = \frac{28}{10} = 2.8$.`),
      s(r`Combine: $\frac{4.3 \times 6 + 3.3 \times 5 + 2.8 \times 4}{6 + 5 + 4} = \frac{25.8 + 16.5 + 11.2}{15} = \frac{53.5}{15} \approx 3.57$.`),
    ],
    answer: 'About **3.57** out of 5',
  },
  {
    id: '103-7',
    label: 'Question 7',
    q: [
      'The table shows the weight data of langurs in an animal facility. Without doing any computations, can you tell whether there are more male langurs or more female langurs? Or are they equal in number?',
      '(i) Which of the following expression(s) describes the given scenario?',
      r`(a) $\dfrac{16.5x + 13.8y}{x + y} = 14.925$`,
      r`(b) $\dfrac{16.5x + 13.8y}{60} = 14.925$`,
      r`(c) $\dfrac{16.5x + 13.8y}{2} = 14.925$`,
      r`(d) $\dfrac{16.5x + 13.8y}{16.5 + 13.8} = 14.925$`,
      '(ii) Find out how many male langurs are present.',
      '(iii) A female langur weighing 15.2 kg is admitted to the facility. What is the average weight of the female langurs after this?',
      '(iv) Two male langurs weighing 16.9 kg and 16.1 kg are released from the facility. What is the average weight of the male langurs after this?',
      '(v) Now, suppose one of the male langurs lost 1 kg of weight. What is the average weight of all the male langurs after this?',
    ],
    fig: (
      <>
        <Table head={['', 'Male langurs', 'Female langurs', 'All langurs']} rows={[['Average weight', '16.5 kg', '13.8 kg', '14.925 kg'], ['Number of langurs', '', '', '60']]} />
        <p className="small muted">The textbook prints “= –14.925” in (b), (c) and (d). A weight cannot be negative, so we have taken the minus sign as a misprint.</p>
      </>
    ),
    idea: 'The overall average lies closer to the average of the bigger group. For changes, work with totals.',
    steps: [
      s('Midway between 16.5 and 13.8 is 15.15. The overall average, 14.925, is below that, so it is closer to 13.8. There are **more females**.'),
      s('(i) Let there be $x$ males and $y$ females. The total weight is $16.5x + 13.8y$, and it must be divided by the number of langurs, $x + y$. So (a) is correct.'),
      s('Since $x + y = 60$, (b) says the same thing and is also correct. In (c) and (d) the divisor is not the number of langurs.', 'With the minus sign as printed, only (a) would be correct.'),
      s(r`(ii) Put $y = 60 - x$: $16.5x + 13.8(60 - x) = 14.925 \times 60 = 895.5$.`),
      s('So $2.7x + 828 = 895.5$, which gives $2.7x = 67.5$ and $x = 25$. There are 25 males and 35 females.'),
      s(r`(iii) Total weight of the females: $13.8 \times 35 = 483$ kg. New average: $\frac{483 + 15.2}{36} = \frac{498.2}{36} \approx 13.84$ kg.`),
      s(r`(iv) Total weight of the males: $16.5 \times 25 = 412.5$ kg. Two leave, with a total of $16.9 + 16.1 = 33$ kg.`),
      s(r`New average: $\frac{412.5 - 33}{23} = \frac{379.5}{23} = 16.5$ kg.`, 'The two that left also have the average 16.5 kg, so the average does not change.'),
      s(r`(v) The total falls by 1 kg: $\frac{379.5 - 1}{23} = \frac{378.5}{23} \approx 16.46$ kg.`, 'We use the 23 males left after part (iv). With all 25 males, the answer is also 16.46 after rounding.'),
    ],
    answer: 'More females. (i) (a), and also (b) without the misprint  (ii) **25**  (iii) **13.84 kg**  (iv) **16.5 kg**  (v) **16.46 kg**',
  },
  {
    id: '103-8',
    label: 'Question 8',
    q: [
      'Dorjee has collected 1 litre of water from the Dead Sea! Using the information in the table, answer the following questions. A calculator can be used if necessary.',
      '(i) What is the salinity of the mixture if he mixes 1 litre of water from the Dead Sea with 2 litres of purified drinking water?',
      '(ii) Is it possible to mix water from the Dead Sea and purified drinking water to get a mixture with the salinity of groundwater? Why or why not? What quantity of purified drinking water should Dorjee mix with 1 litre of water from the Dead Sea to get this?',
      '(iii) Is it possible to mix water from the Dead Sea and groundwater to get a mixture with the salinity of purified drinking water? Why or why not? What quantity of groundwater should he mix with 1 litre of water from the Dead Sea to get this?',
    ],
    fig: <Table head={['Water source', 'Salinity']} rows={[['Dead Sea', '≈ 34%'], ['Other seas and oceans', '≈ 3.5%'], ['Ground water', '≈ 0.01%'], ['Purified drinking water', '≈ 0.001%']]} />,
    idea: 'The salinity of a mixture always lies between the salinities of the two parts.',
    steps: [
      s(r`(i) $\frac{34 \times 1 + 0.001 \times 2}{1 + 2} = \frac{34.002}{3} \approx 11.33$ percent.`),
      s('(ii) **Yes.** 0.01 lies between 0.001 and 34.'),
      s(r`Let $x$ litres of purified water be used: $\frac{34 + 0.001x}{1 + x} = 0.01$.`),
      s('So $34 + 0.001x = 0.01 + 0.01x$, which gives $0.009x = 33.99$.'),
      s(r`$x = \frac{33.99}{0.009} \approx 3776.7$ litres.`, 'It takes nearly 3800 litres to dilute just 1 litre of Dead Sea water!'),
      s('(iii) **No.** Both parts have salinity of at least 0.01%, so the mixture cannot go down to 0.001%. No quantity of groundwater will do.'),
      s(r`The equation agrees: $\frac{34 + 0.01x}{1 + x} = 0.001$ gives $0.009x = -33.999$, so $x$ is negative. A negative quantity is impossible.`),
    ],
    proofs: P.salinity,
    answer: '(i) about **11.33%**  (ii) Yes, about **3777 litres**  (iii) **Not possible**',
  },
]

/* ---------------- Exercise Set 10.4 ---------------- */
export const ex104: Solution[] = [
  {
    id: '104-1',
    label: 'Question 1',
    q: ['The stacked column chart shows the number of animal species in the IUCN Red List, by class, over time.', '(i) What does the number 14,234 on the top of the column 2019 represent?', '(ii) Approximately how many reptile species were in the list in 2016?', '(iii) Which class(es) of species have seen a relatively small increase in count between 2007 and 2019?'],
    fig: <SpeciesChart />,
    idea: 'The full height of a column is the total. The height of one colour is that class alone: top of the colour minus bottom of the colour.',
    steps: [
      s('(i) It is the full height of the 2019 column: the total number of animal species of all classes in the chart for 2019.'),
      s('(ii) In the 2016 column, the reptile part starts at about 1,200 and ends at about 2,300. Its height is $2300 - 1200 = 1100$.', 'The reptile part does not start at 0, so we must subtract.'),
      s('(iii) Compare the height of each colour in 2007 and in 2019. The mammal part and the bird part hardly change.'),
      s('Mammals rise from about 1,100 to 1,300 and birds from about 1,250 to 1,500. In the same time, reptiles and insects become about three times as many.'),
    ],
    answer: '(i) The total number of species in the chart for 2019  (ii) about **1,100**  (iii) **Mammals and birds**',
  },
  {
    id: '104-2',
    label: 'Question 2',
    q: ['The wickets taken by a bowler in international cricket matches till 2025 are shown in the table. Complete the stacked bar charts:', '(i) comparing the total wickets taken at home and overseas', '(ii) comparing the total wickets taken in each format'],
    fig: <Table head={['', 'Test', 'ODI', 'T20']} rows={[['Home', 62, 100, 32], ['Overseas', 172, 49, 71]]} />,
    idea: 'One full bar stands for one total. In (i) there is a bar for Home and one for Overseas. In (ii) there is a bar for each format.',
    steps: [
      s('(i) Home: $62 + 100 + 32 = 194$. Overseas: $172 + 49 + 71 = 292$.'),
      s('In the Home bar, Test runs from 0 to 62, ODI from 62 to 162, and T20 from 162 to 194. Draw the Overseas bar in the same way.', 'Each part starts where the previous part ends.', <StackedChart title="Wickets taken at home and overseas" rows={['Home', 'Overseas']} series={['Test', 'ODI', 'T20']} data={[[62, 100, 32], [172, 49, 71]]} />),
      s('(ii) Test: $62 + 172 = 234$. ODI: $100 + 49 = 149$. T20: $32 + 71 = 103$.', undefined, <StackedChart title="Wickets taken in different formats" rows={['Test', 'ODI', 'T20']} series={['Home', 'Overseas']} data={[[62, 172], [100, 49], [32, 71]]} />),
    ],
    answer: '(i) Home 194, Overseas 292  (ii) Test 234, ODI 149, T20 103',
    check: '194 + 292 = 486 and 234 + 149 + 103 = 486 ✓',
  },
]

/* ---------------- Exercise Set 10.5 ---------------- */
export const ex105: Solution[] = [
  {
    id: '105-1',
    label: 'Question 1',
    q: [
      'The table shows the average number of hours per day (Monday to Friday) that 5 people spent lying down, sitting, and standing or moving around.',
      '(i) How much time does Sahana, a student, spend per day in each of these body states? Make a reasonable guess.',
      '(ii) Guess what activity or work Julie could be engaged in based on the data.',
      '(iii) Complete the 100% stacked bar chart based on the data.',
    ],
    fig: <BodyTable />,
    idea: 'Each row must add up to 24 hours. Divide each value by 24 to get its percentage.',
    steps: [
      s('(i) One reasonable guess for Sahana: 9 hours lying down, 9 hours sitting (school, homework, meals) and 6 hours standing or moving.', 'Any sensible guess is fine, as long as the three numbers add up to 24.'),
      s('(ii) Julie sits for 10 hours, more than anyone else in the table. She could be an office worker, a programmer, a tailor or a driver.'),
      s(r`(iii) For Pavani: $\frac{20}{24} \times 100 \approx 83.3$, $\frac{3}{24} \times 100 = 12.5$ and $\frac{1}{24} \times 100 \approx 4.2$ percent.`),
      s('Do the same for the others. Raghu: 29.2, 16.7, 54.2. Zakir: 33.3, 25, 41.7. Sahana (guess): 37.5, 37.5, 25. Julie: 33.3, 41.7, 25.', undefined, <BodyChart />),
    ],
    answer: 'See the chart. Parts (i) and (ii) have many reasonable answers.',
  },
]

/* ---------------- End-of-Chapter Exercises ---------------- */
export const exEnd: Solution[] = [
  {
    id: 'end-1',
    label: 'Question 1',
    q: ['In cricket, the run rate is the average number of runs scored per over. In a T20 match, a team scored 6 runs in the first over, making the run rate 6.', '(i) In the second over they scored 12 runs. What is the run rate now?', '(ii) After Over 19, their run rate was 6. What is the run rate after 20 overs, given the team made 12 runs in the last over?'],
    idea: 'Run rate × overs = total runs. The same 12 runs count for much less after 19 overs than after 1.',
    steps: [
      s(r`(i) $\frac{6 + 12}{2} = 9$.`),
      s(r`(ii) Runs in 19 overs: $6 \times 19 = 114$.`),
      s(r`After 20 overs: $\frac{114 + 12}{20} = \frac{126}{20} = 6.3$.`, '19 overs at rate 6 carry far more weight than 1 over at rate 12.'),
    ],
    answer: '(i) **9**  (ii) **6.3**',
  },
  {
    id: 'end-2',
    label: 'Question 2',
    q: [
      'Five friends collected the prices (in ₹) of Nylon (N) and Feather (F) shuttlecocks. Can you describe a way they can work together to find the average price of a shuttlecock across types?',
      '(i) Each one calculated the average of the prices they had gathered: $a_y, a_s, a_k, a_p, a_g$ respectively. Write an expression that gives the combined average.',
      '(ii) Suppose $a_n$ and $a_f$ are the average prices of the nylon and the feather shuttlecocks. Write an expression that gives the average price of a shuttlecock. Will this be equal to the answer from part (i)?',
    ],
    fig: (
      <Table
        head={['Friend', 'Prices (₹)']}
        rows={[
          ['Yusuf', '40 (N), 105 (N), 383 (F), 108 (N), 165 (F), 116 (F)'],
          ['Srikanth', '194 (N), 85 (N), 93 (N), 121 (N)'],
          ['Kashvi', '49 (N), 297 (F), 105 (N), 275 (F), 40 (N)'],
          ['Prasanna', '124 (N), 333 (F), 182 (N), 258 (F)'],
          ['Gracy', '220 (F), 458 (F), 129 (F), 183 (N)'],
        ]}
      />
    ),
    idea: 'Each friend can share two things: an average and how many prices it came from. The counts are the weights.',
    steps: [
      s('Each friend adds up their own prices and counts them. Then they add the five totals and divide by the total count.'),
      s('(i) The counts are 6, 4, 5, 4 and 4, which add up to 23.'),
      s(r`Combined average: $\frac{6a_y + 4a_s + 5a_k + 4a_p + 4a_g}{23}$.`),
      s('(ii) Nylon: $3 + 4 + 3 + 2 + 1 = 13$ prices. Feather: $3 + 0 + 2 + 2 + 3 = 10$ prices.'),
      s(r`Average price: $\frac{13a_n + 10a_f}{23}$.`),
      s('**Yes, they are equal.** Both top parts are the sum of the same 23 prices, grouped in two different ways.'),
      s(r`By friend: $917 + 493 + 766 + 897 + 990 = 4063$. By type: $1429 + 2634 = 4063$. The average is $\frac{4063}{23} \approx 176.65$ rupees.`),
    ],
    answer: r`(i) $\frac{6a_y + 4a_s + 5a_k + 4a_p + 4a_g}{23}$  (ii) $\frac{13a_n + 10a_f}{23}$. They are equal, about ₹176.65.`,
  },
  {
    id: 'end-3',
    label: 'Question 3',
    q: ['Shreyas holds 25 shares of a company at an average price of ₹150 and Vaishnavi holds 5 shares of the same company at an average price of ₹150.', '(i) Shreyas buys 10 shares of this company at a price of ₹30 each. What is the average price per share for him after the purchase?', '(ii) Vaishnavi buys some shares at ₹30 each, and her average price per share after the purchase is ₹70. How many shares did she buy?'],
    idea: 'Average price = total money spent ÷ total number of shares.',
    steps: [
      s(r`(i) Money spent: $25 \times 150 + 10 \times 30 = 3750 + 300 = 4050$ rupees.`),
      s(r`Average: $\frac{4050}{35} \approx 115.71$ rupees.`),
      s(r`(ii) Let her buy $x$ shares: $\frac{5 \times 150 + 30x}{5 + x} = 70$.`),
      s('So $750 + 30x = 350 + 70x$, which gives $400 = 40x$ and $x = 10$.'),
    ],
    answer: '(i) about **₹115.71**  (ii) **10 shares**',
    check: 'Vaishnavi: (750 + 300) ÷ 15 = 70 ✓. Both bought 10 shares, but her average fell more because she held fewer.',
  },
  {
    id: 'end-4',
    label: 'Question 4',
    q: ['(Pṛthūdakasvāmī, commentary on Brahmagupta’s Brāhmasphuṭasiddhānta, c. 864 CE) A “hasta” is a unit of length measuring around 18 inches. A pool 30 hastas long is dug to different depths along its length. It is divided into 5 sections having lengths 4, 5, 6, 7, and 8 hastas, and is dug to depths of 9, 7, 7, 3, and 2 hastas, respectively. Find the mean depth of the pool.'],
    idea: 'A longer section counts for more. Use the lengths as weights.',
    steps: [
      s(r`Multiply each depth by its length: $9 \times 4 = 36$, $7 \times 5 = 35$, $7 \times 6 = 42$, $3 \times 7 = 21$, $2 \times 8 = 16$.`),
      s('Add: $36 + 35 + 42 + 21 + 16 = 150$.'),
      s(r`Divide by the total length: $\frac{150}{30} = 5$.`),
    ],
    answer: 'The mean depth is **5 hastas**.',
    check: 'A pool 30 hastas long and 5 hastas deep everywhere would hold the same water ✓',
  },
  {
    id: 'end-5',
    label: 'Question 5',
    q: [
      'Suvarna had purchased 1 g of gold at ₹15k (short for ₹15,000). The point O on a number line from 0 to 30 shows this average price. For each scenario, estimate and mark the average price of her gold after the transaction.',
      '(i) Purchase 1 g at ₹30k  (ii) Purchase 2 g at ₹30k  (iii) Purchase 1 g at ₹10k',
      '(iv) Purchase 10 g at ₹10k  (v) Purchase 0.5 g at ₹30k  (vi) Purchase 0.5 g at ₹15k',
    ],
    idea: 'The new average lies between 15 and the new price. The more she buys, the closer it moves to the new price.',
    steps: [
      s(r`(i) Equal amounts, so midway between 15 and 30: $22.5$.`),
      s(r`(ii) $\frac{15 \times 1 + 30 \times 2}{3} = \frac{75}{3} = 25$. It is two-thirds of the way from 15 to 30.`),
      s('(iii) Equal amounts, so midway between 15 and 10: $12.5$.'),
      s(r`(iv) $\frac{15 \times 1 + 10 \times 10}{11} = \frac{115}{11} \approx 10.45$. It is very close to 10.`),
      s(r`(v) $\frac{15 \times 1 + 30 \times 0.5}{1.5} = \frac{30}{1.5} = 20$. It is one-third of the way from 15 to 30.`),
      s('(vi) She buys at the same price, so the average stays at $15$.', undefined, <GoldLine />),
    ],
    answer: '(i) ₹22.5k  (ii) ₹25k  (iii) ₹12.5k  (iv) ₹10.45k  (v) ₹20k  (vi) ₹15k',
  },
  {
    id: 'end-6',
    label: 'Question 6',
    q: ['Given some data with corresponding weights, how would the weighted average change if all the weights are doubled? If required, experiment with some data. What do you observe? Justify your answer using algebra.'],
    idea: 'Try values 10 and 20 with weights 1 and 3. Then double the weights to 2 and 6.',
    steps: [
      s(r`Weights 1 and 3: $\frac{10 \times 1 + 20 \times 3}{4} = \frac{70}{4} = 17.5$.`),
      s(r`Weights 2 and 6: $\frac{10 \times 2 + 20 \times 6}{8} = \frac{140}{8} = 17.5$. Nothing changed.`),
      s(r`In general, double every weight: $\frac{2w_1x_1 + 2w_2x_2 + \ldots + 2w_nx_n}{2w_1 + 2w_2 + \ldots + 2w_n}$.`),
      s(r`Take out the common factor 2: $\frac{2(w_1x_1 + \ldots + w_nx_n)}{2(w_1 + \ldots + w_n)} = \frac{w_1x_1 + \ldots + w_nx_n}{w_1 + \ldots + w_n}$.`, 'The 2 cancels. Any other non-zero multiplier would cancel too.'),
    ],
    proofs: P.scaledWeights,
    answer: 'The weighted average **does not change**. Only the ratio of the weights matters.',
  },
  {
    id: 'end-7',
    label: 'Question 7',
    q: [
      'Answer the following questions based on the graph.',
      '(i) In 2003, approximately how many total objects were found orbiting Earth in space? In what year did this number double?',
      '(ii) Find the approximate number and share of payload objects and other objects in the year 2025.',
      '(iii) What can you say about the number of payload objects over time, and the number of other objects over time? What can you say about the share of payload objects over time, and the share of other objects over time?',
    ],
    fig: <OrbitChart />,
    idea: 'Number = height of a colour. Share = height of a colour ÷ height of the full column.',
    steps: [
      s('(i) The 2003 column reaches about 10,000. Double that is 20,000, which the columns reach in 2021.'),
      s('(ii) In 2025 the full column reaches about 33,000. The payload part ends at about 17,000, so the other objects make up about $33000 - 17000 = 16000$.'),
      s(r`Payload share: $\frac{17000}{33000} \times 100 \approx 52$ percent. Other objects: about 48 percent.`, 'These are readings from a graph, so answers near 51% and 49% are equally good.'),
      s('(iii) Number: both kinds have increased over time. Payload objects grew slowly until about 2019 and then very fast. Other objects grew steadily, with a big jump in 2007.'),
      s(r`Share: in 2003 payload objects were about $\frac{2500}{10000}$, which is 25 percent. By 2025 they were about half. So the payload share has gone up in recent years and the share of other objects has gone down.`, 'The number of other objects still increased. Its share fell because payload objects grew faster.'),
    ],
    answer: '(i) About **10,000**; it doubled by **2021**  (ii) Payload about 17,000 (52%), others about 16,000 (48%)  (iii) Both numbers rose. Recently the payload share rose and the share of the others fell.',
  },
  {
    id: 'end-8',
    label: 'Question 8',
    q: [
      'The infographic on page 32 of the textbook shows the percentage of schools that have a playground in each state. Some of its values are given here.',
      '(i) Identify the correct inference(s):',
      '(a) More schools have a playground in Haryana compared to Uttarakhand.',
      '(b) Approximately every 2 out of 3 schools in Arunachal Pradesh have a playground.',
      '(c) Punjab has the highest number of schools with a playground.',
      '(d) Suppose it is given that Maharashtra has more schools than Telangana. Then the number of schools having a playground is more in Maharashtra.',
      '(ii) Can we find the nation-wide percentage of schools with a playground? If not, what additional information is needed?',
    ],
    fig: <Table head={['State', 'Schools with a playground']} rows={[['Haryana', '90%'], ['Uttarakhand', '78%'], ['Arunachal Pradesh', '68%'], ['Punjab', '98%'], ['Maharashtra', '93%'], ['Telangana', '74%']]} />,
    idea: 'The map gives percentages, not numbers of schools. A percentage alone cannot tell us “how many”.',
    steps: [
      s('(a) **Cannot be inferred.** 90% of a small number can be less than 78% of a large number. We do not know how many schools each state has.'),
      s(r`(b) **Correct.** 68% is close to $\frac{2}{3} \approx 66.7$ percent.`),
      s('(c) **Cannot be inferred.** Punjab has a high percentage (98%), but a state with many more schools can have a higher number.'),
      s('(d) **Correct.** Maharashtra has more schools and also a higher percentage (93% against 74%). A larger part of a larger number is larger.'),
      s('(ii) **No.** Taking the simple average of the percentages would treat small and large states equally.'),
      s('We also need the number of schools in each state. Then the nation-wide percentage is the weighted mean of the percentages, with the numbers of schools as weights.'),
    ],
    answer: '(i) **(b) and (d)**  (ii) No. We need the number of schools in each state (or the total number of schools with a playground and the total number of schools).',
  },
  {
    id: 'end-9',
    label: 'Question 9',
    q: ['Decision Dilemma:', '(i) Which of the plays would you choose to watch based on the first chart (the share of ratings)?', '(ii) The corresponding stacked bar chart is the second one. Would you change your decision after looking at it? Why or why not?'],
    fig: (
      <>
        <PlayChart percent />
        <PlayChart />
      </>
    ),
    idea: 'The first chart shows how people felt. The second also shows how many people rated each play.',
    steps: [
      s('(i) Play C has the largest share of 5 stars, but also the largest share of 1 star: people either loved it or disliked it.'),
      s('Plays A and B both have about 71% of ratings at 4 stars or more. Play A has a slightly larger share of 5 stars. So many people would choose Play A.'),
      s('(ii) Play A was rated by only about 210 people, and Play B by about 920.'),
      s(r`The weighted means, using our readings, are almost the same: Play A $\frac{785}{210} \approx 3.74$, Play B $\frac{3421}{924} \approx 3.70$, Play C $\frac{1200}{380} \approx 3.16$.`),
      s('Play B’s result rests on many more opinions, so it is more trustworthy. This is a good reason to change to Play B.', 'With few ratings, a handful of people can change the result.'),
    ],
    answer: 'There is no single right answer. A sensible choice is A (or B) from the first chart, and **B** after seeing how many people rated each play.',
  },
  {
    id: 'end-10',
    label: 'Question 10',
    q: [
      'A triathlon consists of swimming 3.8 km, cycling 180 km, and running 42.2 km. Athletes compete for the fastest overall time. The table shows the time of 3 athletes in each segment (hh : mm).',
      '(i) What is a suitable representation of this data: a stacked bar chart or a 100% stacked bar chart? Why?',
      '(ii) Suppose a 100% stacked bar chart is drawn. Which of these questions can be answered by looking at just that chart?',
      '(a) Who finished the race first?',
      '(b) Approximately what fraction of their race time did Athlete 1 spend cycling?',
      '(c) Which athlete took the longest for running?',
    ],
    fig: <Table head={['', 'Swimming', 'Cycling', 'Running']} rows={[['Athlete 1', '01:08', '05:00', '03:15'], ['Athlete 2', '01:05', '05:10', '03:35'], ['Athlete 3', '01:22', '05:55', '03:50']]} />,
    idea: 'The winner is decided by the total time. Which chart shows totals?',
    steps: [
      s('(i) A **stacked bar chart**. The full length of each bar is the total race time, so we can see who won, and also how each athlete’s time was split.', undefined, <StackedChart title="Race time of three athletes (minutes)" rows={['Athlete 1', 'Athlete 2', 'Athlete 3']} series={['Swimming', 'Cycling', 'Running']} data={[[68, 300, 195], [65, 310, 215], [82, 355, 230]]} unit=" min" />),
      s('(ii)(a) **No.** In a 100% stacked bar chart all the bars have the same length, so the total times cannot be seen.'),
      s(r`(b) **Yes.** This is a share within one bar: $\frac{300}{68 + 300 + 195} = \frac{300}{563} \approx 0.53$, a little more than half.`),
      s('(c) **No.** The chart shows the share of time spent running, not the number of minutes.'),
    ],
    answer: '(i) Stacked bar chart, because the total time matters  (ii) Only **(b)**',
  },
  {
    id: 'end-11',
    label: 'Question 11',
    q: ['Look at the following graph. What do you notice? What do you wonder? Write your inferences.'],
    fig: <DisabilityChart />,
    idea: 'Each bar is 100% of one age group. So compare shares, not numbers of people.',
    steps: [
      s('**Notice:** the share of disability in seeing is largest in the oldest group: about 25%, against 15% to 19% in the others.'),
      s('The share of disability in movement is about 13% in the group 0–19 and 22% to 25% in the older groups.'),
      s('The share of disability in speech is smallest among the oldest (about 4%). The share of hearing is nearly the same in all groups (18% to 20%).'),
      s('**Wonder:** How many people are in each age group? Why is “any other” so large? Which disabilities are present from birth, and which come with age or accidents?'),
      s('**Careful:** we cannot say that more old people than young people have difficulty in seeing. The chart does not give the number of people in each group.', 'This is the same trap as in Example 8.'),
    ],
    answer: 'Many answers are possible. Inferences about shares within an age group are valid. Inferences about numbers of people are not.',
  },
  {
    id: 'end-12',
    label: 'Question 12 (individual project)',
    q: ['Do at least one of the following.', '(i) Record the approximate time you and at least 2 family members spent lying down, sitting, and standing or moving on the previous day (or track yourself on a weekday, a Saturday and a Sunday). Visualise it using a stacked bar chart.', '(ii) Visualise your family’s monthly expenditure for at least 3 months using a 100% stacked bar chart, and write your observations.'],
    idea: 'This project needs your own data. Here is a plan, with sample data for part (i).',
    steps: [
      s('**Collect.** Go through the day hour by hour. Write each block of time under one of the three headings.'),
      s('**Check.** Each person’s three numbers must add up to 24.'),
      s('**Draw.** Make one bar per person, with the parts in the same order in every bar.', undefined, <StackedChart title="Sample data, made up for illustration (hours)" rows={['Me', 'Mother', 'Grandfather']} series={['Lying down', 'Sitting', 'Standing or moving']} data={[[9, 9, 6], [7, 5, 12], [11, 9, 4]]} unit=" h" />),
      s('**For part (ii):** agree on 5 or 6 categories with your family, and note each expense for 3 months. For each month, divide each category by that month’s total and multiply by 100.'),
      s('**Write.** Say which part is largest, what changed from month to month, and one thing that the chart cannot show. A 100% chart does not show whether total spending went up.'),
    ],
    answer: 'Your chart depends on your own data.',
  },
  {
    id: 'end-13',
    label: 'Question 13 (small-group project)',
    q: ['In a group of 3–4 students, design a custom rating scheme for one of these: a cloth store, a bus journey, a nearby tourist spot, or a clinic. Choose 4–6 aspects, decide their weights, collect or imagine ratings from at least 10 people, compute the averages, draw a 100% stacked bar chart and write a short note.'],
    idea: 'Here is a worked sample for a bus journey, with made-up ratings from one person.',
    steps: [
      s('**Aspects and weights:** safety 4, being on time 3, cleanliness 2, comfort 1. Safety gets the most weight because a mistake there can hurt people.'),
      s(r`**One person’s rating:** safety 4, on time 3, cleanliness 5, comfort 2. Combined: $\frac{4 \times 4 + 3 \times 3 + 5 \times 2 + 2 \times 1}{4 + 3 + 2 + 1} = \frac{37}{10} = 3.7$.`),
      s('**Overall:** find this number for all 10 people. Add them and divide by 10.', 'Every person counts equally, so here the simple average is right.'),
      s('**Chart:** draw one bar for each aspect, showing the share of 5, 4, 3, 2 and 1 star ratings.'),
      s('**Note:** say what the rating captures well and what it misses. For example, one number hides whether everyone felt the same.'),
    ],
    answer: 'Your scheme and results depend on your group’s choices.',
  },
  {
    id: 'end-14',
    label: 'Question 14 (whole-class project)',
    q: ['Each student shares the average age of their family and the number of family members. Discuss among the class and come up with a way to find out the average age of all the families of the class.'],
    idea: 'Average age × number of members = the sum of the ages in that family.',
    steps: [
      s('Each student multiplies their family’s average age by the number of members.'),
      s('Add all these products. This is the sum of the ages of all the people.'),
      s('Add the numbers of members. Then divide the first sum by the second.'),
      s(r`Example with three families: averages 30, 25, 40 with 4, 6, 2 members. $\frac{30 \times 4 + 25 \times 6 + 40 \times 2}{4 + 6 + 2} = \frac{350}{12} \approx 29.2$ years.`, 'The simple average of 30, 25 and 40 is 31.7. It is wrong, because the families have different sizes.'),
      s('If two students in the class are from the same family, count that family only once.'),
    ],
    answer: 'Use the weighted mean of the family averages, with the numbers of members as weights.',
  },
  {
    id: 'end-15',
    label: 'Question 15',
    star: true,
    q: ['Given some data with corresponding weights, what would happen to the weighted average if all the weights are increased by a constant value, say 1? If required, experiment with some data. What do you observe? Justify your answer using algebra.'],
    idea: 'Adding 1 to every weight makes the weights more alike. So the result should move towards the simple average.',
    steps: [
      s(r`Experiment: values 10 and 20 with weights 1 and 3 give $\frac{10 + 60}{4} = 17.5$. The simple average is 15.`),
      s(r`Weights 2 and 4: $\frac{20 + 80}{6} \approx 16.67$. It moved from 17.5 towards 15.`),
      s(r`In general, let $W = w_1 + \ldots + w_n$, let $A$ be the weighted average and let $M$ be the simple average. So $w_1x_1 + \ldots + w_nx_n = WA$ and $x_1 + \ldots + x_n = nM$.`),
      s(r`New average: $\frac{(w_1 + 1)x_1 + \ldots + (w_n + 1)x_n}{(w_1 + 1) + \ldots + (w_n + 1)} = \frac{WA + nM}{W + n}$.`, 'Open the brackets: one group of terms gives WA and the other gives nM.'),
      s('This is itself a weighted mean: of $A$ with weight $W$ and $M$ with weight $n$. So it lies between $A$ and $M$.'),
      s('If $A = M$ to begin with, for example when all the weights are equal, nothing changes.'),
    ],
    proofs: P.plusOne,
    answer: 'The weighted average usually changes: it **moves towards the simple average**. It stays the same only if it was already equal to the simple average.',
  },
  {
    id: 'end-16',
    label: 'Question 16',
    star: true,
    q: [
      'A farm has some cows, sheep, and chickens. Last year the cows made up 60%, the sheep 25%, and the chickens 15%. There was a decrease in the number of all three animals’ population over the year. Choose the possibilities for the change in their respective shares of the population.',
      '(i) cows decreased, sheep decreased, chickens decreased',
      '(ii) cows increased, sheep increased, chickens increased',
      '(iii) cows, sheep and chickens all remained the same',
      '(iv) cows decreased, sheep increased, chickens remained the same',
      '(v) cows increased, sheep increased, chickens decreased',
    ],
    idea: 'The three shares always add up to 100%, whatever happens to the numbers.',
    steps: [
      s('(i) **Impossible.** If all three shares fell, they would add up to less than 100%.'),
      s('(ii) **Impossible.** If all three shares rose, they would add up to more than 100%.'),
      s('For the others, take 1000 animals last year: 600 cows, 250 sheep, 150 chickens. We look for an example with fewer of each.'),
      s('(iii) **Possible.** If each number is halved (300, 125, 75), the shares stay 60%, 25%, 15%.'),
      s('(iv) **Possible.** With 285 cows, 140 sheep and 75 chickens (500 in all), the shares are 57%, 28%, 15%.'),
      s('(v) **Possible.** With 310 cows, 135 sheep and 55 chickens (500 in all), the shares are 62%, 27%, 11%.'),
    ],
    proofs: P.shares,
    answer: '**(iii), (iv) and (v)** are possible.',
  },
]

/* ---------------- Think and Reflect, and questions in the text ---------------- */
const think: Solution[] = [
  {
    id: 't1',
    label: 'Page 8: why did Method 1 not work?',
    q: ['Method 1 found the average height as $(165.5 + 149.33) \\div 2$. Why did it not work? Why does Shreyas’s method work?'],
    idea: 'Ask how many people each average stands for.',
    steps: [
      s('165.5 is the average of 8 seniors, and 149.33 is the average of only 3 juniors. Method 1 treats them as equally important.'),
      s(r`Shreyas uses $165.5 \times 8$. An average is (sum ÷ count), so average × count gives back the sum of the seniors’ heights, 1324.`),
      s(r`In the same way, $149.33 \times 3$ gives the sum of the juniors’ heights, 448. So he also finds (sum of all heights) ÷ 11.`),
    ],
    answer: 'Method 1 ignores the sizes of the groups. Shreyas’s method rebuilds the true total, so it gives the correct average, 161.09 cm.',
  },
  {
    id: 't2',
    label: 'Page 10: when does Method 1 work?',
    q: ['Adding the averages and dividing by the number of groups worked for Jaspreet’s cycling, but not for the badminton academy. When does it work?'],
    idea: 'Put equal group sizes into the formula.',
    steps: [s(r`For three groups of the same size $p$: $\frac{ap + bp + cp}{p + p + p} = \frac{(a + b + c)p}{3p} = \frac{a + b + c}{3}$.`), s('Each week had 5 days, so the sizes were equal. The academy had 8 seniors and 3 juniors, so the sizes were not equal.')],
    proofs: P.averageOfAverages,
    answer: 'It always works when all the groups have the **same size**. It also works if the group averages happen to be equal, but in general it does not.',
  },
  {
    id: 't3',
    label: 'Pages 19–20: questions on the charts',
    q: [
      'Use the spending of the three families to answer:',
      '1. Which family spent the least on housing?  2. Which family spent the most on healthcare?  3. About how much did Family A spend on education?  4. Which category did Family B spend most on?  5. Did Family A spend more on food or on healthcare?',
      '6. Which family spent the least overall?  7. About how much did Family C spend overall?  8. About what percentage of Family C’s expenses were on housing?',
    ],
    fig: <FamilyStack />,
    idea: 'Questions 1–5 compare single parts, so a cluster chart is easier. Questions 6–8 need totals, so the stacked chart is easier.',
    steps: [
      s('1. Family C (₹950).  2. Family A (₹1770).  3. About ₹1300 (exactly ₹1280).'),
      s('4. Housing (₹1750).  5. Healthcare (₹1770, against ₹1700 on food).', 'In the stacked chart these two parts do not start from the same place, so the comparison is hard.'),
      s('6. Totals: A ₹8425, B ₹7286, C ₹7040. Family C spent the least.'),
      s('7. About ₹7000 (exactly ₹7040).'),
      s(r`8. $\frac{950}{7040} \times 100 \approx 13.5$ percent.`),
    ],
    answer: '1. C  2. A  3. ₹1280  4. Housing  5. Healthcare  6. C  7. ₹7040  8. about 13.5%',
  },
  {
    id: 't4',
    label: 'Page 22: smallest share on healthcare',
    q: ['Which family has the smallest share of their total expenditure towards healthcare?'],
    idea: 'Share means part ÷ total. A 100% stacked bar chart shows it directly.',
    steps: [
      s(r`A: $\frac{1770}{8425} \approx 21.0$ percent. B: $\frac{1210}{7286} \approx 16.6$ percent. C: $\frac{1300}{7040} \approx 18.5$ percent.`, undefined, <FamilyStack percent />),
    ],
    answer: '**Family B**, with about 16.6%',
  },
  {
    id: 't5',
    label: 'Page 26: what can each chart do?',
    q: ['1. What does Example 8 say about the scope of stacked bars and 100% stacked bars?', '2. Given a stacked bar chart, can we make a corresponding 100% stacked bar chart?', '3. Given a 100% stacked bar chart, can we make a corresponding stacked bar chart?', '4. What kind of inferences or comparisons can be made from each?'],
    idea: 'Actual numbers give percentages. Percentages alone do not give actual numbers.',
    steps: [
      s('1. A stacked bar chart shows actual amounts and totals. A 100% stacked bar chart shows only how each total is shared out.'),
      s('2. **Yes.** Divide each part by the total of its bar and multiply by 100.'),
      s('3. **No**, unless we also know the total of each bar. Cases 1 and 2 are different stacked charts with the same 100% chart.'),
      s('4. Stacked: compare totals, and compare actual amounts. 100% stacked: compare shares, within a bar and between bars. Inside one bar, a larger share also means a larger amount.'),
    ],
    proofs: P.percentChart,
    answer: '2. Yes  3. No, not without the totals',
  },
  {
    id: 't6',
    label: 'Page 27: time use by age group',
    q: [
      '1. What do you find interesting in the chart? What can you infer?',
      '2. Do you remember the sleep time over age trend that you studied last year? Does that trend align with this chart?',
      '3. Can you explain why the learning time of people in the age group 15–24 is much lower than that of the age group 6–14?',
      '4. Do adults spend about an equal amount of time in paid and unpaid work? What do you think?',
    ],
    fig: <DayByAge />,
    idea: 'Every column is 24 hours, so 1% is about 14 minutes.',
    steps: [
      s('1. For example: children spend 22% of the day (over 5 hours) learning. Adults work the most. The elderly have the most leisure, 33%.'),
      s('2. Here sleep falls from 38% in children to 34% in youth and 32% in adults, and rises to 37% in the elderly. Compare this with last year’s graph: children sleeping more than adults is the usual trend.'),
      s('3. Almost all children of 6–14 go to school. In the group 15–24, many have finished or left their studies and have begun paid work (7%) or work at home (9%). The average includes them all.'),
      s(r`4. On average, yes: 14% paid (about 3.4 hours) and 15% unpaid (3.6 hours).`, '14% of 24 hours is 3.36 hours, and 15% is 3.6 hours.'),
      s('But this is an average over all adults. One person may do mostly paid work and another mostly unpaid work at home. To find out, we would split the data further, for example into men and women.'),
    ],
    answer: 'These are discussion questions. The key point is that an average can hide large differences between people.',
  },
  {
    id: 't7',
    label: 'Page 28: “What can a strip say?”',
    q: ['In last year’s activity, each strip showed a person’s day. If we club the tiny strips belonging to each activity together, will we get a 100% stacked bar chart like the one in Fig. 10.6?'],
    idea: 'What does the full length of each strip stand for?',
    steps: [s('Each strip stands for 24 hours, so all the strips have the same length.'), s('Clubbing the pieces of each activity gives one part per activity, and its length shows the share of the day. That is a 100% stacked bar.'), s('One difference: each strip is one person, while each column in Fig. 10.6 is the average of a whole age group.')],
    answer: '**Yes**, with one bar per person. What we lose is the order and the time of day of the activities.',
  },
  {
    id: 't8',
    label: 'Page 30: body-state bars',
    q: ['1. Will the bars look similar if a different teacher’s data is considered instead of Zakir’s?', '2. Will the bars look different if the data for all 7 days of the week is considered?', '3. Some bars in the chart may also match people doing other kinds of work. Can you think of any?'],
    idea: 'One person’s data is only one example of their kind of work.',
    steps: [
      s('1. Probably similar, but not the same. A sports teacher would stand and move more. A teacher who mostly works online would sit more.'),
      s('2. Probably yes for those who work or study Monday to Friday. On weekends they may sleep, rest or play more. The patient’s bar may not change much.'),
      s('3. Raghu’s bar could match a shopkeeper, a waiter, a traffic police officer or a farmer. Julie’s bar could match a driver, a tailor or a bank clerk.'),
    ],
    answer: 'Many answers are reasonable. Give a reason for yours.',
  },
]

/* ---------------- Examples ---------------- */
const examples: Solution[] = [
  {
    id: 'e1',
    label: 'Example 1',
    q: ['A badminton academy has 8 seniors with heights 165, 169, 164, 167, 170, 159, 164, 166 cm and 3 juniors with heights 146, 149, 153 cm. Find the average height of the whole group.'],
    idea: 'Average = sum of all heights ÷ number of people.',
    steps: [
      s('Seniors: the sum is 1324, and the average is $1324 \\div 8 = 165.5$ cm.'),
      s('Juniors: the sum is 448, and the average is $448 \\div 3 \\approx 149.33$ cm.'),
      s(r`Whole group: $\frac{1324 + 448}{8 + 3} = \frac{1772}{11} \approx 161.09$ cm.`, undefined, <MeanLine plain title="Heights" min={145} max={170} unit=" cm" items={[{ label: '8 seniors', x: 165.5, w: 8 }, { label: '3 juniors', x: 149.33, w: 3 }]} />),
    ],
    answer: 'About **161.09 cm**. The simple average of the two averages, 157.415, is wrong.',
  },
  {
    id: 'e2',
    label: 'Example 2',
    q: ['Jaspreet tracked her cycling on weekdays for 3 weeks. Find the mean time per weekday.'],
    fig: <Table head={['Minutes', 'Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Average']} rows={[['Week 1', 10, 13, 10, 15, 16, 12.8], ['Week 2', 14, 10, 20, 17, 18, 15.8], ['Week 3', 15, 18, 14, 20, 23, 18]]} />,
    idea: 'Every week has 5 days, so the three averages are equally important.',
    steps: [s(r`Using totals: $\frac{64 + 79 + 90}{15} = \frac{233}{15} \approx 15.53$.`), s(r`Using averages: $\frac{12.8 + 15.8 + 18}{3} = \frac{46.6}{3} \approx 15.53$. It is the same, because the groups have equal size.`)],
    answer: 'About **15.53 minutes**',
  },
  {
    id: 'e3',
    label: 'Example 3',
    q: ['Two glasses have equal quantities of lemonade. One has 10% jaggery and the other has 20%. If we mix them, what is the concentration of jaggery?'],
    idea: 'Concentration = jaggery ÷ total quantity.',
    steps: [s('Let each glass have $y$ of lemonade. Jaggery: $0.1y + 0.2y = 0.3y$.'), s(r`Concentration: $\frac{0.3y}{2y} = 0.15$.`, 'Equal quantities give the value midway between the two.')],
    answer: '**15%**',
  },
  {
    id: 'e4',
    label: 'Example 4',
    q: ['A bowl of 500 mL lemonade has 10% jaggery. A glass of 200 mL lemonade has 20% jaggery. If we mix them, what is the concentration of jaggery?'],
    idea: 'There is more of the 10% lemonade, so expect an answer below 15%.',
    steps: [s(r`Jaggery: $500 \times 0.1 + 200 \times 0.2 = 50 + 40 = 90$ mL.`), s(r`Concentration: $\frac{90}{700} \approx 0.129$.`)],
    answer: 'About **12.9%** (the textbook rounds this to 0.13)',
  },
  {
    id: 'e5',
    label: 'Example 5',
    q: ['Batch A of brass weighs 200 kg, of which 70% is copper. Batch B weighs 120 kg, of which 50% is copper. Batch C is 45% copper. All three together give an alloy that is 55% copper. What is the weight of Batch C?'],
    idea: 'Let the weight of Batch C be y. Write the concentration of the mixture and set it equal to 0.55.',
    steps: [
      s(r`Copper: $200 \times 0.7 + 120 \times 0.5 + 0.45y = 200 + 0.45y$ kg.`),
      s(r`Total weight: $320 + y$. So $\frac{200 + 0.45y}{320 + y} = 0.55$.`),
      s('Multiply out: $200 + 0.45y = 176 + 0.55y$.', '0.55 × 320 = 176.'),
      s('So $24 = 0.1y$ and $y = 240$.'),
    ],
    answer: '**240 kg**',
    check: 'Copper: 200 + 108 = 308 kg, total 560 kg, and 308 ÷ 560 = 0.55 ✓',
  },
  {
    id: 'e6',
    label: 'Example 6, and the hotel rating',
    q: ['(a) Rehmat’s marks are 60% in internal tests, 64% in the project and 73% in the final exam, combined in the ratio 3 : 2 : 5. What is the annual score?', '(b) A customer gives a hotel 5 for food, 3 for service and 4 for ambience. The weights are 4 : 3 : 2. What is the combined rating?'],
    idea: 'The numbers in the ratio are the weights.',
    steps: [
      s(r`(a) $\frac{60 \times 3 + 64 \times 2 + 73 \times 5}{3 + 2 + 5} = \frac{180 + 128 + 365}{10} = \frac{673}{10} = 67.3$.`, 'It is like averaging the ten numbers 60, 60, 60, 64, 64, 73, 73, 73, 73, 73.'),
      s(r`(b) $\frac{5 \times 4 + 3 \times 3 + 4 \times 2}{4 + 3 + 2} = \frac{37}{9} \approx 4.11$.`),
    ],
    answer: '(a) **67.3%**  (b) about **4.11**',
  },
  {
    id: 'e7',
    label: 'Example 7',
    q: ['The table gives the daily electricity use of a house, in kWh. Make the corresponding 100% stacked bar chart. What do you observe?'],
    fig: <PowerChart />,
    idea: 'Divide each part by the total of its own year.',
    steps: [
      s(r`2005: the total is $360 + 300 + 120 + 220 = 1000$. Shares: 36, 30, 12 and 22 percent.`),
      s(r`2025: the total is $220 + 800 + 460 + 520 = 2000$. Shares: 11, 40, 23 and 26 percent.`, undefined, <PowerChart percent />),
      s('The total use doubled. Lighting fell, both in units and in share. This may be because of LED bulbs.'),
      s(r`“Other appliances” rose only from 22% to 26% in share, but from 220 to 520 in units, which is more than double.`, 'The 100% chart alone would hide this.'),
    ],
    answer: '2005: 36%, 30%, 12%, 22%. 2025: 11%, 40%, 23%, 26%.',
  },
  {
    id: 'e8',
    label: 'Example 8',
    q: [
      'The 100% stacked bar chart shows the share of flowers that bloomed in each season in two gardens. Which statements can be inferred?',
      '(i) In Fatima’s garden, there were more blooms in the summer than in the monsoon.',
      '(ii) In summer, Fatima’s garden had more blooms than Naveen’s.',
      '(iii) In winter, Fatima’s garden had fewer blooms than Naveen’s.',
      '(iv) The total number of flowers, across seasons, is the same in both gardens but it varies in each season.',
    ],
    fig: <StackedChart percent noTable title="Share of flowers that bloomed in each season" rows={['Fatima', 'Naveen']} series={['Summer', 'Monsoon', 'Winter']} data={[[50, 30, 20], [40, 25, 35]]} note="On page 25, the text swaps Naveen’s monsoon and winter values. We use the values printed on the chart: monsoon 25%, winter 35%." />,
    idea: 'We can compare amounts inside one bar. We cannot compare amounts between two bars unless we know the totals.',
    steps: [
      s('(i) **Can be inferred.** Both parts belong to the same total, and 50% of it is more than 30% of it.'),
      s('(ii) **Cannot be inferred.** If Fatima has 210 flowers and Naveen 120, summer gives 105 and 48. If the totals are 180 and 240, it gives 90 and 96.'),
      s('(iii) **Cannot be inferred.** With totals 210 and 120, both have 42 winter blooms.'),
      s('(iv) **Cannot be inferred.** The chart says nothing about the totals.'),
    ],
    answer: 'Only **(i)**',
  },
  {
    id: 'e9',
    label: 'Example 9',
    q: ['The chart shows the time spent on different activities in a day by the average Indian: sleep 34%, personal care 13%, paid work 10%, unpaid work and care 11%, learning 5%, and leisure, social and travel 27%. What do you notice? What do you wonder about?'],
    idea: 'Change a percentage into hours: 24 × percentage ÷ 100.',
    steps: [
      s(r`Sleep: $24 \times 0.34 \approx 8.2$ hours. Learning: $24 \times 0.05 = 1.2$ hours.`),
      s('**Notice:** learning looks small because most people in the survey are adults who no longer study. Almost nobody has a day exactly like this.'),
      s('**Wonder:** how do the values differ between ages, between men and women, and between villages and cities?'),
    ],
    answer: 'The average combines very different people. Splitting the data by age (Fig. 10.6) tells us more.',
  },
]

export const solutionSets: SolutionSet[] = [
  { slug: '10.1', tab: 'Set 10.1', title: 'Exercise Set 10.1', page: 'page 13', items: ex101 },
  { slug: '10.2', tab: 'Set 10.2', title: 'Exercise Set 10.2', page: 'pages 14–15', items: ex102 },
  { slug: '10.3', tab: 'Set 10.3', title: 'Exercise Set 10.3', page: 'pages 15–18', items: ex103 },
  { slug: '10.4', tab: 'Set 10.4', title: 'Exercise Set 10.4', page: 'pages 21–22', items: ex104 },
  { slug: '10.5', tab: 'Set 10.5', title: 'Exercise Set 10.5', page: 'page 29', items: ex105 },
  { slug: 'end', tab: 'End of chapter', title: 'End-of-Chapter Exercises', page: 'pages 30–36', items: exEnd },
  { slug: 'gaps', tab: 'Gaps filled', title: 'Gaps in the textbook, filled', page: 'pages 9–27', items: gaps },
  { slug: 'think', tab: 'Think and Reflect', title: 'Think and Reflect, and questions in the text', page: 'pages 8–30', items: think },
  { slug: 'examples', tab: 'Examples', title: 'Examples 1 to 9', page: 'pages 8–26', items: examples },
]
