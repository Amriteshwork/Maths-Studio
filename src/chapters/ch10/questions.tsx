import { build, choice, parts, text, yesNo } from '../../components/parts'
import type { Check } from '../../components/Question'
import { between, num } from './checks'
import { ids } from './ids'
import * as S from './solutionData'

const self: Check = { kind: 'self' }

export const ex101 = build(S.ex101, ids.ex101, [
  [parts(text('Combined average:', num(4060 / 55, 'Did you use the number of students in each section?'))), ['Find the total score of each section first: average × number of students.']],
  [parts(text('Fraction of nitrogen:', num(0.11), 'like 7/50')), ['Equal quantities: add the three fractions and divide by 3.', '3/60 is the same as 5/100.']],
  [parts(text('Purity in varṇa:', num(345 / 31))), ['Multiply each purity by its number of units. Add, and divide by the total number of units.']],
  [
    parts(
      choice(
        'Which expression gives the combined average?',
        [r`$\dfrac{3.5 + 10 + 8.7}{3}$`, r`$\dfrac{3.5 \times 31 + 10 \times 30 + 8.7 \times 31}{92}$`, r`$\dfrac{3.5 \times 31 + 10 \times 30 + 8.7 \times 31}{3}$`],
        1,
        'How many days does each month have? Total rain must be divided by the total number of days.',
      ),
      text('Its value, in mm per day:', num(678.2 / 92)),
    ),
    ['June has 30 days. May and July have 31.'],
  ],
  [parts(text('(i) Concentration in %:', num(70 / 6)), text('(ii) Concentration in %:', num(50 / 6))), ['Find the mL of spice mix in each part, and divide the sum by 600 mL.']],
])

export const ex102 = build(S.ex102, ids.ex102, [
  [parts(yesNo('Is (i) correct?', false, 'In (i), are all the tests out of the same maximum?'), yesNo('Is (ii) correct?', false, 'In (ii), were the internal tests out of 100?'), yesNo('Is (iii) correct?', true, '(iii) uses each test’s own maximum and changes to a percentage at the end.'), yesNo('Is (iv) correct?', true, '(iv) changes each score to a percentage before combining.')), ['35 out of 50 is 70%. What is 44 out of 60 as a percentage?', 'There may be more than one correct expression.']],
])

export const ex103 = build(S.ex103, ids.ex103, [
  [parts(text('Profit on the total sales, in %:', num(2900 / 90))), ['Find the two profits in rupees.']],
  [parts(text('New average, in km:', num(45))), ['How far did it fly in the first 20 days altogether?']],
  [parts(choice('Which option is correct?', ['(i)', '(ii)', '(iii)', '(iv)', '(v)', '(vi)'], 4, 'The mixture is 900 mL. Both concentrations must become smaller.')), ['How much salt is in the first solution? Now it is spread over 900 mL.']],
  [parts(text('Water to add, in litres:', num(10 / 3))), ['3/4 of 8% is 6%.', 'The spice stays 0.8 litres. For which total volume is 0.8 litres equal to 6%?']],
  [parts(choice('(i) Whose total is more?', ['Rashi', 'Keerthi', 'They are equal'], 1, 'They differ by 5 in strength and by 5 in agility. Which has more weight?'), text('(ii) Rashi’s final marks:', num(985 / 15)), text('Keerthi’s final marks:', num(995 / 15))), ['4 + 5 + 6 = 15']],
  [parts(text('Average rating for food:', num(4.3)), text('Average rating for ambience:', num(3.3)), text('Average rating for service:', num(2.8)), text('Combined average rating:', num(53.5 / 15))), ['For food: five customers gave 5, three gave 4 and two gave 3.', 'Combine the three averages with the weights 6, 5 and 4.']],
  [
    parts(
      choice('Are there more males or females?', ['More males', 'More females', 'Equal in number'], 1, 'Is 14.925 closer to 16.5 or to 13.8?'),
      choice('(i) Which expressions describe the scenario?', ['Only (a)', '(a) and (b)', '(a) and (c)', 'Only (d)'], 1, 'The total weight must be divided by the number of langurs. How many langurs are there?'),
      text('(ii) Number of male langurs:', num(25)),
      text('(iii) New average weight of the females, in kg:', num(498.2 / 36)),
      text('(iv) New average weight of the males, in kg:', num(16.5)),
      text('(v) Average weight of the males after one loses 1 kg, in kg:', num(378.5 / 23)),
    ),
    ['If there are x males, there are 60 − x females.', 'For (iii) to (v), find the total weight first, then change it.'],
  ],
  [
    parts(
      text('(i) Salinity of the mixture, in %:', num(34.002 / 3)),
      yesNo('(ii) Is it possible?', true, 'Does 0.01 lie between 0.001 and 34?'),
      text('(ii) Purified water needed, in litres:', between(3770, 3783, 'Solve (34 + 0.001x) ÷ (1 + x) = 0.01.')),
      yesNo('(iii) Is it possible?', false, 'In (iii), both parts are saltier than purified water. Can their mixture be less salty than both?'),
    ),
    ['The salinity of a mixture always lies between the salinities of its parts.'],
  ],
])

