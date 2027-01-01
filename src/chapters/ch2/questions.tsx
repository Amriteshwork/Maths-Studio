import { M } from '../../components/Tex'
import type { QuestionData } from '../../components/Question'
import { numIs, polyEquals, polyOfDegree } from '../../lib/checkers'
import { LineSetGraph, HexagonPattern } from './widgets/ExerciseVisuals'

/* ------------------------------------------------------------------ */
/* Exercise Set 2.1                                                    */
/* ------------------------------------------------------------------ */
export const ex21: QuestionData[] = [
  {
    id: 'ch2-ex21-1',
    text: (
      <>
        Find the degrees of the following polynomials: (i) <M>2x^2 - 5x + 3</M> (ii) <M>y^3 + 2y - 1</M> (iii) <M>-9</M> (iv){' '}
        <M>4z - 3</M>
      </>
    ),
    check: {
      kind: 'num',
      answers: [
        { label: '(i)', value: 2 },
        { label: '(ii)', value: 3 },
        { label: '(iii)', value: 0 },
        { label: '(iv)', value: 1 },
      ],
    },
    hints: [
      'Degree = the highest power of the variable. Look at every term and find the biggest power.',
      <>
        A number on its own, like <M>-9</M>, can be written as <M tex="-9x^0" />. What is the power there?
      </>,
    ],
    steps: [
      <>
        (i) Powers present: <M>x^2</M> (power 2), <M>x</M> (power 1), <M>3</M> (power 0). Highest is <b>2</b>.
      </>,
      <>
        (ii) Powers: <M>y^3</M>, <M>y</M>, constant → highest is <b>3</b>.
      </>,
      <>
        (iii) <M tex="-9 = -9x^0" />, so the degree is <b>0</b> (a constant polynomial).
      </>,
      <>
        (iv) <M>4z</M> means <M>4z^1</M>, so the degree is <b>1</b> (a linear polynomial).
      </>,
    ],
  },
  {
    id: 'ch2-ex21-2',
    text: 'Write polynomials of degrees 1, 2 and 3. (Type them using ^ for powers, e.g. x^2.)',
    check: {
      kind: 'custom',
      fields: [
        { label: 'Degree 1:', placeholder: 'e.g. 3x + 7', check: polyOfDegree(1) },
        { label: 'Degree 2:', placeholder: 'e.g. x^2 + 5x + 1', check: polyOfDegree(2) },
        { label: 'Degree 3:', placeholder: 'e.g. 5y^3 + y^2 - 8', check: polyOfDegree(3) },
      ],
    },
    hints: ['The degree is the highest power. For degree 2, make sure there is a squared term and nothing higher.'],
    steps: [
      <>
        Degree 1 (linear): the highest power must be 1, e.g. <M>3z + 7</M>.
      </>,
      <>
        Degree 2 (quadratic): highest power 2, e.g. <M>x^2 + 5x + 1</M>.
      </>,
      <>
        Degree 3 (cubic): highest power 3, e.g. <M>5y^3 + y^2 + 2y - 1</M>. Many answers are correct!
      </>,
    ],
  },
  {
    id: 'ch2-ex21-3',
    text: (
      <>
        What are the coefficients of <M>x^2</M> and <M>x^3</M> in the polynomial <M>x^4 - 3x^3 + 6x^2 - 2x + 7</M>?
      </>
    ),
    check: {
      kind: 'num',
      answers: [
        { label: <>coefficient of <M>x^2</M>:</>, value: 6 },
        { label: <>coefficient of <M>x^3</M>:</>, value: -3 },
      ],
    },
    hints: ['The coefficient is the number multiplied by that power, and it includes the sign in front of it.'],
    steps: [
      <>
        The term with <M>x^2</M> is <M>+6x^2</M>, so the coefficient of <M>x^2</M> is <b>6</b>.
      </>,
      <>
        The term with <M>x^3</M> is <M>-3x^3</M>. The minus sign belongs to the coefficient, so it is <b>−3</b>.
      </>,
    ],
  },
  {
    id: 'ch2-ex21-4',
    text: (
      <>
        What is the coefficient of <M>z</M> in the polynomial <M>4z^3 + 5z^2 - 11</M>?
      </>
    ),
    check: { kind: 'num', answers: [{ value: 0 }] },
    hints: [
      <>
        Look carefully: is there any term with just <M>z</M> (power 1)?
      </>,
    ],
    steps: [
      <>
        The terms are <M>4z^3</M>, <M>5z^2</M> and <M>-11</M>. None of them is a "<M>z</M>" term.
      </>,
      <>
        We can write the polynomial as <M>4z^3 + 5z^2 + 0z - 11</M>. So the coefficient of <M>z</M> is <b>0</b>.
      </>,
    ],
  },
  {
    id: 'ch2-ex21-5',
    text: (
      <>
        What is the constant term of the polynomial <M>9x^3 + 5x^2 - 8x - 10</M>?
      </>
    ),
    check: { kind: 'num', answers: [{ value: -10 }] },
    hints: ['The constant term is the term with no variable in it. Keep its sign.'],
    steps: [
      <>
        The only term without <M>x</M> is <M>-10</M>.
      </>,
      <>
        So the constant term is <b>−10</b> (not 10: the sign is part of the term).
      </>,
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.2                                                    */
/* ------------------------------------------------------------------ */
export const ex22: QuestionData[] = [
  {
    id: 'ch2-ex22-1',
    text: (
      <>
        Find the value of the linear polynomial <M>5x - 3</M> if: (i) <M>x = 0</M> (ii) <M>x = -1</M> (iii) <M>x = 2</M>
      </>
    ),
    check: {
      kind: 'num',
      answers: [
        { label: '(i)', value: -3 },
        { label: '(ii)', value: -8 },
        { label: '(iii)', value: 7 },
      ],
    },
    hints: [
      <>
        Replace <M>x</M> by the number, inside brackets: <M>5 \times (\ldots) - 3</M>.
      </>,
    ],
    steps: [
      <>
        (i) <M>5 \times 0 - 3 = 0 - 3 = -3</M>
      </>,
      <>
        (ii) <M>5 \times (-1) - 3 = -5 - 3 = -8</M>
      </>,
      <>
        (iii) <M>5 \times 2 - 3 = 10 - 3 = 7</M>
      </>,
    ],
  },
  {
    id: 'ch2-ex22-2',
    text: (
      <>
        Find the value of the quadratic polynomial <M>7s^2 - 4s + 6</M> if: (i) <M>s = 0</M> (ii) <M>s = -3</M> (iii) <M>s = 4</M>
      </>
    ),
    check: {
      kind: 'num',
      answers: [
        { label: '(i)', value: 6 },
        { label: '(ii)', value: 81 },
        { label: '(iii)', value: 102 },
      ],
    },
    hints: [
      <>
        Square first, then multiply. <M>(-3)^2 = 9</M>, not −9.
      </>,
    ],
    steps: [
      <>
        (i) <M>7(0)^2 - 4(0) + 6 = 6</M>
      </>,
      <>
        (ii) <M>7(-3)^2 - 4(-3) + 6 = 7 \times 9 + 12 + 6 = 63 + 12 + 6 = 81</M>
      </>,
      <>
        (iii) <M>7(4)^2 - 4(4) + 6 = 7 \times 16 - 16 + 6 = 112 - 16 + 6 = 102</M>
      </>,
    ],
  },
  {
    id: 'ch2-ex22-3',
    text: "The present age of Salil's mother is three times Salil's present age. After 5 years, their ages will add up to 70 years. Find their present ages.",
    check: {
      kind: 'num',
      answers: [
        { label: 'Salil:', value: 15, unit: 'years' },
        { label: 'Mother:', value: 45, unit: 'years' },
      ],
    },
    hints: [
      <>
        Let Salil's present age be <M>x</M>. Then the mother's age is <M>3x</M>.
      </>,
      <>
        In 5 years, <b>both</b> get 5 years older: <M>(x + 5)</M> and <M>(3x + 5)</M>.
      </>,
    ],
    steps: [
      <>
        Let Salil's age = <M>x</M> years. Mother's age = <M>3x</M> years.
      </>,
      <>
        After 5 years: Salil = <M>x + 5</M>, Mother = <M>3x + 5</M>.
      </>,
      <>
        Their sum is 70: <M>(x + 5) + (3x + 5) = 70</M>, so <M>4x + 10 = 70</M>.
      </>,
      <>
        Subtract 10 from both sides: <M>4x = 60</M>. Divide by 4: <M>x = 15</M>.
      </>,
      <>
        Salil is <b>15 years</b> and his mother is <M>3 \times 15 =</M> <b>45 years</b>. Check: 20 + 50 = 70 ✓
      </>,
    ],
  },
  {
    id: 'ch2-ex22-4',
    text: 'The difference between two positive integers is 63. The ratio of the two integers is 2 : 5. Find the two integers.',
    check: {
      kind: 'num',
      answers: [
        { label: 'Smaller:', value: 42 },
        { label: 'Larger:', value: 105 },
      ],
    },
    hints: [
      <>
        A ratio 2 : 5 means the numbers are <M>2k</M> and <M>5k</M> for some number <M>k</M>.
      </>,
    ],
    steps: [
      <>
        Let the integers be <M>2k</M> and <M>5k</M>.
      </>,
      <>
        Difference: <M>5k - 2k = 63</M>, so <M>3k = 63</M> and <M>k = 21</M>.
      </>,
      <>
        The integers are <M>2 \times 21 = 42</M> and <M>5 \times 21 = 105</M>. Check: 105 − 42 = 63 ✓
      </>,
    ],
  },
  {
    id: 'ch2-ex22-5',
    text: 'Ruby has 3 times as many two-rupee coins as she has five-rupee coins. If she has a total of ₹88, how many coins does she have of each type?',
    check: {
      kind: 'num',
      answers: [
        { label: '₹5 coins:', value: 8 },
        { label: '₹2 coins:', value: 24 },
      ],
    },
    hints: [
      <>
        Let the number of ₹5 coins be <M>n</M>. Then the number of ₹2 coins is <M>3n</M>.
      </>,
      <>
        Money = (number of coins) × (value of each coin). Add the money from both types.
      </>,
    ],
    steps: [
      <>
        Number of ₹5 coins = <M>n</M>; number of ₹2 coins = <M>3n</M>.
      </>,
      <>
        Money from ₹5 coins = <M>5n</M>. Money from ₹2 coins = <M>2 \times 3n = 6n</M>.
      </>,
      <>
        Total: <M>5n + 6n = 88</M>, so <M>11n = 88</M> and <M>n = 8</M>.
      </>,
      <>
        She has <b>8 five-rupee coins</b> and <b>24 two-rupee coins</b>. Check: 40 + 48 = 88 ✓
      </>,
    ],
  },
  {
    id: 'ch2-ex22-6',
    text: 'A farmer cuts a 300 feet fence into two pieces of different sizes. The longer piece is four times as long as the shorter piece. How long are the two pieces?',
    check: {
      kind: 'num',
      answers: [
        { label: 'Shorter:', value: 60, unit: 'feet' },
        { label: 'Longer:', value: 240, unit: 'feet' },
      ],
    },
    hints: [
      <>
        Let the shorter piece be <M>x</M> feet. The longer piece is <M>4x</M>. Together they make the whole fence.
      </>,
    ],
    steps: [
      <>
        Shorter = <M>x</M>, longer = <M>4x</M>.
      </>,
      <>
        <M>x + 4x = 300</M> → <M>5x = 300</M> → <M>x = 60</M>.
      </>,
      <>
        The pieces are <b>60 feet</b> and <b>240 feet</b>.
      </>,
    ],
  },
  {
    id: 'ch2-ex22-7',
    text: 'If the length of a rectangle is three more than twice its width and its perimeter is 24 cm, what are the dimensions of the rectangle?',
    check: {
      kind: 'num',
      answers: [
        { label: 'Width:', value: 3, unit: 'cm' },
        { label: 'Length:', value: 9, unit: 'cm' },
      ],
    },
    hints: [
      <>
        Width = <M>w</M>. "Three more than twice the width" = <M>2w + 3</M>.
      </>,
      <>
        Perimeter = <M tex="2 \times (\text{length} + \text{width})" />.
      </>,
    ],
    steps: [
      <>
        Width = <M>w</M>, length = <M>2w + 3</M>.
      </>,
      <>
        Perimeter: <M>2\,(w + 2w + 3) = 24</M> → <M>2\,(3w + 3) = 24</M> → <M>6w + 6 = 24</M>.
      </>,
      <>
        <M>6w = 18</M> → <M>w = 3</M>. Length = <M>2 \times 3 + 3 = 9</M>.
      </>,
      <>
        The rectangle is <b>9 cm by 3 cm</b>. Check: 2 × (9 + 3) = 24 ✓
      </>,
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.3                                                    */
/* ------------------------------------------------------------------ */
export const ex23: QuestionData[] = [
  {
    id: 'ch2-ex23-1',
    text: (
      <>
        A student has ₹500 in her savings bank account. She gets ₹150 every month as pocket money (and saves it). How much money will she have at the end
        of months 1, 2 and 3? Find a linear expression for the amount she will have in the <M>n</M>th month.
      </>
    ),
    check: {
      kind: 'custom',
      fields: [
        { label: 'Month 1: ₹', check: numIs(650) },
        { label: 'Month 2: ₹', check: numIs(800) },
        { label: 'Month 3: ₹', check: numIs(950) },
        { label: 'nth month: ₹', placeholder: 'expression in n', check: polyEquals({ 0: 500, 1: 150 }, 'n') },
      ],
    },
    hints: ['Start with 500 and add 150 every month. After n months, 150 has been added n times.'],
    steps: [
      <>
        Month 1: <M>500 + 150 = 650</M>. Month 2: <M>650 + 150 = 800</M>. Month 3: <M>950</M>.
      </>,
      <>
        After <M>n</M> months, 150 is added <M>n</M> times: amount <M>= 500 + 150n</M>.
      </>,
      <>
        Check: <M>n = 3</M> gives <M>500 + 450 = 950</M> ✓. The amount grows by the same ₹150 each month: a linear pattern.
      </>,
    ],
  },
  {
    id: 'ch2-ex23-2',
    text: (
      <>
        A rally starts with 120 members. Each hour, 9 members drop out of the group. How many members will remain after 1, 2, 3 hours? Find a linear
        expression for the number of members at the end of the <M>n</M>th hour.
      </>
    ),
    check: {
      kind: 'custom',
      fields: [
        { label: 'After 1 h:', check: numIs(111) },
        { label: 'After 2 h:', check: numIs(102) },
        { label: 'After 3 h:', check: numIs(93) },
        { label: 'After n h:', placeholder: 'expression in n', check: polyEquals({ 0: 120, 1: -9 }, 'n') },
      ],
    },
    hints: ['Members go DOWN by 9 each hour, so we subtract 9 for every hour.'],
    steps: [
      <>
        <M>120 - 9 = 111</M>, <M>111 - 9 = 102</M>, <M>102 - 9 = 93</M>.
      </>,
      <>
        After <M>n</M> hours, 9 has been subtracted <M>n</M> times: members <M>= 120 - 9n</M>.
      </>,
    ],
  },
  {
    id: 'ch2-ex23-3',
    text: 'The length of a rectangle is 13 cm. Find the area if the breadth is (i) 12 cm, (ii) 10 cm, (iii) 8 cm. Find the linear pattern for the area when the breadth is b cm.',
    check: {
      kind: 'custom',
      fields: [
        { label: '(i) Area (cm²):', check: numIs(156) },
        { label: '(ii) Area (cm²):', check: numIs(130) },
        { label: '(iii) Area (cm²):', check: numIs(104) },
        { label: 'Area for breadth b:', placeholder: 'expression in b', check: polyEquals({ 1: 13 }, 'b') },
      ],
    },
    hints: ['Area of a rectangle = length × breadth.'],
    steps: [
      <>
        <M>13 \times 12 = 156</M>, <M>13 \times 10 = 130</M>, <M>13 \times 8 = 104</M> (all in cm²).
      </>,
      <>
        Area <M>= 13b</M>. Each time the breadth goes down by 2 cm, the area goes down by <M>13 \times 2 = 26</M> cm²: a constant difference, so it is a
        linear pattern.
      </>,
    ],
  },
  {
    id: 'ch2-ex23-4',
    text: 'A rectangular box has length 7 cm and breadth 11 cm. Find the volume if the height is (i) 5 cm, (ii) 9 cm, (iii) 13 cm. Find the linear pattern for the volume when the height is h cm.',
    check: {
      kind: 'custom',
      fields: [
        { label: '(i) Volume (cm³):', check: numIs(385) },
        { label: '(ii) Volume (cm³):', check: numIs(693) },
        { label: '(iii) Volume (cm³):', check: numIs(1001) },
        { label: 'Volume for height h:', placeholder: 'expression in h', check: polyEquals({ 1: 77 }, 'h') },
      ],
    },
    hints: ['Volume of a box = length × breadth × height. Here length × breadth = 7 × 11 = 77.'],
    steps: [
      <>
        Base area <M>= 7 \times 11 = 77</M> cm². Volume <M>= 77h</M>.
      </>,
      <>
        <M>77 \times 5 = 385</M>, <M>77 \times 9 = 693</M>, <M>77 \times 13 = 1001</M>.
      </>,
      <>Height goes up by 4 each time, so the volume goes up by 77 × 4 = 308 each time: a linear pattern.</>,
    ],
  },
  {
    id: 'ch2-ex23-5',
    text: 'Sarita is reading a book of 500 pages. She reads 20 pages every day. How many pages will be left after 15 days? Express this as a linear pattern (pages left after n days).',
    check: {
      kind: 'custom',
      fields: [
        { label: 'Pages left after 15 days:', check: numIs(200) },
        { label: 'Pages left after n days:', placeholder: 'expression in n', check: polyEquals({ 0: 500, 1: -20 }, 'n') },
      ],
    },
    hints: ['Each day the pages left go down by 20.'],
    steps: [
      <>
        Pages left after <M>n</M> days <M>= 500 - 20n</M>.
      </>,
      <>
        After 15 days: <M>500 - 20 \times 15 = 500 - 300 = 200</M> pages.
      </>,
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.4                                                    */
/* ------------------------------------------------------------------ */
export const ex24: QuestionData[] = [
  {
    id: 'ch2-ex24-1',
    text: 'A plant has height 1.75 feet and grows by 0.5 feet each month. (i) Find the height after 7 months. (iii) Find an expression relating height h and time t (months).',
    check: {
      kind: 'custom',
      fields: [
        { label: 'Height after 7 months (ft):', check: numIs(5.25) },
        { label: 'h =', placeholder: 'expression in t', check: polyEquals({ 0: 1.75, 1: 0.5 }, 't') },
      ],
    },
    hints: ['Start at 1.75 and add 0.5 for every month.'],
    steps: [
      <>
        <M>h = 1.75 + 0.5t</M>.
      </>,
      <>
        After 7 months: <M>1.75 + 0.5 \times 7 = 1.75 + 3.5 = 5.25</M> feet.
      </>,
      <>
        Table: t = 0, 1, 2, …, 10 gives h = 1.75, 2.25, 2.75, 3.25, 3.75, 4.25, 4.75, 5.25, 5.75, 6.25, 6.75.
      </>,
      <>It is linear growth because the height increases by the same amount (0.5 ft) every month.</>,
    ],
  },
  {
    id: 'ch2-ex24-2',
    text: 'A mobile phone is bought for ₹10,000. Its value decreases by ₹800 every year. (i) Find the value after 3 years. (iii) Find an expression relating the value v and time t (years).',
    check: {
      kind: 'custom',
      fields: [
        { label: 'Value after 3 years: ₹', check: numIs(7600) },
        { label: 'v =', placeholder: 'expression in t', check: polyEquals({ 0: 10000, 1: -800 }, 't') },
      ],
    },
    hints: ['The value goes down by 800 every year, so subtract 800 × (number of years).'],
    steps: [
      <>
        <M>v = 10000 - 800t</M>.
      </>,
      <>
        After 3 years: <M>10000 - 2400 = 7600</M> rupees.
      </>,
      <>Table: t = 0 … 8 gives 10000, 9200, 8400, 7600, 6800, 6000, 5200, 4400, 3600.</>,
      <>It is linear decay because the value decreases by the same amount (₹800) every year.</>,
    ],
  },
  {
    id: 'ch2-ex24-3',
    text: 'The population of a village is 750. Every year, 50 people move from a nearby city to the village. (i) Find the population after 6 years. (iii) Find an expression relating P and t.',
    check: {
      kind: 'custom',
      fields: [
        { label: 'Population after 6 years:', check: numIs(1050) },
        { label: 'P =', placeholder: 'expression in t', check: polyEquals({ 0: 750, 1: 50 }, 't') },
      ],
    },
    steps: [
      <>
        <M>P = 750 + 50t</M>.
      </>,
      <>
        After 6 years: <M>750 + 300 = 1050</M>.
      </>,
      <>Table: t = 0 … 10 gives 750, 800, 850, …, 1250. It grows by a constant 50 per year: linear growth.</>,
    ],
  },
  {
    id: 'ch2-ex24-4',
    text: 'A telecom company charges ₹600 for a recharge. The balance is reduced by ₹15 each day. (i) Write b(x), the balance after x days. (ii) After how many days will the balance run out?',
    check: {
      kind: 'custom',
      fields: [
        { label: 'b(x) =', placeholder: 'expression in x', check: polyEquals({ 0: 600, 1: -15 }, 'x') },
        { label: 'Runs out after (days):', check: numIs(40) },
      ],
    },
    hints: ['"Runs out" means the balance is 0. Solve 600 − 15x = 0.'],
    steps: [
      <>
        <M>b(x) = 600 - 15x</M>: it decreases by a fixed ₹15 each day, so it is linear decay.
      </>,
      <>
        Balance runs out when <M>600 - 15x = 0</M> → <M>15x = 600</M> → <M>x = 40</M> days.
      </>,
      <>Table: x = 1 … 10 gives 585, 570, 555, 540, 525, 510, 495, 480, 465, 450.</>,
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.5                                                    */
/* ------------------------------------------------------------------ */
export const ex25: QuestionData[] = [
  {
    id: 'ch2-ex25-1',
    text: (
      <>
        A learning platform charges a fixed monthly fee plus a cost per module. With 10 modules the bill was ₹400; with 14 modules it was ₹500. If{' '}
        <M>y = ax + b</M>, find <M>a</M> and <M>b</M>.
      </>
    ),
    check: {
      kind: 'num',
      answers: [
        { label: 'a =', value: 25 },
        { label: 'b =', value: 150 },
      ],
    },
    hints: ['4 extra modules cost ₹100 extra. So what does one module cost?', 'Then put x = 10, y = 400 into y = ax + b to find b.'],
    steps: [
      <>
        Write two equations: <M>400 = 10a + b</M> and <M>500 = 14a + b</M>.
      </>,
      <>
        Subtract the first from the second: <M>100 = 4a</M>, so <M>a = 25</M> (₹25 per module).
      </>,
      <>
        Put <M>a = 25</M> into the first: <M>400 = 250 + b</M> → <M>b = 150</M> (the fixed fee).
      </>,
      <>
        Relationship: <M>y = 25x + 150</M>. Check: <M>25 \times 14 + 150 = 500</M> ✓
      </>,
    ],
  },
  {
    id: 'ch2-ex25-2',
    text: (
      <>
        A gym charges a fixed monthly fee plus a cost per hour of badminton. For 10 hours the bill was ₹800; for 15 hours it was ₹1100. If{' '}
        <M>y = ax + b</M>, find <M>a</M> and <M>b</M>.
      </>
    ),
    check: {
      kind: 'num',
      answers: [
        { label: 'a =', value: 60 },
        { label: 'b =', value: 200 },
      ],
    },
    hints: ['5 extra hours cost ₹300 extra.'],
    steps: [
      <>
        <M>800 = 10a + b</M> and <M>1100 = 15a + b</M>.
      </>,
      <>
        Subtract: <M>300 = 5a</M> → <M>a = 60</M>.
      </>,
      <>
        <M>800 = 600 + b</M> → <M>b = 200</M>. So <M>y = 60x + 200</M>.
      </>,
    ],
  },
  {
    id: 'ch2-ex25-3',
    text: (
      <>
        The relationship between degrees Celsius and degrees Fahrenheit is <M tex="{}^\circ C = a\,{}^\circ F + b" />. Ice melts at 0 °C = 32 °F and water
        boils at 100 °C = 212 °F. Find <M>a</M> and <M>b</M>.
      </>
    ),
    check: {
      kind: 'num',
      answers: [
        { label: 'a =', value: 5 / 9, tol: 2e-3 },
        { label: 'b =', value: -160 / 9, tol: 2e-3 },
      ],
    },
    hints: ['Here °F plays the role of x and °C plays the role of y.', 'Write 0 = 32a + b and 100 = 212a + b, then subtract.'],
    steps: [
      <>
        <M>0 = 32a + b</M> and <M>100 = 212a + b</M>.
      </>,
      <>
        Subtract: <M>100 = 180a</M> → <M tex="a = \frac{100}{180} = \frac{5}{9}" />.
      </>,
      <>
        <M tex="b = -32a = -32 \times \frac{5}{9} = -\frac{160}{9} \approx -17.78" />.
      </>,
      <>
        So <M tex="C = \frac{5}{9}F - \frac{160}{9} = \frac{5}{9}(F - 32)" />. You can type the answers as fractions: 5/9 and -160/9.
      </>,
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.6                                                    */
/* ------------------------------------------------------------------ */
const sets26: { name: string; lines: { a: number; b: number }[]; note: string }[] = [
  { name: '(i)', lines: [{ a: 4, b: 0 }, { a: 2, b: 0 }, { a: 1, b: 0 }], note: 'All pass through the origin (b = 0). Bigger a makes a steeper line.' },
  { name: '(ii)', lines: [{ a: -6, b: 0 }, { a: -3, b: 0 }, { a: -1, b: 0 }], note: 'All pass through the origin and go DOWN from left to right (a < 0). The bigger the size of a, the steeper the fall.' },
  { name: '(iii)', lines: [{ a: 5, b: 0 }, { a: -5, b: 0 }], note: 'Same steepness, opposite directions: one rises, one falls. They are mirror images in the y-axis.' },
  { name: '(iv)', lines: [{ a: 3, b: -1 }, { a: 3, b: 0 }, { a: 3, b: 1 }], note: 'Same slope a = 3, so the lines are parallel. b shifts the line up or down: it is where the line cuts the y-axis.' },
  { name: '(v)', lines: [{ a: -2, b: -3 }, { a: -2, b: 0 }, { a: 2, b: 3 }], note: 'y = −2x − 3 and y = −2x are parallel (same slope −2). But y = 2x + 3 has slope +2, so it rises and is NOT parallel to them.' },
]

export const ex26: QuestionData[] = sets26.map((st, i) => ({
  id: `ch2-ex26-${i + 1}`,
  text: (
    <>
      Draw the graphs of {st.name}{' '}
      {st.lines.map((l, k) => (
        <span key={k}>
          <M tex={`y = ${l.a === 1 ? '' : l.a === -1 ? '-' : l.a}x${l.b > 0 ? ' + ' + l.b : l.b < 0 ? ' - ' + -l.b : ''}`} />
          {k < st.lines.length - 1 ? ', ' : ''}
        </span>
      ))}
      . Reflect on the role of <M>a</M> and <M>b</M>.
    </>
  ),
  check: { kind: 'self' },
  steps: [
    <>Make a small table for each line (take x = 0 and x = 1), plot the two points and join them with a ruler.</>,
    <LineSetGraph lines={st.lines} />,
    <>{st.note}</>,
  ],
}))

/* ------------------------------------------------------------------ */
/* End-of-chapter exercises                                            */
/* ------------------------------------------------------------------ */
export const exEnd: QuestionData[] = [
  {
    id: 'ch2-end-1',
    text: (
      <>
        Write a polynomial of degree 3 in the variable <M>x</M>, in which the coefficient of the <M>x^2</M> term is <M>-7</M>.
      </>
    ),
    check: {
      kind: 'custom',
      fields: [
        {
          placeholder: 'e.g. 2x^3 - ...',
          check: polyOfDegree(3, (p) =>
            Math.abs((p.get(2) ?? 0) + 7) < 1e-9 ? { ok: true, msg: 'Perfect: degree 3 and the x² coefficient is −7.' } : { ok: false, msg: 'It has degree 3, but the coefficient of x² must be −7.' },
          ),
        },
      ],
    },
    steps: [
      <>
        We need an <M>x^3</M> term (for degree 3) and the term <M>-7x^2</M>.
      </>,
      <>
        One answer: <M>x^3 - 7x^2 + 4x + 1</M>. Any polynomial like <M>ax^3 - 7x^2 + \ldots</M> with <M>a \neq 0</M> works.
      </>,
    ],
  },
  {
    id: 'ch2-end-2',
    text: (
      <>
        Find the values: (i) <M>5x^2 - 3x + 7</M> at <M>x = 1</M> (ii) <M>4t^3 - t^2 + 6</M> at <M>t = a</M>
      </>
    ),
    check: {
      kind: 'custom',
      fields: [
        { label: '(i)', check: numIs(9) },
        { label: '(ii)', placeholder: 'expression in a', check: polyEquals({ 3: 4, 2: -1, 0: 6 }, 'a') },
      ],
    },
    steps: [
      <>
        (i) <M>5(1)^2 - 3(1) + 7 = 5 - 3 + 7 = 9</M>
      </>,
      <>
        (ii) Replace every <M>t</M> by <M>a</M>: <M>4a^3 - a^2 + 6</M>. The value can itself be an expression!
      </>,
    ],
  },
  {
    id: 'ch2-end-3',
    text: (
      <>
        If we multiply a number by <M tex="\frac{5}{2}" /> and add <M tex="\frac{2}{3}" /> to the product, we get <M tex="-\frac{7}{12}" />. Find the number.
      </>
    ),
    check: { kind: 'num', answers: [{ label: 'Number =', value: -0.5 }] },
    hints: ['Write the equation: (5/2)x + 2/3 = −7/12. Move 2/3 to the other side first.', 'Use 12 as the common denominator: 2/3 = 8/12.'],
    steps: [
      <>
        <M tex="\frac{5}{2}x + \frac{2}{3} = -\frac{7}{12}" />
      </>,
      <>
        <M tex="\frac{5}{2}x = -\frac{7}{12} - \frac{8}{12} = -\frac{15}{12} = -\frac{5}{4}" />
      </>,
      <>
        <M tex="x = -\frac{5}{4} \times \frac{2}{5} = -\frac{1}{2}" />. The number is <b>−1/2</b>.
      </>,
    ],
  },
  {
    id: 'ch2-end-4',
    text: 'A positive number is 5 times another number. If 21 is added to both the numbers, then one of the new numbers becomes twice the other new number. What are the numbers?',
    check: {
      kind: 'num',
      answers: [
        { label: 'Smaller:', value: 7 },
        { label: 'Larger:', value: 35 },
      ],
    },
    hints: ['Numbers: x and 5x. After adding 21: x + 21 and 5x + 21. The bigger one is twice the smaller one.'],
    steps: [
      <>
        Let the numbers be <M>x</M> and <M>5x</M>. New numbers: <M>x + 21</M> and <M>5x + 21</M>.
      </>,
      <>
        The larger new number is twice the smaller: <M>5x + 21 = 2(x + 21) = 2x + 42</M>.
      </>,
      <>
        <M>3x = 21</M> → <M>x = 7</M>. The numbers are <b>7 and 35</b>. Check: 28 and 56, and 56 = 2 × 28 ✓
      </>,
    ],
  },
  {
    id: 'ch2-end-5',
    text: 'If you have ₹800 and you save ₹250 every month, find the amount you have after (i) 6 months (ii) 2 years. Express this as a linear pattern.',
    check: {
      kind: 'custom',
      fields: [
        { label: '(i) ₹', check: numIs(2300) },
        { label: '(ii) ₹', check: numIs(6800) },
        { label: 'After n months: ₹', placeholder: 'expression in n', check: polyEquals({ 0: 800, 1: 250 }, 'n') },
      ],
    },
    hints: ['2 years = 24 months!'],
    steps: [
      <>
        Amount after <M>n</M> months <M>= 800 + 250n</M>.
      </>,
      <>
        6 months: <M>800 + 1500 = 2300</M>.
      </>,
      <>
        2 years = 24 months: <M>800 + 250 \times 24 = 800 + 6000 = 6800</M>.
      </>,
    ],
  },
  {
    id: 'ch2-end-6',
    star: true,
    text: 'The digits of a two-digit number differ by 3. If the digits are interchanged, and the resulting number is added to the original number, we get 143. Find both the numbers.',
    check: {
      kind: 'num',
      anyOrder: true,
      answers: [
        { label: 'Number 1:', value: 85 },
        { label: 'Number 2:', value: 58 },
      ],
    },
    hints: ['A two-digit number with tens digit a and units digit b has value 10a + b (e.g. 47 = 10×4 + 7).', 'Add 10a + b and 10b + a. What do you get?'],
    steps: [
      <>
        Let the tens digit be <M>a</M> and units digit <M>b</M>. Number <M>= 10a + b</M>; reversed <M>= 10b + a</M>.
      </>,
      <>
        Sum: <M>11a + 11b = 143</M> → <M>a + b = 13</M>.
      </>,
      <>
        Digits differ by 3: <M>a - b = 3</M>. Adding the two equations: <M>2a = 16</M>, <M>a = 8</M>, <M>b = 5</M>.
      </>,
      <>
        The numbers are <b>85 and 58</b>. Check: 85 + 58 = 143 ✓
      </>,
    ],
  },
  ...(
    [
      { eq: 'y = -3x + 4', a: -3, b: 4, work: <>Already in the form <M>y = ax + b</M>.</> },
      { eq: '2y = 4x + 7', a: 2, b: 3.5, work: <>Divide every term by 2: <M tex="y = 2x + \frac{7}{2}" />.</> },
      { eq: '5y = 6x - 10', a: 1.2, b: -2, work: <>Divide by 5: <M tex="y = \frac{6}{5}x - 2" />.</> },
      { eq: '3y = 6x - 11', a: 2, b: -11 / 3, work: <>Divide by 3: <M tex="y = 2x - \frac{11}{3}" />.</> },
    ] as const
  ).map(
    (it, i): QuestionData => ({
      id: `ch2-end-7-${i + 1}`,
      star: true,
      text: (
        <>
          7({['i', 'ii', 'iii', 'iv'][i]}) For <M>{it.eq}</M>, find the slope and the <M>y</M>-intercept.
        </>
      ),
      check: {
        kind: 'num',
        answers: [
          { label: 'slope a =', value: it.a, tol: 2e-3 },
          { label: 'y-intercept b =', value: it.b, tol: 2e-3 },
        ],
      },
      hints: ['First make y alone on the left side (divide everything by the number in front of y).'],
      steps: [it.work, <>Slope = number with x = <b>{['−3', '2', '6/5', '2'][i]}</b>; y-intercept = constant = <b>{['4', '7/2', '−2', '−11/3'][i]}</b>. The line cuts the y-axis at (0, b).</>, <LineSetGraph lines={[{ a: it.a, b: it.b }]} />],
    }),
  ),
  {
    id: 'ch2-end-7-par',
    star: true,
    text: 'Of the four lines in Question 7, which two are parallel?',
    check: {
      kind: 'mcq',
      options: ['(i) and (ii)', '(ii) and (iv)', '(iii) and (iv)', 'None of them'],
      correct: 1,
      why: [
        'Their slopes are −3 and 2: different, so not parallel.',
        'Yes! Both have slope 2 (and different intercepts), so they are parallel.',
        'Slopes 6/5 and 2 are different.',
        'Look again: two of them have the same slope.',
      ],
    },
    steps: [<>Parallel lines have the same slope. Slopes: −3, 2, 6/5, 2. So (ii) and (iv) are parallel.</>, <LineSetGraph lines={[{ a: 2, b: 3.5 }, { a: 2, b: -11 / 3 }]} />],
  },
  {
    id: 'ch2-end-8',
    star: true,
    text: (
      <>
        Temperature in Kelvin (<M>x</M> K) and Fahrenheit (<M>y</M> °F) are related by <M tex="y = \frac{9}{5}(x - 273) + 32" />. (i) Find the temperature in
        °F at 313 K. (ii) If the temperature is 158 °F, find it in Kelvin.
      </>
    ),
    check: {
      kind: 'num',
      answers: [
        { label: '(i)', value: 104, unit: '°F' },
        { label: '(ii)', value: 343, unit: 'K' },
      ],
    },
    steps: [
      <>
        (i) <M tex="y = \frac{9}{5}(313 - 273) + 32 = \frac{9}{5} \times 40 + 32 = 72 + 32 = 104" /> °F.
      </>,
      <>
        (ii) <M tex="158 = \frac{9}{5}(x - 273) + 32" /> → <M tex="126 = \frac{9}{5}(x - 273)" /> → <M tex="x - 273 = 126 \times \frac{5}{9} = 70" />.
      </>,
      <>
        So <M>x = 343</M> K.
      </>,
    ],
  },
  {
    id: 'ch2-end-9',
    star: true,
    text: 'Work done = force × distance. Write this as a linear equation in w (work) and d (distance) for a constant force of 3 units, and find the work done when the distance is 2 units.',
    check: {
      kind: 'custom',
      fields: [
        { label: 'w =', placeholder: 'expression in d', check: polyEquals({ 1: 3 }, 'd') },
        { label: 'Work when d = 2:', check: numIs(6) },
      ],
    },
    steps: [
      <>
        <M>w = 3d</M>: a line through the origin with slope 3.
      </>,
      <>
        When <M>d = 2</M>, <M>w = 6</M>. On the graph, go to 2 on the d-axis, up to the line, and across: you reach 6.
      </>,
      <LineSetGraph lines={[{ a: 3, b: 0 }]} point={{ x: 2, y: 6 }} xLabel="d" yLabel="w" />,
    ],
  },
  {
    id: 'ch2-end-10',
    star: true,
    text: (
      <>
        The graph of a linear polynomial <M>p(x)</M> passes through <M>(1, 5)</M> and <M>(3, 11)</M>. (i) Find <M>p(x)</M>. (ii) Find where the graph cuts the
        axes.
      </>
    ),
    check: {
      kind: 'custom',
      fields: [
        { label: 'p(x) =', placeholder: 'ax + b', check: polyEquals({ 1: 3, 0: 2 }, 'x') },
        { label: 'Cuts the y-axis at y =', check: numIs(2) },
        { label: 'Cuts the x-axis at x =', check: numIs(-2 / 3) },
      ],
    },
    hints: ['From x = 1 to x = 3, y goes from 5 to 11. How much does y change for each 1 step of x?', 'The graph cuts the x-axis where y = 0.'],
    steps: [
      <>
        <M>p(x) = ax + b</M>: <M>5 = a + b</M> and <M>11 = 3a + b</M>.
      </>,
      <>
        Subtract: <M>6 = 2a</M>, <M>a = 3</M>; then <M>b = 2</M>. So <M>p(x) = 3x + 2</M>.
      </>,
      <>
        y-axis: put <M>x = 0</M> → <M>(0, 2)</M>. x-axis: put <M>3x + 2 = 0</M> → <M tex="x = -\tfrac{2}{3}" /> → <M tex="(-\tfrac{2}{3}, 0)" />.
      </>,
      <LineSetGraph lines={[{ a: 3, b: 2 }]} point={{ x: -2 / 3, y: 0 }} extraPoints={[{ x: 1, y: 5 }, { x: 3, y: 11 }, { x: 0, y: 2 }]} />,
    ],
  },
  {
    id: 'ch2-end-11',
    star: true,
    text: (
      <>
        <M>p(x) = ax + b</M> and <M>q(x) = cx + d</M> are linear polynomials such that (i) <M>p(0) = 5</M>; (ii) <M>p(x) - q(x)</M> cuts the x-axis at{' '}
        <M>(3, 0)</M>; (iii) <M>p(x) + q(x) = 6x + 4</M> for all <M>x</M>. Find <M>p(x)</M> and <M>q(x)</M>.
      </>
    ),
    check: {
      kind: 'custom',
      fields: [
        { label: 'p(x) =', check: polyEquals({ 1: 2, 0: 5 }, 'x') },
        { label: 'q(x) =', check: polyEquals({ 1: 4, 0: -1 }, 'x') },
      ],
    },
    hints: ['p(0) = b, so b = 5.', 'p + q = (a + c)x + (b + d). Compare with 6x + 4.'],
    steps: [
      <>
        <M>p(0) = b = 5</M>.
      </>,
      <>
        <M>p + q = (a + c)x + (b + d) = 6x + 4</M>, so <M>a + c = 6</M> and <M>5 + d = 4</M> → <M>d = -1</M>.
      </>,
      <>
        <M>p - q = (a - c)x + (5 - (-1)) = (a - c)x + 6</M>. It is 0 at <M>x = 3</M>: <M>3(a - c) + 6 = 0</M> → <M>a - c = -2</M>.
      </>,
      <>
        Add <M>a + c = 6</M> and <M>a - c = -2</M>: <M>2a = 4</M>, <M>a = 2</M>, <M>c = 4</M>.
      </>,
      <>
        <M>p(x) = 2x + 5</M>, <M>q(x) = 4x - 1</M>.
      </>,
    ],
  },
  {
    id: 'ch2-end-12',
    star: true,
    text: 'A growing pattern of hexagons is made with matchsticks; each new hexagon shares one side with the last one. Find the rule for stage n, the matchsticks at stage 15, and decide whether 200 matchsticks can form a stage.',
    visual: <HexagonPattern />,
    check: {
      kind: 'custom',
      fields: [
        { label: 'Matchsticks at stage n:', placeholder: 'expression in n', check: polyEquals({ 1: 5, 0: 1 }, 'n') },
        { label: 'Stage 15:', check: numIs(76) },
      ],
    },
    hints: ['Stage 1 uses 6 sticks. Each new hexagon needs only 5 new sticks, because one side is shared.'],
    steps: [
      <>Stages 1, 2, 3, 4, 5 need 6, 11, 16, 21, 26 matchsticks: the difference is always 5.</>,
      <>
        Rule: <M>6 + 5(n - 1) = 5n + 1</M>.
      </>,
      <>
        Stage 15: <M>5 \times 15 + 1 = 76</M>.
      </>,
      <>
        200 sticks? <M>5n + 1 = 200</M> → <M>5n = 199</M> → <M>n = 39.8</M>, not a whole number. So <b>no</b>, 200 matchsticks cannot form a stage.
      </>,
    ],
  },
  {
    id: 'ch2-end-13',
    star: true,
    text: (
      <>
        <M>p(x)</M> passes through <M>(2, 3)</M> and <M>(6, 11)</M>. <M>q(x)</M> passes through <M>(4, -1)</M> and is parallel to <M>p(x)</M>. Find{' '}
        <M>p(x)</M>, <M>q(x)</M>, and where each line meets the x-axis.
      </>
    ),
    check: {
      kind: 'custom',
      fields: [
        { label: 'p(x) =', check: polyEquals({ 1: 2, 0: -1 }, 'x') },
        { label: 'q(x) =', check: polyEquals({ 1: 2, 0: -9 }, 'x') },
        { label: 'p meets x-axis at x =', check: numIs(0.5) },
        { label: 'q meets x-axis at x =', check: numIs(4.5) },
      ],
    },
    hints: ['Parallel means q has the same slope as p.'],
    steps: [
      <>
        Slope of <M>p</M>: from x = 2 to 6 (up 4), y goes 3 to 11 (up 8). So <M>a = 8 \div 4 = 2</M>.
      </>,
      <>
        <M>3 = 2(2) + b</M> → <M>b = -1</M>. <M>p(x) = 2x - 1</M>.
      </>,
      <>
        <M>q</M> is parallel, so <M>q(x) = 2x + d</M>. Through <M>(4, -1)</M>: <M>-1 = 8 + d</M> → <M>d = -9</M>. <M>q(x) = 2x - 9</M>.
      </>,
      <>
        x-axis (y = 0): <M>2x - 1 = 0</M> → <M tex="(\tfrac12, 0)" />; <M>2x - 9 = 0</M> → <M tex="(\tfrac92, 0)" />.
      </>,
      <LineSetGraph lines={[{ a: 2, b: -1 }, { a: 2, b: -9 }]} extraPoints={[{ x: 2, y: 3 }, { x: 6, y: 11 }, { x: 4, y: -1 }]} wide />,
    ],
  },
  {
    id: 'ch2-end-14',
    star: true,
    text: (
      <>
        What do all linear functions of the form <M>f(x) = ax + a</M>, <M>a &gt; 0</M>, have in common?
      </>
    ),
    check: {
      kind: 'mcq',
      options: ['They all pass through the origin (0, 0)', 'They all pass through the point (−1, 0)', 'They are all parallel', 'They all have y-intercept 1'],
      correct: 1,
      why: [
        'Try x = 0: f(0) = a, which is not 0. So they do not pass through the origin.',
        'Yes! f(−1) = −a + a = 0 for every a. All these lines rise (a > 0) and meet at (−1, 0).',
        'Their slopes are all different (a changes), so they are not parallel.',
        'f(0) = a, so the y-intercept changes with a.',
      ],
    },
    steps: [
      <>
        <M>f(x) = ax + a = a(x + 1)</M>.
      </>,
      <>
        At <M>x = -1</M>: <M>f(-1) = a \times 0 = 0</M>, whatever <M>a</M> is. So every such line passes through <M>(-1, 0)</M>.
      </>,
      <>Also, each has a positive slope (rising lines), and its slope equals its y-intercept.</>,
      <LineSetGraph lines={[{ a: 0.5, b: 0.5 }, { a: 1, b: 1 }, { a: 2, b: 2 }, { a: 3, b: 3 }]} point={{ x: -1, y: 0 }} />,
    ],
  },
]

export const allQuestionIds = [...ex21, ...ex22, ...ex23, ...ex24, ...ex25, ...ex26, ...exEnd].map((q) => q.id)
