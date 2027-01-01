import type { ReactNode } from 'react'
import { Graph } from '../../components/Graph'
import { Rich } from '../../components/Rich'
import type { Solution, SolutionSet, Step } from '../../components/WorkedSolutions'
import { fmt } from '../../lib/math'
import { HexagonPattern, LineSetGraph } from './widgets/ExerciseVisuals'
import { gaps } from './gaps'
import * as P from './proofs'

const r = String.raw
const s = (t: string, why?: string, fig?: ReactNode): Step => ({ t, why, fig })

function Table({ x, xs, y, ys }: { x: string; xs: (number | string)[]; y: string; ys: (number | string)[] }) {
  return (
    <table className="data">
      <tbody>
        {[
          [x, xs] as const,
          [y, ys] as const,
        ].map(([head, cells]) => (
          <tr key={head}>
            <th>
              <Rich>{head}</Rich>
            </th>
            {cells.map((c, i) => (
              <td key={i}>{typeof c === 'number' ? fmt(c) : <Rich>{c}</Rich>}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const range = (lo: number, hi: number) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)

/** Table of values for y = ax + b at whole-number steps. */
function LinTable({ a, b, lo = 0, hi, x, y }: { a: number; b: number; lo?: number; hi: number; x: string; y: string }) {
  const xs = range(lo, hi)
  return <Table x={x} xs={xs} y={y} ys={xs.map((v) => a * v + b)} />
}

/** First-quadrant graph for a real-life situation, with a dot at each step. */
function LifeGraph({ a, b, hi, yMax, x, y }: { a: number; b: number; hi: number; yMax: number; x: string; y: string }) {
  return (
    <Graph
      xMin={0}
      xMax={hi}
      yMin={0}
      yMax={yMax}
      width={460}
      height={300}
      pad={yMax >= 10000 ? 46 : undefined}
      xStep={hi > 12 ? 5 : 1}
      xLabel={x}
      yLabel={y}
      lines={[{ a, b, from: 0, to: hi }]}
      points={hi > 12 ? [] : range(0, hi).map((v) => ({ x: v, y: a * v + b, r: 4 }))}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Solved examples 1-16                                                */
/* ------------------------------------------------------------------ */
const examples: Solution[] = [
  {
    id: 'eg1',
    label: 'Example 1',
    q: ['Red boxes have 4 pens each and blue boxes have 5 pencils each. Raju bought $x$ red boxes and $y$ blue boxes, and got 3 extra pens free. How many pens and pencils did he get altogether?'],
    idea: 'Equal groups mean multiplication: (number of boxes) × (items in each box).',
    steps: [
      s(r`Pens in $x$ red boxes: $4 \times x = 4x$.`, 'One box has 4, two boxes have 4 × 2, so x boxes have 4 × x.'),
      s(r`Pencils in $y$ blue boxes: $5 \times y = 5y$.`),
      s('Add the 3 free pens: $4x + 5y + 3$.', 'We cannot join 4x and 5y into one term, because x and y are different variables.'),
    ],
    answer: '$4x + 5y + 3$ items. Of these, $4x + 3$ are pens and $5y$ are pencils.',
    check: 'With 1 red box and 1 blue box: 4 + 5 + 3 = 12 items ✓',
  },
  {
    id: 'eg2',
    label: 'Example 2',
    q: ['A rectangular garden is $l$ metres long and $w$ metres wide. Wire fencing along the length costs ₹100 per metre, wooden fencing along the width costs ₹80 per metre, and seeds cost ₹50 per square metre. What is the total cost?'],
    idea: 'Fencing goes around the edge (length). Seeds cover the inside (area). Find each cost, then add.',
    steps: [
      s(r`Wire fence: $2l \times 100 = 200l$ rupees.`, 'A rectangle has two sides of length l.'),
      s(r`Wooden fence: $2w \times 80 = 160w$ rupees.`, 'It also has two sides of width w.'),
      s(r`Seeds: area $\times\ 50 = l \times w \times 50 = 50lw$ rupees.`),
      s('Total: $200l + 160w + 50lw$.'),
    ],
    answer: 'Total cost = ₹$(200l + 160w + 50lw)$',
  },
  {
    id: 'eg3',
    label: 'Example 3',
    q: ['A wire of length 20 cm is bent to form different rectangles. Write an expression for the area of such rectangles.'],
    idea: 'The wire becomes the perimeter, so the perimeter is always 20 cm.',
    steps: [
      s('Let the length be $x$ cm.'),
      s(r`Length + width $= 20 \div 2 = 10$, so width $= (10 - x)$ cm.`, 'Perimeter is 2 × (length + width), so length + width is half the wire.'),
      s('Area $= x(10 - x) = 10x - x^2$.', 'Multiply x by each term inside the bracket.'),
    ],
    answer: 'Area $= 10x - x^2$ cm²',
    check: 'For x = 7: 70 − 49 = 21, and a 7 cm by 3 cm rectangle has area 21 cm² ✓',
  },
  {
    id: 'eg4',
    label: 'Example 4',
    q: ['Find the perimeter of a square of side $x$.'],
    idea: 'Perimeter is the distance all the way round.',
    steps: [s('Add the four equal sides: $x + x + x + x = 4x$.'), s('The highest power of $x$ is 1, so $4x$ is a linear polynomial.')],
    answer: 'Perimeter $= 4x$',
  },
  {
    id: 'eg5',
    label: 'Example 5',
    q: ['A chess club charges a joining fee of ₹200 plus ₹50 for every match played. How much does a player pay for $m$ matches?'],
    idea: 'One part is paid once (₹200). The other part repeats for every match (₹50).',
    steps: [
      s(r`Cost of $m$ matches: $50 \times m = 50m$.`),
      s('Add the joining fee: $200 + 50m$.', undefined, <LinTable a={50} b={200} lo={1} hi={5} x="Matches, $m$" y="Amount (₹)" />),
      s('The amount goes up by ₹50 each time, so this is a linear pattern.'),
    ],
    answer: '₹$(200 + 50m)$',
  },
  {
    id: 'eg6',
    label: 'Example 6',
    q: ['The sum of two numbers is 64. One of the numbers is 10 more than the other. What are the two numbers?'],
    idea: 'Use one letter for the smaller number and describe the other number with it.',
    steps: [
      s('Let the smaller number be $x$. The larger number is $x + 10$.'),
      s('Their sum is 64: $x + (x + 10) = 64$.'),
      s('Combine like terms: $2x + 10 = 64$.'),
      s('Subtract 10 from both sides: $2x = 54$.', 'Doing the same thing to both sides keeps the equation balanced.'),
      s('Divide both sides by 2: $x = 27$. The larger number is $27 + 10 = 37$.'),
    ],
    answer: 'The numbers are **27 and 37**.',
    check: '27 + 37 = 64 and 37 − 27 = 10 ✓',
  },
  {
    id: 'eg7',
    label: 'Example 7',
    q: ['Bela has ₹100 for pocket money. She spends ₹5 every day. After how many days will she be left with ₹40?'],
    idea: 'Write the amount left after n days, then set it equal to 40.',
    steps: [
      s('In $n$ days she spends $5n$ rupees, so she has $100 - 5n$ left.'),
      s('We want $100 - 5n = 40$.'),
      s('Subtract 100 from both sides: $-5n = -60$.'),
      s('Divide both sides by $-5$: $n = 12$.', 'A negative divided by a negative is positive.'),
    ],
    answer: 'After **12 days**',
    check: '100 − 12 × 5 = 100 − 60 = 40 ✓',
  },
  {
    id: 'eg8',
    label: 'Example 8',
    q: ['An auto-rickshaw fare is ₹25 for the first 2 km. Then it increases by ₹15 per km. What is the fare for 10 km?'],
    idea: 'The first 2 km are already covered by the ₹25. Only the remaining km cost ₹15 each.',
    steps: [
      s('Extra distance: $10 - 2 = 8$ km.'),
      s(r`Cost of the extra distance: $15 \times 8 = 120$ rupees.`),
      s('Total fare: $25 + 120 = 145$ rupees.'),
      s(r`For $n$ km in general: $25 + 15(n - 2) = 25 + 15n - 30 = 15n - 5$.`, 'This rule works only when n is 2 or more.'),
    ],
    answer: 'Fare for 10 km = **₹145**',
    check: '15 × 10 − 5 = 145 ✓',
  },
  {
    id: 'eg9',
    label: 'Example 9',
    q: ['The cost of a journey is $C(d) = 100 + 60d$, where $d$ is the distance in km. Show how the cost increases for every km from 0 to 10 km.'],
    idea: 'Put each value of d into the formula and look at the change.',
    steps: [
      s(r`For example, $C(3) = 100 + 60 \times 3 = 280$. Do the same for each $d$.`, undefined, <LinTable a={60} b={100} hi={10} x="$d$ (km)" y="$C$ (₹)" />),
      s('Each extra km adds ₹60: $160 - 100 = 60$, $220 - 160 = 60$, and so on.'),
    ],
    answer: 'The cost rises by a fixed ₹60 per km, so this is **linear growth**.',
  },
  {
    id: 'eg10',
    label: 'Example 10',
    q: ['The height of water in a tank after $t$ months is $h(t) = 3 - 0.5t$ metres. How does the height change?'],
    idea: 'Make a table and look at the change from one month to the next.',
    steps: [
      s('Put $t = 0, 1, 2, 3, 4$ into $3 - 0.5t$.', undefined, <LinTable a={-0.5} b={3} hi={4} x="Month, $t$" y="$h$ (m)" />),
      s('Each month the height falls by 0.5 m.'),
    ],
    answer: 'The height falls by a fixed 0.5 m per month, so this is **linear decay**.',
  },
  {
    id: 'eg11',
    label: 'Example 11',
    q: ['A telecom company charges a fixed monthly fee and a cost per GB of data. For 10 GB the bill was ₹350. For 20 GB the bill was ₹550. If $y = ax + b$, find $a$ and $b$.'],
    idea: 'Each bill gives one equation. Two equations are enough to find two unknowns.',
    steps: [
      s('Put $x = 10, y = 350$: $350 = 10a + b$.'),
      s('Put $x = 20, y = 550$: $550 = 20a + b$.'),
      s('From the first equation, $b = 350 - 10a$.'),
      s('Put this into the second: $550 = 20a + 350 - 10a = 10a + 350$.', 'Now there is only one unknown left.'),
      s('So $10a = 200$ and $a = 20$.'),
      s('Then $b = 350 - 10(20) = 150$.'),
    ],
    proofs: P.twoFacts,
    answer: '$a = 20$, $b = 150$, so $y = 20x + 150$',
    check: '20 × 10 + 150 = 350 ✓ and 20 × 20 + 150 = 550 ✓',
  },
  {
    id: 'eg12',
    label: 'Example 12',
    q: ['Plot $(-1, -3), (0, 0), (1, 3), (3, 9), (4, 12)$. They lie on a straight line. Guess its equation.'],
    idea: 'Compare the y-coordinate with the x-coordinate in every point.',
    steps: [
      s(r`$-3 = 3 \times (-1)$, $0 = 3 \times 0$, $3 = 3 \times 1$, $9 = 3 \times 3$, $12 = 3 \times 4$.`),
      s(
        'In every point, $y$ is 3 times $x$.',
        undefined,
        <LineSetGraph lines={[{ a: 3, b: 0 }]} extraPoints={[{ x: -1, y: -3 }, { x: 0, y: 0 }, { x: 1, y: 3 }, { x: 3, y: 9 }, { x: 4, y: 12 }]} />,
      ),
    ],
    answer: '$y = 3x$',
  },
  {
    id: 'eg13',
    label: 'Example 13',
    q: ['Plot $(-3, 6), (-2, 4), (0, 0), (1, -2), (2, -4), (3, -6)$. They lie on a straight line. Guess its equation.'],
    idea: 'Compare y with x again. Here the signs are opposite, so the multiplier is negative.',
    steps: [
      s(r`$6 = -2 \times (-3)$, $4 = -2 \times (-2)$, $-2 = -2 \times 1$, $-4 = -2 \times 2$, $-6 = -2 \times 3$.`),
      s(
        'In every point, $y$ is $-2$ times $x$.',
        undefined,
        <LineSetGraph lines={[{ a: -2, b: 0 }]} extraPoints={[{ x: -3, y: 6 }, { x: -2, y: 4 }, { x: 0, y: 0 }, { x: 1, y: -2 }, { x: 2, y: -4 }, { x: 3, y: -6 }]} />,
      ),
    ],
    answer: '$y = -2x$',
  },
  {
    id: 'eg14',
    label: 'Example 14',
    q: [r`Draw the graphs of $y = \frac{1}{2}x$, $y = x$ and $y = 2x$. What can you conclude about $y = ax$, $a > 0$, as $a$ varies? What happens when $a > 1$ and when $a < 1$?`],
    idea: 'Two points fix a line. (0, 0) is on all three, so find one more point for each.',
    steps: [
      s(r`$y = \frac{1}{2}x$: when $x = 4$, $y = 2$. Join $(0, 0)$ and $(4, 2)$.`, 'Choosing an even x avoids fractions.'),
      s('$y = x$: when $x = 3$, $y = 3$. Join $(0, 0)$ and $(3, 3)$.'),
      s('$y = 2x$: when $x = 2$, $y = 4$. Join $(0, 0)$ and $(2, 4)$.', undefined, <LineSetGraph lines={[{ a: 0.5, b: 0 }, { a: 1, b: 0 }, { a: 2, b: 0 }]} extraPoints={[{ x: 4, y: 2 }, { x: 3, y: 3 }, { x: 2, y: 4 }]} />),
    ],
    answer: 'Every line $y = ax$ passes through the origin. With $a > 1$ it is steeper than $y = x$; with $0 < a < 1$ it is less steep.',
  },
  {
    id: 'eg15',
    label: 'Example 15',
    q: [r`Draw the graphs of $y = -\frac{1}{3}x$, $y = -x$ and $y = -3x$. What can you conclude about $y = -ax$, $a > 0$, as $a$ varies? What happens when $a > 1$ and when $a < 1$?`],
    idea: 'Same method as Example 14. Watch the minus sign: a positive x gives a negative y.',
    steps: [
      s(r`$y = -\frac{1}{3}x$: when $x = 3$, $y = -1$. Join $(0, 0)$ and $(3, -1)$.`),
      s('$y = -x$: when $x = 2$, $y = -2$. Join $(0, 0)$ and $(2, -2)$.'),
      s('$y = -3x$: when $x = 1$, $y = -3$. Join $(0, 0)$ and $(1, -3)$.', undefined, <LineSetGraph lines={[{ a: -1 / 3, b: 0 }, { a: -1, b: 0 }, { a: -3, b: 0 }]} extraPoints={[{ x: 3, y: -1 }, { x: 2, y: -2 }, { x: 1, y: -3 }]} />),
    ],
    answer: 'All the lines pass through the origin and fall from left to right. With $a > 1$ the line falls more steeply than $y = -x$; with $0 < a < 1$ it falls less steeply.',
  },
  {
    id: 'eg16',
    label: 'Example 16',
    q: ['(a) Draw the graphs of $y = 2x - 1$, $y = 2x + 1$ and $y = 2x + 5$. What can you conclude about $y = ax + b$ when $a$ is fixed but $b$ varies?', '(b) Where do $y = x + 3$, $y = 2x + 5$ and $y = 3x - 2$ cut the y-axis?'],
    idea: 'Put x = 0 to see where a line cuts the y-axis. Then find one more point.',
    steps: [
      s('(a) $y = 2x - 1$: points $(0, -1)$ and $(1, 1)$.'),
      s('$y = 2x + 1$: points $(0, 1)$ and $(1, 3)$.'),
      s('$y = 2x + 5$: points $(0, 5)$ and $(-1, 3)$.', undefined, <LineSetGraph lines={[{ a: 2, b: -1 }, { a: 2, b: 1 }, { a: 2, b: 5 }]} extraPoints={[{ x: 0, y: -1 }, { x: 0, y: 1 }, { x: 0, y: 5 }]} />),
      s('The lines never meet. All three go up 2 for every 1 step right.'),
      s('(b) Put $x = 0$ in each equation: $y = 3$, $y = 5$ and $y = -2$.', 'Every point on the y-axis has x = 0.', <LineSetGraph lines={[{ a: 1, b: 3 }, { a: 2, b: 5 }, { a: 3, b: -2 }]} extraPoints={[{ x: 0, y: 3 }, { x: 0, y: 5 }, { x: 0, y: -2 }]} />),
    ],
    answer: '(a) Same $a$ with different $b$ gives **parallel lines**; $b$ only shifts the line up or down. (b) They cut the y-axis at $(0, 3)$, $(0, 5)$ and $(0, -2)$: always at $(0, b)$.',
  },
]

/* ------------------------------------------------------------------ */
/* Think and Reflect                                                   */
/* ------------------------------------------------------------------ */
const think: Solution[] = [
  {
    id: 'tr1',
    label: 'Page 17, after Example 2',
    q: ['1. Identify the terms, variables and coefficients of $200l + 160w + 50lw$.', '2. How is it different from the expression in Example 1?'],
    idea: 'Terms are the parts joined by + or −. In each term, the number is the coefficient and the letters are the variables.',
    steps: [
      s('Split at the + signs. The terms are $200l$, $160w$ and $50lw$.'),
      s('The letters used are $l$ and $w$. These are the variables.'),
      s('The numbers multiplying them are 200 (of $l$), 160 (of $w$) and 50 (of $lw$).'),
      s('Compare with $4x + 5y + 3$: that has a constant term, 3, and no term with two variables multiplied together.'),
    ],
    answer: 'Terms $200l, 160w, 50lw$; variables $l, w$; coefficients 200, 160, 50. Unlike Example 1, it has a product term $50lw$ and no constant term.',
  },
  {
    id: 'tr2',
    label: 'Page 17, after Example 3',
    q: ['1. Identify the terms, variables and coefficients of $10x - x^2$.', '2. Point out a similarity or difference between the expressions in Examples 1 and 3.'],
    idea: 'Keep the minus sign with its term, and remember the invisible 1 in front of x².',
    steps: [
      s('The terms are $10x$ and $-x^2$.'),
      s('The only variable is $x$.'),
      s(r`The coefficient of $x$ is 10. The coefficient of $x^2$ is $-1$.`, '−x² means −1 × x².'),
      s('Compare with $4x + 5y + 3$: both are made of terms with coefficients. Example 1 has two variables, each with power 1, and a constant. Example 3 has one variable, a squared term and no constant.'),
    ],
    answer: 'Terms $10x, -x^2$; variable $x$; coefficients 10 and −1. Example 1 uses two variables; Example 3 uses one variable with highest power 2.',
  },
  {
    id: 'tr3',
    label: 'Page 19, after Example 4',
    q: ['Find the perimeter of squares with sides 1 cm, 1.5 cm, 2 cm, 2.5 cm and 3 cm. What will happen to the perimeters if the sides increase by 0.5 cm?'],
    idea: 'Perimeter of a square = 4 × side.',
    steps: [
      s('Multiply each side by 4.', undefined, <Table x="Side (cm)" xs={[1, 1.5, 2, 2.5, 3]} y="Perimeter (cm)" ys={[4, 6, 8, 10, 12]} />),
      s('The differences are $6 - 4 = 2$, $8 - 6 = 2$, $10 - 8 = 2$, $12 - 10 = 2$.'),
      s(r`In general, $4(x + 0.5) = 4x + 2$.`, 'Each of the 4 sides grows by 0.5 cm, and 4 × 0.5 = 2.'),
    ],
    answer: '4, 6, 8, 10 and 12 cm. Each 0.5 cm increase in the side adds **2 cm** to the perimeter.',
  },
  {
    id: 'tr4',
    label: 'Page 19, after Example 5',
    q: ['If a player paid ₹750, how many matches did they play?'],
    idea: 'Set the amount 200 + 50m equal to 750 and solve.',
    steps: [s('$200 + 50m = 750$'), s('Subtract 200 from both sides: $50m = 550$.', 'This removes the joining fee.'), s('Divide both sides by 50: $m = 11$.')],
    answer: '**11 matches**',
    check: '200 + 50 × 11 = 200 + 550 = 750 ✓',
  },
  {
    id: 'tr5',
    label: 'Page 20, after Example 6',
    q: ['The area of the wire rectangle, $10x - x^2$, is a function of $x$. Can you interpret this as an input-output process? What value does it take when $x = 6$ cm?'],
    idea: 'The input is the length x. The output is the area.',
    steps: [
      s('Input $x$ → multiply by 10 → subtract the square of $x$ → output the area.'),
      s(r`For $x = 6$: $10 \times 6 - 6^2$.`),
      s('$= 60 - 36 = 24$.', 'Work out the square before subtracting.'),
    ],
    answer: 'Yes: put in a length, get out an area. When $x = 6$ cm the area is **24 cm²**.',
    check: 'The width is 10 − 6 = 4 cm, and 6 × 4 = 24 ✓',
  },
  {
    id: 'tr6',
    label: 'Page 22, tile pattern',
    q: ['The tile pattern starts 1, 3, 5, 7. Predict the number of squares in the next three stages, and write the sequence up to Stage 7.'],
    idea: 'Find the amount added each time, then keep adding it.',
    steps: [
      s('The differences are $3 - 1 = 2$, $5 - 3 = 2$, $7 - 5 = 2$. Each stage adds 2 tiles.'),
      s('Stage 5: $7 + 2 = 9$. Stage 6: $9 + 2 = 11$. Stage 7: $11 + 2 = 13$.'),
    ],
    answer: 'The next three stages have 9, 11 and 13 squares. The sequence is **1, 3, 5, 7, 9, 11, 13**.',
  },
  {
    id: 'tr7',
    label: 'Page 22, using 2n − 1',
    q: ['Using $2n - 1$, find the number of tiles in the 15th and 26th stages. Which stages contain 21 tiles and 47 tiles?'],
    idea: 'If the stage is known, substitute it for n. If the number of tiles is known, make an equation and solve for n.',
    steps: [
      s(r`15th stage: $2 \times 15 - 1 = 29$.`),
      s(r`26th stage: $2 \times 26 - 1 = 51$.`),
      s('21 tiles: $2n - 1 = 21$, so $2n = 22$ and $n = 11$.', 'Add 1 to both sides, then divide by 2.'),
      s('47 tiles: $2n - 1 = 47$, so $2n = 48$ and $n = 24$.'),
    ],
    answer: 'Stage 15 has **29** tiles and Stage 26 has **51**. **Stage 11** has 21 tiles and **Stage 24** has 47.',
  },
  {
    id: 'tr8',
    label: 'Page 23, after Example 7',
    q: ['What amount will Bela have left on the 15th day? How many days will it take for the entire amount to be spent?'],
    idea: 'Use 100 − 5n. "Everything spent" means the amount left is 0.',
    steps: [s(r`15th day: $100 - 5 \times 15 = 100 - 75 = 25$.`), s('All spent: $100 - 5n = 0$.'), s('Add $5n$ to both sides: $100 = 5n$, so $n = 20$.')],
    answer: '**₹25** is left on the 15th day. All the money is spent in **20 days**.',
  },
  {
    id: 'tr9',
    label: 'Page 23, after Example 8',
    q: ['For how many km will the auto-rickshaw fare be ₹130?'],
    idea: 'The fare for n km is 15n − 5. Set it equal to 130.',
    steps: [s('$15n - 5 = 130$'), s('Add 5 to both sides: $15n = 135$.'), s('Divide by 15: $n = 9$.')],
    answer: '**9 km**',
    check: '25 + 15 × (9 − 2) = 25 + 105 = 130 ✓',
  },
  {
    id: 'tr10',
    label: 'Page 24, after Example 9',
    q: ['For $C(d) = 100 + 60d$: what is the cost for travelling 15 km? For how many km will the cost be ₹700?'],
    idea: 'First part: d is known. Second part: C is known.',
    steps: [s(r`$C(15) = 100 + 60 \times 15 = 100 + 900 = 1000$.`), s('For ₹700: $100 + 60d = 700$.'), s('Subtract 100: $60d = 600$. Divide by 60: $d = 10$.')],
    answer: '15 km costs **₹1000**. ₹700 takes you **10 km**.',
  },
  {
    id: 'tr11',
    label: 'Page 25, after Example 10',
    q: ['For $h(t) = 3 - 0.5t$: what will be the height of the water at the end of 5 months?'],
    idea: 'Substitute t = 5.',
    steps: [s(r`$h(5) = 3 - 0.5 \times 5$`), s('$= 3 - 2.5 = 0.5$')],
    answer: '**0.5 m**',
  },
  {
    id: 'tr12',
    label: 'Page 27, after Example 11',
    q: ['What do the numbers 20 and 150 in $y = 20x + 150$ represent?'],
    idea: 'See what happens when x = 0, and when x increases by 1.',
    steps: [
      s(r`With no data used, $x = 0$: $y = 20 \times 0 + 150 = 150$.`, 'She pays this even if she uses nothing.'),
      s('When $x$ goes up by 1 GB, $y$ goes up by 20.'),
    ],
    answer: '**150** is the fixed monthly fee (₹150). **20** is the cost of each GB (₹20 per GB).',
  },
  {
    id: 'tr13',
    label: 'Page 28, points on a line',
    q: ['Identify other points on the line $y = 2x + 1$ by completing the table for $x = 1, 2, 5, 7, 9, 12, 20$. Plot the points.'],
    idea: 'Double each x and add 1.',
    steps: [
      s(r`For example, $x = 2$ gives $y = 2 \times 2 + 1 = 5$.`, undefined, <Table x="$x$" xs={[1, 2, 5, 7, 9, 12, 20]} y="$y$" ys={[3, 5, 11, 15, 19, 25, 41]} />),
      s(
        'Plot each pair as a point. All of them fall on one straight line.',
        undefined,
        <Graph xMin={0} xMax={22} yMin={0} yMax={45} width={460} height={380} xStep={2} yStep={5} lines={[{ a: 2, b: 1 }]} points={[1, 2, 5, 7, 9, 12, 20].map((x) => ({ x, y: 2 * x + 1, r: 5, label: `(${x}, ${2 * x + 1})` }))} />,
      ),
    ],
    answer: 'The missing values are $y = 5, 11, 19, 25, 41$.',
  },
  {
    id: 'tr14',
    label: 'Page 33, after Example 15',
    q: ['Differentiate between the graphs of $y = 3x + 1$ and $y = -3x + 1$.'],
    idea: 'Compare the slopes (a) and the y-intercepts (b).',
    steps: [
      s('Both have $b = 1$, so both cut the y-axis at $(0, 1)$.'),
      s('The slopes are 3 and $-3$. The first line rises from left to right; the second falls.'),
      s('The size of the slope is the same, so they are equally steep.', undefined, <LineSetGraph lines={[{ a: 3, b: 1 }, { a: -3, b: 1 }]} point={{ x: 0, y: 1 }} />),
    ],
    answer: 'They meet at $(0, 1)$ and are equally steep, but $y = 3x + 1$ rises (growth) and $y = -3x + 1$ falls (decay). Each is the mirror image of the other in the y-axis.',
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.1                                                    */
/* ------------------------------------------------------------------ */
const set21: Solution[] = [
  {
    id: '21-1',
    label: 'Question 1',
    q: ['Find the degrees of the following polynomials:', '(i) $2x^2 - 5x + 3$', '(ii) $y^3 + 2y - 1$', '(iii) $-9$', '(iv) $4z - 3$'],
    idea: 'The degree is the highest power of the variable. Write the power of every term and pick the biggest.',
    steps: [
      s('(i) The powers of $x$ are 2, 1 and 0. The highest is 2, so the degree is **2**.', 'A constant such as 3 is 3x⁰, so its power is 0.'),
      s('(ii) The powers of $y$ are 3, 1 and 0. The degree is **3**.'),
      s('(iii) $-9 = -9x^0$. The only power is 0, so the degree is **0**.', 'Any non-zero number to the power 0 is 1, so −9x⁰ = −9 × 1.'),
      s('(iv) $4z = 4z^1$. The powers are 1 and 0, so the degree is **1**.'),
    ],
    answer: '(i) 2  (ii) 3  (iii) 0  (iv) 1',
  },
  {
    id: '21-2',
    label: 'Question 2',
    q: ['Write polynomials of degrees 1, 2 and 3.'],
    idea: 'Start with a term that has the power you need. Then add any terms with smaller powers.',
    steps: [
      s('Degree 1: start with an $x$ term, e.g. $2x$, and add a constant: $2x + 5$.'),
      s('Degree 2: start with an $x^2$ term: $x^2 - 3x + 4$.'),
      s('Degree 3: start with an $x^3$ term: $4x^3 + x^2 - 7$.', 'You may leave out some powers. Only the highest one decides the degree.'),
    ],
    answer: 'For example $2x + 5$, $x^2 - 3x + 4$ and $4x^3 + x^2 - 7$. Many other answers are correct.',
  },
  {
    id: '21-3',
    label: 'Question 3',
    q: ['What are the coefficients of $x^2$ and $x^3$ in the polynomial $x^4 - 3x^3 + 6x^2 - 2x + 7$?'],
    idea: 'Find the term with that power. The number in front, with its sign, is the coefficient.',
    steps: [s('The $x^2$ term is $+6x^2$. Its coefficient is **6**.'), s('The $x^3$ term is $-3x^3$. Its coefficient is **−3**.', 'The minus sign belongs to the term that follows it.')],
    answer: 'Coefficient of $x^2$ is **6**; coefficient of $x^3$ is **−3**.',
  },
  {
    id: '21-4',
    label: 'Question 4',
    q: ['What is the coefficient of $z$ in the polynomial $4z^3 + 5z^2 - 11$?'],
    idea: 'Look for a term with just z (power 1). If it is missing, its coefficient is 0.',
    steps: [s('The terms are $4z^3$, $5z^2$ and $-11$. None of them is a $z$ term.'), s('We can write the polynomial as $4z^3 + 5z^2 + 0z - 11$.', 'Adding 0z adds nothing, so the value stays the same.')],
    answer: 'The coefficient of $z$ is **0**.',
  },
  {
    id: '21-5',
    label: 'Question 5',
    q: ['What is the constant term of the polynomial $9x^3 + 5x^2 - 8x - 10$?'],
    idea: 'The constant term has no variable.',
    steps: [s('$9x^3$, $5x^2$ and $-8x$ all contain $x$.'), s('The only term without $x$ is $-10$.')],
    answer: 'The constant term is **−10**.',
    check: 'Put x = 0: every other term becomes 0 and −10 is left ✓',
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.2                                                    */
/* ------------------------------------------------------------------ */
const set22: Solution[] = [
  {
    id: '22-1',
    label: 'Question 1',
    q: ['Find the value of the linear polynomial $5x - 3$ if: (i) $x = 0$ (ii) $x = -1$ (iii) $x = 2$'],
    idea: 'Replace x by the number, in brackets. Multiply first, then subtract.',
    steps: [s('(i) $5(0) - 3 = 0 - 3 = -3$'), s('(ii) $5(-1) - 3 = -5 - 3 = -8$', 'Positive × negative is negative.'), s('(iii) $5(2) - 3 = 10 - 3 = 7$')],
    answer: '(i) −3  (ii) −8  (iii) 7',
  },
  {
    id: '22-2',
    label: 'Question 2',
    q: ['Find the value of the quadratic polynomial $7s^2 - 4s + 6$ if: (i) $s = 0$ (ii) $s = -3$ (iii) $s = 4$'],
    idea: 'Square first, then multiply, then add or subtract.',
    steps: [
      s('(i) $7(0)^2 - 4(0) + 6 = 0 - 0 + 6 = 6$'),
      s('(ii) $7(-3)^2 - 4(-3) + 6 = 7(9) + 12 + 6 = 63 + 12 + 6 = 81$', '(−3)² = (−3) × (−3) = +9, and −4 × (−3) = +12.'),
      s('(iii) $7(4)^2 - 4(4) + 6 = 7(16) - 16 + 6 = 112 - 16 + 6 = 102$'),
    ],
    answer: '(i) 6  (ii) 81  (iii) 102',
  },
  {
    id: '22-3',
    label: 'Question 3',
    q: ['The present age of Salil’s mother is three times Salil’s present age. After 5 years, their ages will add up to 70 years. Find their present ages.'],
    idea: 'Let Salil’s age be x. Remember that both people get 5 years older.',
    steps: [
      s('Let Salil’s present age be $x$ years. His mother’s present age is $3x$ years.'),
      s('After 5 years, Salil will be $x + 5$ and his mother will be $3x + 5$.'),
      s('The ages then add up to 70: $(x + 5) + (3x + 5) = 70$.'),
      s('Combine like terms: $4x + 10 = 70$.'),
      s('Subtract 10 from both sides: $4x = 60$.'),
      s(r`Divide both sides by 4: $x = 15$. The mother is $3 \times 15 = 45$.`),
    ],
    answer: 'Salil is **15 years** old and his mother is **45 years** old.',
    check: 'After 5 years they are 20 and 50, and 20 + 50 = 70 ✓',
  },
  {
    id: '22-4',
    label: 'Question 4',
    q: ['The difference between two positive integers is 63. The ratio of the two integers is 2 : 5. Find the two integers.'],
    idea: 'A ratio of 2 : 5 means 2 equal parts and 5 equal parts. Let one part be k.',
    steps: [
      s('Let the integers be $2k$ and $5k$.'),
      s('Their difference is 63: $5k - 2k = 63$.'),
      s('So $3k = 63$ and $k = 21$.', '5 parts minus 2 parts leaves 3 parts.'),
      s(r`The integers are $2 \times 21 = 42$ and $5 \times 21 = 105$.`),
    ],
    answer: '**42 and 105**',
    check: '105 − 42 = 63, and 42 : 105 = 2 : 5 (divide both by 21) ✓',
  },
  {
    id: '22-5',
    label: 'Question 5',
    q: ['Ruby has 3 times as many two-rupee coins as she has five-rupee coins. If she has a total of ₹88, how many coins does she have of each type?'],
    idea: 'Separate the number of coins from the value of the coins. Money = number × value.',
    steps: [
      s('Let the number of ₹5 coins be $n$. Then the number of ₹2 coins is $3n$.'),
      s(r`Money in ₹5 coins: $5 \times n = 5n$. Money in ₹2 coins: $2 \times 3n = 6n$.`),
      s('The total is ₹88: $5n + 6n = 88$.'),
      s('So $11n = 88$ and $n = 8$.'),
      s(r`₹2 coins: $3 \times 8 = 24$.`),
    ],
    answer: '**8 five-rupee coins** and **24 two-rupee coins**',
    check: '8 × 5 + 24 × 2 = 40 + 48 = 88 ✓',
  },
  {
    id: '22-6',
    label: 'Question 6',
    q: ['A farmer cuts a 300 feet fence into two pieces of different sizes. The longer piece is four times as long as the shorter piece. How long are the two pieces?'],
    idea: 'The two pieces together make the whole fence.',
    steps: [s('Let the shorter piece be $x$ feet. The longer piece is $4x$ feet.'), s('Together: $x + 4x = 300$.'), s('So $5x = 300$ and $x = 60$.'), s(r`Longer piece: $4 \times 60 = 240$.`)],
    answer: '**60 feet and 240 feet**',
    check: '60 + 240 = 300 ✓',
  },
  {
    id: '22-7',
    label: 'Question 7',
    q: ['If the length of a rectangle is three more than twice its width and its perimeter is 24 cm, what are the dimensions of the rectangle?'],
    idea: 'Let the width be w. Translate "three more than twice its width" as 2w + 3.',
    steps: [
      s('Let the width be $w$ cm. The length is $2w + 3$ cm.'),
      s('Perimeter $= 2(\\text{length} + \\text{width})$, so $2(2w + 3 + w) = 24$.'),
      s('Simplify inside the bracket: $2(3w + 3) = 24$.'),
      s('Divide both sides by 2: $3w + 3 = 12$.'),
      s('Subtract 3: $3w = 9$. Divide by 3: $w = 3$.'),
      s('Length: $2(3) + 3 = 9$.'),
    ],
    answer: 'Width **3 cm**, length **9 cm**',
    check: '2 × (9 + 3) = 24 ✓',
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.3                                                    */
/* ------------------------------------------------------------------ */
const set23: Solution[] = [
  {
    id: '23-1',
    label: 'Question 1',
    q: ['A student has ₹500 in her savings bank account. She gets ₹150 every month as pocket money. How much money will she have at the end of every month from the second month onwards? Find a linear expression to represent the amount she will have in the $n$th month.'],
    idea: 'We take ₹500 as the amount before the first pocket money arrives, and assume she saves all of it.',
    steps: [
      s('End of month 1: $500 + 150 = 650$.'),
      s('End of month 2: $650 + 150 = 800$. Month 3: $950$. Month 4: $1100$.', undefined, <LinTable a={150} b={500} lo={1} hi={6} x="Month, $n$" y="Amount (₹)" />),
      s(r`After $n$ months, ₹150 has been added $n$ times: $500 + 150 \times n$.`),
    ],
    answer: 'From the second month: ₹800, ₹950, ₹1100, … In the $n$th month she has ₹$(500 + 150n)$.',
    check: 'n = 2 gives 500 + 300 = 800 ✓',
  },
  {
    id: '23-2',
    label: 'Question 2',
    q: ['A rally starts with 120 members. Each hour, 9 members drop out of the group. How many members will remain after 1, 2, 3, … hours? Find a linear expression to represent the number of members at the end of the $n$th hour.'],
    idea: 'The number goes down by the same amount every hour, so subtract 9 repeatedly.',
    steps: [
      s('After 1 hour: $120 - 9 = 111$. After 2 hours: $111 - 9 = 102$. After 3 hours: $102 - 9 = 93$.'),
      s(r`After $n$ hours, 9 has been subtracted $n$ times: $120 - 9n$.`, undefined, <LinTable a={-9} b={120} hi={6} x="Hours, $n$" y="Members" />),
      s('The rule works only up to $n = 13$, when 3 members are left.', 'The number of members cannot be negative: 120 − 9 × 14 would be −6.'),
    ],
    answer: '111, 102, 93, … members. At the end of the $n$th hour: $120 - 9n$.',
  },
  {
    id: '23-3',
    label: 'Question 3',
    q: ['The length of a rectangle is 13 cm. Find the area if the breadth is (i) 12 cm, (ii) 10 cm, (iii) 8 cm. Find the linear pattern representing the area of the rectangle.'],
    idea: 'Area = length × breadth. The length stays 13 and only the breadth changes.',
    steps: [
      s(r`(i) $13 \times 12 = 156$ cm²`),
      s(r`(ii) $13 \times 10 = 130$ cm²`),
      s(r`(iii) $13 \times 8 = 104$ cm²`),
      s(r`For breadth $b$ cm: area $= 13 \times b = 13b$.`),
      s(r`The breadth drops by 2 each time, and the area drops by $13 \times 2 = 26$ each time: $156, 130, 104$.`, 'Equal steps in b give equal steps in area. That makes it linear.'),
    ],
    answer: '(i) 156 cm²  (ii) 130 cm²  (iii) 104 cm². Pattern: area $= 13b$ cm².',
  },
  {
    id: '23-4',
    label: 'Question 4',
    q: ['The length of a rectangular box is 7 cm and its breadth is 11 cm. Find the volume if the height is (i) 5 cm, (ii) 9 cm, (iii) 13 cm. Find the linear pattern representing the volume of the rectangular box.'],
    idea: 'Volume = length × breadth × height. Length × breadth never changes, so work it out once.',
    steps: [
      s(r`Base area: $7 \times 11 = 77$ cm².`),
      s(r`(i) $77 \times 5 = 385$ cm³`),
      s(r`(ii) $77 \times 9 = 693$ cm³`),
      s(r`(iii) $77 \times 13 = 1001$ cm³`),
      s(r`For height $h$ cm: volume $= 77h$.`),
      s(r`The height rises by 4 each time, and the volume rises by $77 \times 4 = 308$ each time.`),
    ],
    answer: '(i) 385 cm³  (ii) 693 cm³  (iii) 1001 cm³. Pattern: volume $= 77h$ cm³.',
  },
  {
    id: '23-5',
    label: 'Question 5',
    q: ['Sarita is reading a book of 500 pages. She reads 20 pages every day. How many pages will be left after 15 days? Express this as a linear pattern.'],
    idea: 'Pages left = total pages − pages already read.',
    steps: [
      s(r`In 15 days she reads $20 \times 15 = 300$ pages.`),
      s('Pages left: $500 - 300 = 200$.'),
      s('In $n$ days she reads $20n$ pages, so $500 - 20n$ pages are left.'),
      s('She finishes when $500 - 20n = 0$, which is $n = 25$. So the pattern works for $n$ up to 25.'),
    ],
    answer: '**200 pages** are left after 15 days. Pattern: $500 - 20n$.',
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.4                                                    */
/* ------------------------------------------------------------------ */
const set24: Solution[] = [
  {
    id: '24-1',
    label: 'Question 1',
    q: [
      'A plant has height 1.75 feet and it grows by 0.5 feet each month.',
      '(i) Find the height after 7 months.',
      '(ii) Make a table of values for $t$ from 0 to 10 months and show how the height, $h$, increases every month.',
      '(iii) Find an expression that relates $h$ and $t$, and explain why it represents linear growth.',
    ],
    idea: 'Height = starting height + (growth each month) × (number of months).',
    steps: [
      s(r`(i) Growth in 7 months: $0.5 \times 7 = 3.5$ feet. Height: $1.75 + 3.5 = 5.25$ feet.`),
      s('(ii) Start at 1.75 and add 0.5 each time.', undefined, <LinTable a={0.5} b={1.75} hi={10} x="$t$ (months)" y="$h$ (feet)" />),
      s(r`(iii) After $t$ months the plant has grown $0.5t$ feet, so $h = 1.75 + 0.5t$.`),
      s('The height increases by the same amount, 0.5 feet, every month. That is what linear growth means.', undefined, <LifeGraph a={0.5} b={1.75} hi={10} yMax={8} x="t" y="h" />),
    ],
    answer: '(i) **5.25 feet**  (iii) $h = 1.75 + 0.5t$; linear growth, because $h$ rises by a fixed 0.5 feet per month.',
  },
  {
    id: '24-2',
    label: 'Question 2',
    q: [
      'A mobile phone is bought for ₹10,000. Its value decreases by ₹800 every year.',
      '(i) Find the value of the phone after 3 years.',
      '(ii) Make a table of values for $t$ from 0 to 8 years and show how the value of the phone, $v$, depreciates with time.',
      '(iii) Find an expression that relates $v$ and $t$, and explain why it represents linear decay.',
    ],
    idea: 'Value = starting value − (loss each year) × (number of years).',
    steps: [
      s(r`(i) Loss in 3 years: $800 \times 3 = 2400$. Value: $10000 - 2400 = 7600$.`),
      s('(ii) Start at 10000 and subtract 800 each time.', undefined, <LinTable a={-800} b={10000} hi={8} x="$t$ (years)" y="$v$ (₹)" />),
      s('(iii) After $t$ years the loss is $800t$, so $v = 10000 - 800t$.'),
      s('The value decreases by the same amount, ₹800, every year. That is what linear decay means.', undefined, <LifeGraph a={-800} b={10000} hi={8} yMax={11000} x="t" y="v" />),
    ],
    answer: '(i) **₹7600**  (iii) $v = 10000 - 800t$; linear decay, because $v$ falls by a fixed ₹800 per year.',
  },
  {
    id: '24-3',
    label: 'Question 3',
    q: [
      'The initial population of a village is 750. Every year, 50 people move from a nearby city to the village.',
      '(i) Find the population of the village after 6 years.',
      '(ii) Make a table of values for $t$ from 0 to 10 years and show how the population, $P$, increases every year.',
      '(iii) Find an expression that relates $P$ and $t$, and explain why it represents linear growth.',
    ],
    idea: 'Population = starting population + (new people each year) × (number of years).',
    steps: [
      s(r`(i) New people in 6 years: $50 \times 6 = 300$. Population: $750 + 300 = 1050$.`),
      s('(ii) Start at 750 and add 50 each time.', undefined, <LinTable a={50} b={750} hi={10} x="$t$ (years)" y="$P$" />),
      s('(iii) After $t$ years, $50t$ people have joined, so $P = 750 + 50t$.'),
      s('The population increases by the same number, 50, every year, so this is linear growth.', undefined, <LifeGraph a={50} b={750} hi={10} yMax={1400} x="t" y="P" />),
    ],
    answer: '(i) **1050 people**  (iii) $P = 750 + 50t$; linear growth, because $P$ rises by a fixed 50 per year.',
  },
  {
    id: '24-4',
    label: 'Question 4',
    q: [
      'A telecom company charges ₹600 for a recharge scheme. This prepaid balance is reduced by ₹15 each day after the recharge.',
      '(i) Write an equation that models the remaining balance $b(x)$ after using the scheme for $x$ days. Explain why it represents linear decay.',
      '(ii) After how many days will the balance run out?',
      '(iii) Make a table of values for $x$ from 1 to 10 days and show how the balance $b(x)$ reduces with time.',
    ],
    idea: 'Balance = 600 − 15 × (number of days). "Runs out" means the balance is 0.',
    steps: [
      s('(i) In $x$ days, $15x$ rupees are used, so $b(x) = 600 - 15x$.'),
      s('The balance decreases by the same amount, ₹15, every day, so this is linear decay.'),
      s('(ii) Set the balance to zero: $600 - 15x = 0$.'),
      s(r`Add $15x$ to both sides: $600 = 15x$, so $x = 600 \div 15 = 40$.`),
      s('(iii) Start at $600 - 15 = 585$ and subtract 15 each time.', undefined, <LinTable a={-15} b={600} lo={1} hi={10} x="$x$ (days)" y="$b(x)$ (₹)" />),
      s('On the graph, the balance reaches the x-axis at 40 days.', undefined, <LifeGraph a={-15} b={600} hi={45} yMax={700} x="x" y="b" />),
    ],
    answer: '(i) $b(x) = 600 - 15x$  (ii) **40 days**',
    check: '600 − 15 × 40 = 0 ✓',
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.5                                                    */
/* ------------------------------------------------------------------ */
const set25: Solution[] = [
  {
    id: '25-1',
    label: 'Question 1',
    q: ['A learning platform charges a fixed monthly fee and an additional cost per digital learning module accessed. When a student accessed 10 modules, her bill was ₹400. When she accessed 14 modules, her bill was ₹500. If $y = ax + b$, where $x$ is the number of modules, find $a$ and $b$.'],
    idea: 'Each bill gives one equation. Subtract the equations so that b disappears.',
    steps: [
      s('10 modules, ₹400: $400 = 10a + b$.'),
      s('14 modules, ₹500: $500 = 14a + b$.'),
      s('Subtract the first from the second: $100 = 4a$.', 'The fixed fee b is the same in both bills, so b − b = 0.'),
      s('Divide by 4: $a = 25$.'),
      s('Put $a = 25$ in the first equation: $400 = 250 + b$, so $b = 150$.'),
    ],
    answer: '$a = 25$ (₹25 per module) and $b = 150$ (fixed fee). So $y = 25x + 150$.',
    check: '25 × 10 + 150 = 400 ✓ and 25 × 14 + 150 = 500 ✓',
  },
  {
    id: '25-2',
    label: 'Question 2',
    q: ['A gym charges a fixed monthly fee and an additional cost per hour for using the badminton court. For 10 hours the bill was ₹800. For 15 hours the bill was ₹1100. If $y = ax + b$, where $x$ is the number of hours, find $a$ and $b$.'],
    idea: 'Same method as Question 1: two equations, then subtract.',
    steps: [
      s('10 hours, ₹800: $800 = 10a + b$.'),
      s('15 hours, ₹1100: $1100 = 15a + b$.'),
      s('Subtract: $300 = 5a$, so $a = 60$.', '5 extra hours cost ₹300 more, so 1 hour costs ₹60.'),
      s('Put $a = 60$ in the first equation: $800 = 600 + b$, so $b = 200$.'),
    ],
    answer: '$a = 60$ (₹60 per hour) and $b = 200$ (fixed fee). So $y = 60x + 200$.',
    check: '60 × 10 + 200 = 800 ✓ and 60 × 15 + 200 = 1100 ✓',
  },
  {
    id: '25-3',
    label: 'Question 3',
    q: ['The relationship between degrees Celsius and degrees Fahrenheit is °C = $a$ °F + $b$. Find $a$ and $b$, given that ice melts at 0 °C and 32 °F, and water boils at 100 °C and 212 °F.'],
    idea: 'Write C = aF + b and use the two known temperatures.',
    steps: [
      s('Ice melts ($F = 32$, $C = 0$): $0 = 32a + b$.'),
      s('Water boils ($F = 212$, $C = 100$): $100 = 212a + b$.'),
      s(r`Subtract: $100 = 180a$, so $a = \frac{100}{180} = \frac{5}{9}$.`, 'Divide top and bottom by 20.'),
      s(r`From the first equation: $b = -32a = -32 \times \frac{5}{9} = -\frac{160}{9}$.`),
      s(r`So $C = \frac{5}{9}F - \frac{160}{9} = \frac{5}{9}(F - 32)$.`, 'Take out the common factor 5/9, since 160/9 = (5/9) × 32.'),
    ],
    answer: r`$a = \frac{5}{9}$ and $b = -\frac{160}{9}$ (about −17.8)`,
    check: 'F = 212 gives (5/9) × 180 = 100 ✓ and F = 32 gives (5/9) × 0 = 0 ✓',
  },
]

/* ------------------------------------------------------------------ */
/* Exercise Set 2.6                                                    */
/* ------------------------------------------------------------------ */
const set26: Solution[] = [
  {
    id: '26-1',
    label: 'Question 1 (i)',
    q: ['Draw the graphs of $y = 4x$, $y = 2x$, $y = x$. Reflect on the role of $a$ and $b$.'],
    idea: 'Two points fix a line. Here b = 0, so every line passes through (0, 0). Find one more point for each.',
    steps: [
      s('Put $x = 1$ in each equation: $y = 4$, $y = 2$, $y = 1$.'),
      s('Join $(0, 0)$ to $(1, 4)$, to $(1, 2)$ and to $(1, 1)$. Extend each line both ways.', undefined, <LineSetGraph lines={[{ a: 4, b: 0 }, { a: 2, b: 0 }, { a: 1, b: 0 }]} extraPoints={[{ x: 1, y: 4 }, { x: 1, y: 2 }, { x: 1, y: 1 }]} />),
      s('For one step right, the lines go up 4, 2 and 1. So $y = 4x$ is the steepest.'),
    ],
    answer: '$b = 0$: all pass through the origin. $a > 0$: all rise, and a bigger $a$ gives a steeper line.',
  },
  {
    id: '26-2',
    label: 'Question 1 (ii)',
    q: ['Draw the graphs of $y = -6x$, $y = -3x$, $y = -x$. Reflect on the role of $a$ and $b$.'],
    idea: 'Again b = 0, so (0, 0) is on every line. The slopes are negative.',
    steps: [
      s('Put $x = 1$ in each equation: $y = -6$, $y = -3$, $y = -1$.'),
      s('Join $(0, 0)$ to $(1, -6)$, to $(1, -3)$ and to $(1, -1)$.', undefined, <LineSetGraph lines={[{ a: -6, b: 0 }, { a: -3, b: 0 }, { a: -1, b: 0 }]} extraPoints={[{ x: 1, y: -6 }, { x: 1, y: -3 }, { x: 1, y: -1 }]} />),
      s('For one step right, the lines go down 6, 3 and 1. So $y = -6x$ falls most steeply.'),
    ],
    answer: '$b = 0$: all pass through the origin. $a < 0$: all fall from left to right, and the larger the size of $a$, the steeper the fall.',
  },
  {
    id: '26-3',
    label: 'Question 1 (iii)',
    q: ['Draw the graphs of $y = 5x$, $y = -5x$. Reflect on the role of $a$ and $b$.'],
    idea: 'The slopes have the same size but opposite signs.',
    steps: [
      s('Put $x = 1$: $y = 5$ and $y = -5$.'),
      s('Join $(0, 0)$ to $(1, 5)$ and to $(1, -5)$.', undefined, <LineSetGraph lines={[{ a: 5, b: 0 }, { a: -5, b: 0 }]} extraPoints={[{ x: 1, y: 5 }, { x: 1, y: -5 }]} />),
      s('One line goes up 5 for each step right and the other goes down 5.'),
    ],
    answer: 'Both pass through the origin and are equally steep. The sign of $a$ decides whether the line rises or falls. They are mirror images in the y-axis.',
  },
  {
    id: '26-4',
    label: 'Question 1 (iv)',
    q: ['Draw the graphs of $y = 3x - 1$, $y = 3x$, $y = 3x + 1$. Reflect on the role of $a$ and $b$.'],
    idea: 'The slope is the same (3), and only b changes.',
    steps: [
      s('Put $x = 0$: $y = -1$, $y = 0$, $y = 1$. The lines cut the y-axis at $(0, -1)$, $(0, 0)$, $(0, 1)$.'),
      s('Put $x = 1$: $y = 2$, $y = 3$, $y = 4$. This gives a second point on each line.'),
      s('Join the two points for each line.', undefined, <LineSetGraph lines={[{ a: 3, b: -1 }, { a: 3, b: 0 }, { a: 3, b: 1 }]} />),
    ],
    proofs: P.parallelLines,
    answer: 'Same $a$ (slope 3): the lines are **parallel**. Changing $b$ moves the line up or down, and it cuts the y-axis at $(0, b)$.',
  },
  {
    id: '26-5',
    label: 'Question 1 (v)',
    q: ['Draw the graphs of $y = -2x - 3$, $y = -2x$, $y = 2x + 3$. Reflect on the role of $a$ and $b$.'],
    idea: 'Look carefully at the slopes: −2, −2 and +2.',
    steps: [
      s('Put $x = 0$: $y = -3$, $y = 0$, $y = 3$.'),
      s('Put $x = -1$: $y = -1$, $y = 2$, $y = 1$.', 'For example, −2(−1) − 3 = 2 − 3 = −1.'),
      s('Join the two points for each line.', undefined, <LineSetGraph lines={[{ a: -2, b: -3 }, { a: -2, b: 0 }, { a: 2, b: 3 }]} />),
    ],
    answer: '$y = -2x - 3$ and $y = -2x$ have equal slopes, so they are parallel and fall. $y = 2x + 3$ has slope $+2$, so it rises and crosses both of them.',
  },
]

/* ------------------------------------------------------------------ */
/* End-of-Chapter Exercises                                            */
/* ------------------------------------------------------------------ */
const end: Solution[] = [
  {
    id: 'end-1',
    label: 'Question 1',
    q: ['Write a polynomial of degree 3 in the variable $x$, in which the coefficient of the $x^2$ term is $-7$.'],
    idea: 'We need an x³ term (and nothing higher), plus the term −7x².',
    steps: [s('For degree 3, include an $x^3$ term, e.g. $2x^3$.'), s('Include the required term: $-7x^2$.'), s('Add any smaller terms you like, e.g. $+\\, 4x + 1$.')],
    answer: 'For example, $2x^3 - 7x^2 + 4x + 1$. Even $x^3 - 7x^2$ is correct.',
  },
  {
    id: 'end-2',
    label: 'Question 2',
    q: ['Find the values of the following polynomials at the indicated values of the variables.', '(i) $5x^2 - 3x + 7$ if $x = 1$', '(ii) $4t^3 - t^2 + 6$ if $t = a$'],
    idea: 'Replace the variable everywhere. The replacement can be a number or another letter.',
    steps: [s('(i) $5(1)^2 - 3(1) + 7 = 5 - 3 + 7 = 9$'), s('(ii) Replace every $t$ by $a$: $4(a)^3 - (a)^2 + 6 = 4a^3 - a^2 + 6$', 'We do not know the number a, so the value stays as an expression.')],
    answer: '(i) **9**  (ii) $4a^3 - a^2 + 6$',
  },
  {
    id: 'end-3',
    label: 'Question 3',
    q: [r`If we multiply a number by $\frac{5}{2}$ and add $\frac{2}{3}$ to the product, we get $-\frac{7}{12}$. Find the number.`],
    idea: 'Turn the sentence into an equation. Then clear the fractions by multiplying by 12.',
    steps: [
      s(r`Let the number be $x$. Then $\frac{5}{2}x + \frac{2}{3} = -\frac{7}{12}$.`),
      s('Multiply every term by 12: $30x + 8 = -7$.', '12 is the LCM of 2, 3 and 12. 12 × 5/2 = 30, 12 × 2/3 = 8 and 12 × 7/12 = 7.'),
      s('Subtract 8 from both sides: $30x = -15$.'),
      s(r`Divide by 30: $x = -\frac{15}{30} = -\frac{1}{2}$.`),
    ],
    answer: r`The number is $-\frac{1}{2}$.`,
    check: r`$\frac{5}{2} \times \left(-\frac{1}{2}\right) + \frac{2}{3} = -\frac{5}{4} + \frac{2}{3} = -\frac{15}{12} + \frac{8}{12} = -\frac{7}{12}$ ✓`,
  },
  {
    id: 'end-4',
    label: 'Question 4',
    q: ['A positive number is 5 times another number. If 21 is added to both the numbers, then one of the new numbers becomes twice the other new number. What are the numbers?'],
    idea: 'Let the smaller number be x. After adding 21, the larger new number is twice the smaller one.',
    steps: [
      s('Let the numbers be $x$ and $5x$. Adding 21 gives $x + 21$ and $5x + 21$.'),
      s('The larger is twice the smaller: $5x + 21 = 2(x + 21)$.', 'If the smaller were twice the larger, x would be negative, but the numbers are positive.'),
      s('Open the bracket: $5x + 21 = 2x + 42$.'),
      s('Subtract $2x$ from both sides: $3x + 21 = 42$.'),
      s('Subtract 21: $3x = 21$, so $x = 7$.'),
      s(r`The other number is $5 \times 7 = 35$.`),
    ],
    answer: 'The numbers are **7 and 35**.',
    check: '7 + 21 = 28, 35 + 21 = 56, and 56 = 2 × 28 ✓',
  },
  {
    id: 'end-5',
    label: 'Question 5',
    q: ['If you have ₹800 and you save ₹250 every month, find the amount you have after (i) 6 months (ii) 2 years. Express this as a linear pattern.'],
    idea: 'Write the rule first: start + 250 × months. Change years into months.',
    steps: [
      s('After $n$ months the amount is $800 + 250n$.'),
      s(r`(i) $n = 6$: $800 + 250 \times 6 = 800 + 1500 = 2300$.`),
      s(r`(ii) 2 years $= 24$ months: $800 + 250 \times 24 = 800 + 6000 = 6800$.`, 'We save every month, so n must count months.'),
    ],
    answer: '(i) **₹2300**  (ii) **₹6800**. Pattern: $800 + 250n$.',
  },
  {
    id: 'end-6',
    label: 'Question 6',
    star: true,
    q: ['The digits of a two-digit number differ by 3. If the digits are interchanged, and the resulting number is added to the original number, we get 143. Find both the numbers.'],
    idea: 'A two-digit number is 10 × (tens digit) + (units digit). For example, 47 = 10 × 4 + 7.',
    steps: [
      s('Let the smaller digit be $x$. The larger digit is $x + 3$.'),
      s('With the larger digit in the tens place: $10(x + 3) + x = 11x + 30$.'),
      s('With the digits interchanged: $10x + (x + 3) = 11x + 3$.'),
      s('The sum is 143: $11x + 30 + 11x + 3 = 143$, so $22x + 33 = 143$.'),
      s('Subtract 33: $22x = 110$. Divide by 22: $x = 5$.'),
      s('The digits are 5 and 8.'),
    ],
    proofs: P.digitSum,
    answer: 'The numbers are **85 and 58**. Either one can be the original number.',
    check: '8 − 5 = 3 and 85 + 58 = 143 ✓',
  },
  {
    id: 'end-7',
    label: 'Question 7',
    star: true,
    q: ['Draw the graphs of the following equations, and identify their slopes and y-intercepts. Also, find the coordinates of the points where these lines cut the y-axis.', '(i) $y = -3x + 4$', '(ii) $2y = 4x + 7$', '(iii) $5y = 6x - 10$', '(iv) $3y = 6x - 11$', 'Are any of the lines parallel?'],
    idea: 'First get y alone, so the equation looks like y = ax + b. Then a is the slope and b is the y-intercept.',
    steps: [
      s('(i) $y = -3x + 4$ is ready. Slope $-3$, y-intercept $4$, cuts the y-axis at $(0, 4)$.'),
      s('To draw it, join $(0, 4)$ and $(1, 1)$.', undefined, <LineSetGraph lines={[{ a: -3, b: 4 }]} extraPoints={[{ x: 0, y: 4 }, { x: 1, y: 1 }]} />),
      s(r`(ii) Divide by 2: $y = 2x + \frac{7}{2}$. Slope $2$, y-intercept $\frac{7}{2}$, cuts the y-axis at $(0, \frac{7}{2})$.`, 'Divide every term, including the 7.'),
      s(r`To draw it, join $(0, 3.5)$ and $(1, 5.5)$.`, undefined, <LineSetGraph lines={[{ a: 2, b: 3.5 }]} extraPoints={[{ x: 0, y: 3.5 }, { x: 1, y: 5.5 }]} />),
      s(r`(iii) Divide by 5: $y = \frac{6}{5}x - 2$. Slope $\frac{6}{5}$, y-intercept $-2$, cuts the y-axis at $(0, -2)$.`),
      s('To draw it, join $(0, -2)$ and $(5, 4)$.', 'x = 5 cancels the denominator: (6/5) × 5 = 6.', <LineSetGraph lines={[{ a: 1.2, b: -2 }]} extraPoints={[{ x: 0, y: -2 }, { x: 5, y: 4 }]} />),
      s(r`(iv) Divide by 3: $y = 2x - \frac{11}{3}$. Slope $2$, y-intercept $-\frac{11}{3}$, cuts the y-axis at $(0, -\frac{11}{3})$.`),
      s(r`To draw it, join $(0, -\frac{11}{3})$ and $(4, \frac{13}{3})$.`, '2 × 4 − 11/3 = 24/3 − 11/3 = 13/3, about 4.33.', <LineSetGraph lines={[{ a: 2, b: -11 / 3 }]} extraPoints={[{ x: 0, y: -11 / 3 }, { x: 4, y: 13 / 3 }]} />),
      s(r`Compare the slopes: $-3,\ 2,\ \frac{6}{5},\ 2$. Lines (ii) and (iv) have equal slopes and different intercepts.`, undefined, <LineSetGraph lines={[{ a: -3, b: 4 }, { a: 2, b: 3.5 }, { a: 1.2, b: -2 }, { a: 2, b: -11 / 3 }]} />),
    ],
    answer: r`Slopes: $-3,\ 2,\ \frac{6}{5},\ 2$. They cut the y-axis at $(0, 4)$, $(0, \frac{7}{2})$, $(0, -2)$, $(0, -\frac{11}{3})$. Lines **(ii) and (iv) are parallel**.`,
  },
  {
    id: 'end-8',
    label: 'Question 8',
    star: true,
    q: [r`If the temperature of a liquid is $x$ K in Kelvin and $y$ °F in Fahrenheit, then $y = \frac{9}{5}(x - 273) + 32$.`, '(i) Find the temperature in Fahrenheit if the temperature of the liquid is 313 K.', '(ii) If the temperature is 158 °F, find the temperature in Kelvin.'],
    idea: 'In (i) we know x, so substitute. In (ii) we know y, so solve for x by undoing each operation.',
    steps: [
      s(r`(i) $y = \frac{9}{5}(313 - 273) + 32 = \frac{9}{5} \times 40 + 32$`, 'Work out the bracket first.'),
      s('$= 72 + 32 = 104$'),
      s(r`(ii) $158 = \frac{9}{5}(x - 273) + 32$`),
      s(r`Subtract 32 from both sides: $126 = \frac{9}{5}(x - 273)$.`),
      s(r`Multiply both sides by $\frac{5}{9}$: $x - 273 = 126 \times \frac{5}{9} = 70$.`, '126 ÷ 9 = 14 and 14 × 5 = 70.'),
      s('Add 273: $x = 343$.'),
    ],
    answer: '(i) **104 °F**  (ii) **343 K**',
    check: '(9/5) × (343 − 273) + 32 = (9/5) × 70 + 32 = 126 + 32 = 158 ✓',
  },
  {
    id: 'end-9',
    label: 'Question 9',
    star: true,
    q: ['The work done by a body on the application of a constant force is the product of the constant force and the distance travelled by the body in the direction of the force. Express this as a linear equation in two variables (work $w$ and distance $d$), and draw its graph by taking the constant force as 3 units. What is the work done when the distance travelled is 2 units? Verify it by plotting it on the graph.'],
    idea: '"Product" means multiply: work = force × distance.',
    steps: [
      s('With force 3 units: $w = 3d$.', 'This is y = ax + b with a = 3 and b = 0.'),
      s('When $d = 0$, $w = 0$. When $d = 1$, $w = 3$. Join $(0, 0)$ and $(1, 3)$.', 'Distance cannot be negative here, so draw only the part with d ≥ 0.'),
      s(r`When $d = 2$: $w = 3 \times 2 = 6$.`),
      s(
        'Verify on the graph: start at 2 on the d-axis, go up to the line, then across to the w-axis. You reach 6.',
        undefined,
        <Graph xMin={0} xMax={5} yMin={0} yMax={15} width={420} height={360} xStep={1} yStep={3} xLabel="d" yLabel="w" lines={[{ a: 3, b: 0 }]} points={[{ x: 2, y: 6, guides: true, label: '(2, 6)' }]} />,
      ),
    ],
    answer: '$w = 3d$. When the distance is 2 units, the work done is **6 units**.',
  },
  {
    id: 'end-10',
    label: 'Question 10',
    star: true,
    q: ['The graph of a linear polynomial $p(x)$ passes through the points $(1, 5)$ and $(3, 11)$.', '(i) Find the polynomial $p(x)$.', '(ii) Find the coordinates where the graph of $p(x)$ cuts the axes.', '(iii) Draw the graph of $p(x)$ and verify your answers.'],
    idea: 'Let p(x) = ax + b. Each point gives one equation.',
    steps: [
      s('(i) At $(1, 5)$: $a + b = 5$. At $(3, 11)$: $3a + b = 11$.'),
      s('Subtract the first from the second: $2a = 6$, so $a = 3$.'),
      s('Then $3 + b = 5$, so $b = 2$. So $p(x) = 3x + 2$.'),
      s('(ii) On the y-axis, $x = 0$: $p(0) = 2$. The point is $(0, 2)$.'),
      s(r`On the x-axis, $y = 0$: $3x + 2 = 0$, so $x = -\frac{2}{3}$. The point is $(-\frac{2}{3}, 0)$.`),
      s('(iii) Plot $(1, 5)$ and $(3, 11)$ and join them. The line cuts the axes at the points we found.', undefined, <LineSetGraph lines={[{ a: 3, b: 2 }]} extraPoints={[{ x: 1, y: 5 }, { x: 3, y: 11 }, { x: 0, y: 2 }, { x: -2 / 3, y: 0 }]} />),
    ],
    answer: r`$p(x) = 3x + 2$. It cuts the y-axis at $(0, 2)$ and the x-axis at $(-\frac{2}{3}, 0)$.`,
    check: 'p(1) = 3 + 2 = 5 ✓ and p(3) = 9 + 2 = 11 ✓',
  },
  {
    id: 'end-11',
    label: 'Question 11',
    star: true,
    q: ['Let $p(x) = ax + b$ and $q(x) = cx + d$ be two linear polynomials such that:', '(i) $p(0) = 5$.', '(ii) The polynomial $p(x) - q(x)$ cuts the x-axis at $(3, 0)$.', '(iii) The sum $p(x) + q(x)$ is equal to $6x + 4$ for all real $x$.', 'Find the polynomials $p(x)$ and $q(x)$.'],
    idea: 'There are four unknowns: a, b, c and d. Use the clues one at a time.',
    steps: [
      s('Clue (i): $p(0) = a(0) + b = b$, so $b = 5$.'),
      s('Clue (iii): $p(x) + q(x) = (a + c)x + (b + d)$, and this equals $6x + 4$.', 'If two polynomials are equal for all x, their matching coefficients are equal.'),
      s('So $a + c = 6$, and $b + d = 4$. Since $b = 5$, $d = -1$.'),
      s('Clue (ii): $p(x) - q(x) = (a - c)x + (b - d) = (a - c)x + 6$.', '5 − (−1) = 6.'),
      s('It is 0 when $x = 3$: $3(a - c) + 6 = 0$, so $a - c = -2$.', 'Cutting the x-axis at (3, 0) means the value at x = 3 is 0.'),
      s('Add $a + c = 6$ and $a - c = -2$: $2a = 4$, so $a = 2$ and $c = 4$.'),
    ],
    answer: '$p(x) = 2x + 5$ and $q(x) = 4x - 1$',
    check: 'p + q = 6x + 4 ✓, p(0) = 5 ✓, and p(3) − q(3) = 11 − 11 = 0 ✓',
  },
  {
    id: 'end-12',
    label: 'Question 12',
    star: true,
    q: ['A growing pattern of hexagons is made using matchsticks. A new hexagon is added at every stage, and it shares a side with the last hexagon of the previous stage.', '(i) Draw the next two stages of the pattern (Stages 4 and 5). How many matchsticks will be required at these stages?', '(ii) Complete the table for Stages 1 to 5 and Stage $n$.', '(iii) Find a rule for the number of matchsticks required for the $n$th stage.', '(iv) How many matchsticks will be required for the 15th stage?', '(v) Can 200 matchsticks form a stage in this pattern? Justify your answer.'],
    idea: 'The first hexagon needs 6 sticks. Each new hexagon needs only 5, because one side is already there.',
    steps: [
      s('Stage 1 has 6 sticks, Stage 2 has $6 + 5 = 11$ and Stage 3 has $11 + 5 = 16$.'),
      s('(i) Stage 4: $16 + 5 = 21$. Stage 5: $21 + 5 = 26$. Press "Next stage" to see them.', undefined, <HexagonPattern />),
      s('(ii) Fill in the table.', undefined, <Table x="Stage" xs={[1, 2, 3, 4, 5, '…', '$n$']} y="Matchsticks" ys={[6, 11, 16, 21, 26, '…', '$5n + 1$']} />),
      s('(iii) Stage $n$ has the first 6 sticks plus 5 more for each of the other $n - 1$ hexagons: $6 + 5(n - 1) = 5n + 1$.'),
      s(r`(iv) Stage 15: $5 \times 15 + 1 = 76$.`),
      s('(v) Try $5n + 1 = 200$: $5n = 199$, so $n = 39.8$.', 'A stage number must be a whole number, and 39.8 is not.'),
    ],
    answer: '(i) 21 and 26  (iii) $5n + 1$  (iv) **76**  (v) **No**, because $n$ would not be a whole number.',
    check: 'Stage 39 uses 196 sticks and Stage 40 uses 201, so 200 is skipped ✓',
  },
  {
    id: 'end-13',
    label: 'Question 13',
    star: true,
    q: ['Let $p(x) = ax + b$ and $q(x) = cx + d$ be two linear polynomials such that:', '(i) The graph of $p(x)$ passes through the points $(2, 3)$ and $(6, 11)$.', '(ii) The graph of $q(x)$ passes through the point $(4, -1)$.', '(iii) The graph of $q(x)$ is parallel to the graph of $p(x)$.', 'Find $p(x)$ and $q(x)$. Also, find the coordinates of the points where these lines meet the x-axis.'],
    idea: 'Find p(x) from its two points. Parallel lines have equal slopes, so q has the same slope.',
    steps: [
      s('$p$ passes through $(2, 3)$ and $(6, 11)$: $2a + b = 3$ and $6a + b = 11$.'),
      s('Subtract: $4a = 8$, so $a = 2$. Then $4 + b = 3$, so $b = -1$. So $p(x) = 2x - 1$.'),
      s('$q$ is parallel to $p$, so $c = 2$ and $q(x) = 2x + d$.'),
      s('$q$ passes through $(4, -1)$: $2(4) + d = -1$, so $d = -9$. So $q(x) = 2x - 9$.'),
      s(r`$p$ meets the x-axis when $2x - 1 = 0$, so $x = \frac{1}{2}$.`, 'On the x-axis, y = 0.'),
      s(r`$q$ meets the x-axis when $2x - 9 = 0$, so $x = \frac{9}{2}$.`, undefined, <LineSetGraph lines={[{ a: 2, b: -1 }, { a: 2, b: -9 }]} extraPoints={[{ x: 2, y: 3 }, { x: 6, y: 11 }, { x: 4, y: -1 }, { x: 0.5, y: 0 }, { x: 4.5, y: 0 }]} wide />),
    ],
    answer: r`$p(x) = 2x - 1$ and $q(x) = 2x - 9$. They meet the x-axis at $(\frac{1}{2}, 0)$ and $(\frac{9}{2}, 0)$.`,
    check: 'p(2) = 3 ✓, p(6) = 11 ✓, q(4) = 8 − 9 = −1 ✓',
  },
  {
    id: 'end-14',
    label: 'Question 14',
    star: true,
    q: ['What do all linear functions of the form $f(x) = ax + a$, $a > 0$, have in common?'],
    idea: 'Try a few values of a, draw them, and look for a shared point.',
    steps: [
      s('Take $a = 1, 2, 3$: $f(x) = x + 1$, $2x + 2$, $3x + 3$.', undefined, <LineSetGraph lines={[{ a: 1, b: 1 }, { a: 2, b: 2 }, { a: 3, b: 3 }]} point={{ x: -1, y: 0 }} />),
      s('All three lines cross at $(-1, 0)$.'),
      s('Now prove it for every $a$: $f(x) = ax + a = a(x + 1)$.', 'Take out the common factor a.'),
      s(r`At $x = -1$: $f(-1) = a(-1 + 1) = a \times 0 = 0$, whatever $a$ is.`),
      s('Also, $a > 0$, so every line rises. Its slope and its y-intercept are both equal to $a$.'),
    ],
    proofs: P.commonPoint,
    answer: 'They all pass through the point $(-1, 0)$. They also all rise from left to right, and each has its slope equal to its y-intercept.',
  },
]

export const solutionSets: SolutionSet[] = [
  { slug: '2.1', tab: 'Set 2.1', title: 'Exercise Set 2.1', page: 'pages 18–19', items: set21 },
  { slug: '2.2', tab: 'Set 2.2', title: 'Exercise Set 2.2', page: 'page 21', items: set22 },
  { slug: '2.3', tab: 'Set 2.3', title: 'Exercise Set 2.3', page: 'pages 23–24', items: set23 },
  { slug: '2.4', tab: 'Set 2.4', title: 'Exercise Set 2.4', page: 'pages 25–26', items: set24 },
  { slug: '2.5', tab: 'Set 2.5', title: 'Exercise Set 2.5', page: 'page 27', items: set25 },
  { slug: '2.6', tab: 'Set 2.6', title: 'Exercise Set 2.6', page: 'page 36', items: set26 },
  { slug: 'end', tab: 'End of chapter', title: 'End-of-Chapter Exercises', page: 'pages 36–39', items: end },
  { slug: 'gaps', tab: 'Gaps filled', title: 'Gaps in the textbook, filled', page: 'pages 18–36', items: gaps },
  { slug: 'think', tab: 'Think and Reflect', title: 'Think and Reflect', page: 'pages 17–33', items: think },
  { slug: 'examples', tab: 'Examples', title: 'Examples 1 to 16', page: 'pages 16–35', items: examples },
]