export const ex104 = build(S.ex104, ids.ex104, [
  [
    parts(
      choice('(i) What does 14,234 represent?', ['The number of “other” species in 2019', 'The total number of species in the chart for 2019', 'The increase since 2007'], 1, 'The number is written above the whole column.'),
      text('(ii) Reptile species in 2016, about:', between(800, 1400, 'Find where the reptile part starts and ends in the 2016 column, and subtract.')),
      choice('(iii) Which classes increased only a little?', ['Mammals and birds', 'Reptiles and insects', 'Fish and molluscs'], 0, 'Compare the height of each colour in the first and the last column.'),
    ),
    ['Point at a part of a column to read its value.'],
  ],
  [parts(text('(i) Total at home:', num(194)), text('Total overseas:', num(292)), text('(ii) Total in Tests:', num(234)), text('Total in ODIs:', num(149)), text('Total in T20s:', num(103))), ['First find the total length of each bar. Then draw the charts in your notebook and compare them with the solution.']],
])

export const ex105 = build(S.ex105, ids.ex105, [
  [
    parts(
      text('Percentage of the day that Pavani spends lying down:', num(2000 / 24)),
      text('Percentage of the day that Zakir spends sitting:', num(25)),
      choice('In the 100% chart, whose “sitting” part is the longest?', ['Raghu', 'Zakir', 'Julie'], 2, 'Every bar stands for 24 hours, so compare the hours of sitting.'),
    ),
    ['Divide the hours by 24 and multiply by 100.', 'Make your own guesses for Sahana and Julie, and compare them with the solution.'],
  ],
])

export const exEnd = build(S.exEnd, ids.end, [
  [parts(text('(i) Run rate after 2 overs:', num(9)), text('(ii) Run rate after 20 overs:', num(6.3))), ['How many runs were scored in the first 19 overs?']],
  [
    parts(
      choice(
        '(i) Which expression gives the combined average?',
        [r`$\dfrac{a_y + a_s + a_k + a_p + a_g}{5}$`, r`$\dfrac{6a_y + 4a_s + 5a_k + 4a_p + 4a_g}{23}$`, r`$\dfrac{6a_y + 4a_s + 5a_k + 4a_p + 4a_g}{5}$`],
        1,
        'Count how many prices each friend collected.',
      ),
      choice('(ii) Which expression gives the average price by type?', [r`$\dfrac{13a_n + 10a_f}{23}$`, r`$\dfrac{a_n + a_f}{2}$`, r`$\dfrac{10a_n + 13a_f}{23}$`], 0, 'Count the prices marked N and those marked F.'),
      yesNo('Are the two answers equal?', true, 'Both add up the same 23 prices.'),
    ),
    ['Yusuf collected 6 prices.'],
  ],
  [parts(text('(i) Average price for Shreyas, in ₹:', num(4050 / 35)), text('(ii) Number of shares Vaishnavi bought:', num(10))), ['Average price = total money spent ÷ total number of shares.', 'For (ii): (750 + 30x) ÷ (5 + x) = 70.']],
  [parts(text('Mean depth, in hastas:', num(5))), ['Multiply each depth by the length of its section.']],
  [
    parts(
      text('(i) 1 g at ₹30k: new average in ₹k', num(22.5)),
      text('(ii) 2 g at ₹30k:', num(25)),
      text('(iii) 1 g at ₹10k:', num(12.5)),
      text('(iv) 10 g at ₹10k:', between(10.3, 10.6, 'Find the total cost of all 11 g, and divide by 11.')),
      text('(v) 0.5 g at ₹30k:', num(20)),
      text('(vi) 0.5 g at ₹15k:', num(15)),
    ),
    ['Estimate first: does the average move a little or a lot towards the new price?'],
  ],
  [parts(choice('If all the weights are doubled, the weighted average', ['doubles', 'becomes half', 'does not change', 'moves towards the simple average'], 2, 'Try the values 10 and 20 with weights 1 and 3, and then with 2 and 6.')), ['In the algebra, the 2 is a common factor of the top and the bottom.']],
  [
    parts(
      text('(i) Total objects in 2003, about:', between(9000, 11000)),
      text('The number had doubled in the year:', between(2020, 2022, 'Find the first column that reaches about 20,000.'), 'a year'),
      text('(ii) Payload objects in 2025, about:', between(15500, 18000)),
      text('Share of payload objects in 2025, in %:', between(46, 56, 'Divide the payload objects by the total for 2025.')),
      choice('(iii) In recent years, the share of the other objects has', ['increased', 'decreased', 'stayed the same'], 1, 'Compare the share in 2003 with the share in 2025, not the number.'),
    ),
    ['Number = height of the colour. Share = height of the colour ÷ height of the column.'],
  ],
  [
    parts(
      yesNo('(a) Can it be inferred?', false, 'In (a), do we know how many schools each state has?'),
      yesNo('(b) Can it be inferred?', true, 'Compare 68% with 2/3.'),
      yesNo('(c) Can it be inferred?', false, 'In (c), the highest percentage is not the same as the highest number.'),
      yesNo('(d) Can it be inferred?', true, 'In (d), Maharashtra has more schools and a higher percentage.'),
      choice('(ii) What else do we need for the nation-wide percentage?', ['Nothing: take the average of all the percentages', 'The number of schools in each state', 'The area of each state'], 1, 'What are the weights?'),
    ),
    ['A percentage tells you a share, not a number.'],
  ],
  [self, ['Look at how many people rated each play.']],
  [
    parts(
      choice('(i) Which chart suits this data?', ['Stacked bar chart', '100% stacked bar chart'], 0, 'The winner has the smallest total time. Which chart shows totals?'),
      yesNo('(ii)(a) Can it be answered?', false, 'In a 100% chart, all bars have the same length.'),
      yesNo('(ii)(b) Can it be answered?', true, '(b) asks for a share within one bar.'),
      yesNo('(ii)(c) Can it be answered?', false, '(c) asks for an amount of time, not a share.'),
    ),
    ['A 100% stacked bar chart hides the totals.'],
  ],
  [self, ['Compare one colour across the four bars.', 'Be careful: the chart does not show the number of people.']],
  [self, []],
  [self, []],
  [self, ['What should each student multiply before the class adds up?']],
  [parts(choice('If 1 is added to every weight, the weighted average usually', ['does not change', 'goes up by 1', 'moves towards the simple average', 'moves away from the simple average'], 2, 'Try the values 10 and 20 with weights 1 and 3, and then with 2 and 4.')), ['Adding 1 to weights 1 and 100 gives 2 and 101. Adding 1000 gives 1001 and 1100, which are nearly equal.']],
  [
    parts(
      yesNo('Is (i) possible?', false, 'In (i), what would the three shares add up to?'),
      yesNo('Is (ii) possible?', false, 'In (ii), what would the three shares add up to?'),
      yesNo('Is (iii) possible?', true, 'In (iii), think of every number becoming half.'),
      yesNo('Is (iv) possible?', true, 'In (iv), think of the cows falling much more than the sheep.'),
      yesNo('Is (v) possible?', true, 'In (v), think of the chickens falling the most.'),
    ),
    ['The three shares must always add up to 100%.'],
  ],
])

function r(x: TemplateStringsArray) {
  return String.raw(x)
}
