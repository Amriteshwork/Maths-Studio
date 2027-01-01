import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw

export const onePair: Proof[] = [
  {
    given: 'A plane with two perpendicular axes that meet at O.',
    prove: 'Every point has exactly one pair (x, y), and every pair (x, y) belongs to exactly one point.',
    rows: [
      ['Let P be a point. There is exactly one line through P that is parallel to the y-axis', 'Parallel postulate'],
      ['It meets the x-axis at exactly one point. The number there is x', 'The x-axis is a number line, and the lines are not parallel'],
      ['In the same way, the parallel to the x-axis through P gives exactly one number y', 'Same reasons'],
      ['So P has exactly one pair (x, y)', 'Each step gave exactly one result'],
      ['Now let a pair (x, y) be given. Draw the parallel to the y-axis through x, and the parallel to the x-axis through y', 'There is exactly one of each'],
      ['These two lines meet at exactly one point', 'They are perpendicular, so they are not parallel'],
      ['So the pair (x, y) belongs to exactly one point', 'Every point with this pair lies on both lines'],
    ],
  },
]

export const swapPair: Proof[] = [
  {
    given: 'Two numbers x and y, and the points P(x, y) and Q(y, x).',
    prove: 'P and Q coincide if and only if x = y.',
    rows: [
      ['If x = y, then Q(y, x) = (x, x) and P(x, y) = (x, x)', 'Put x in place of y'],
      ['So P and Q coincide', 'The same pair belongs to one point only'],
      ['Conversely, let P and Q coincide', 'Assumption for the converse'],
      ['Then their first coordinates are equal: x = y', 'A point has exactly one pair of coordinates'],
      [r`So $x \neq y$ means $(x, y) \neq (y, x)$`, 'Otherwise the line above would give x = y'],
    ],
  },
]

export const acute: Proof[] = [
  {
    given: 'The points A(3, 4), D(7, 1) and M(9, 6).',
    prove: 'Triangle ADM is acute-angled.',
    construction: 'Suppose the angle at D, opposite the longest side MA, is not acute. Drop the perpendicular MK from M to the line AD.',
    rows: [
      ['AD² = 25, DM² = 29, MA² = 40', 'Distance formula'],
      ['If ∠D is not acute, then K lies at D or beyond D, so AK ≥ AD', 'The foot falls outside the triangle, or at the corner D'],
      ['Let DK = k ≥ 0. Then MA² = (AD + k)² + MK²', 'Baudhāyana–Pythagoras theorem in triangle AKM'],
      ['= AD² + 2k × AD + (k² + MK²) = AD² + 2k × AD + DM²', 'Same theorem in triangle DKM'],
      ['So MA² ≥ AD² + DM² = 54', 'k ≥ 0'],
      ['But MA² = 40. This is a contradiction, so ∠D is acute', '40 < 54'],
      ['The other two angles are smaller than ∠D, so they are acute too', 'The largest angle is opposite the longest side'],
    ],
  },
]

export const distanceFormula: Proof[] = [
  {
    given: 'Any two points A(x₁, y₁) and D(x₂, y₂). The coordinates may be positive, negative or zero.',
    prove: r`$AD = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$`,
    construction: 'Let F be the point (x₁, y₂).',
    rows: [
      ['FD is parallel to the x-axis and has the length |x₂ − x₁|', 'F and D have the same y-coordinate; distance on a number line'],
      ['AF is parallel to the y-axis and has the length |y₂ − y₁|', 'A and F have the same x-coordinate'],
      [r`**Case 1:** $x_1 \neq x_2$ and $y_1 \neq y_2$. Then ∠AFD = 90°`, 'The axes are perpendicular'],
      ['AD² = |x₂ − x₁|² + |y₂ − y₁|² = (x₂ − x₁)² + (y₂ − y₁)²', 'Baudhāyana–Pythagoras theorem; a number and its opposite have the same square'],
      ['**Case 2:** y₁ = y₂. Then AD = |x₂ − x₁|, and the formula gives √((x₂ − x₁)² + 0²) = |x₂ − x₁|', 'There is no triangle, so we compare directly'],
      ['**Case 3:** x₁ = x₂. Then AD = |y₂ − y₁|, and the formula gives the same', 'As in Case 2'],
      ['So the formula is true in every case', 'There is no other case'],
    ],
  },
]

export const reflection: Proof[] = [
  {
    given: 'Two points P(x₁, y₁) and Q(x₂, y₂). Their images in the y-axis are P′(−x₁, y₁) and Q′(−x₂, y₂).',
    prove: 'P′Q′ = PQ. The same is true for the x-axis.',
    rows: [
      ['P′Q′² = (−x₂ − (−x₁))² + (y₂ − y₁)²', 'Distance formula'],
      ['−x₂ + x₁ = −(x₂ − x₁)', 'Take out the minus sign'],
      ['P′Q′² = (x₂ − x₁)² + (y₂ − y₁)² = PQ²', '(−a)² = a²'],
      ['So P′Q′ = PQ', 'Lengths are not negative'],
      ['In the x-axis the signs of y₁ and y₂ change, and the same calculation works for the y-part', 'x and y change their roles'],
      ['A triangle and its image have three equal pairs of sides, so they are congruent, and the angles are equal too', 'SSS'],
    ],
  },
]

export const lineTest: Proof[] = [
  {
    given: 'Three different points P, Q, R. PR is the longest of the three distances.',
    prove: 'Q lies on the segment PR if and only if PQ + QR = PR.',
    construction: 'If Q is not on the line PR, drop the perpendicular QN from Q to this line.',
    rows: [
      ['If Q lies on the segment PR, then PQ + QR = PR', 'The two parts make the whole'],
      ['Conversely, suppose that Q is not on the line PR. Then PQ > PN and QR > NR', 'The hypotenuse is the longest side in the right triangles PQN and RQN'],
      ['So PQ + QR > PN + NR ≥ PR', 'The way from P to R over N is at least PR'],
      ['Suppose that Q is on the line PR, but outside the segment. Then PQ or QR is greater than PR', 'One of the points P, R lies between the other two. This is not possible here, because PR is the longest'],
      ['So PQ + QR = PR only if Q is on the segment PR', 'In all other cases they are not equal'],
    ],
  },
]

export const midpoint: Proof[] = [
  {
    given: r`Two different points S(x₁, y₁) and T(x₂, y₂), and the point $M\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$.`,
    prove: 'M is the midpoint of ST.',
    rows: [
      [r`$\frac{x_1 + x_2}{2} - x_1 = \frac{x_2 - x_1}{2}$, and in the same way $\frac{y_2 - y_1}{2}$ for y`, 'Common denominator'],
      [r`$SM^2 = \left(\frac{x_2 - x_1}{2}\right)^2 + \left(\frac{y_2 - y_1}{2}\right)^2 = \frac{1}{4}ST^2$`, 'Distance formula'],
      [r`So $SM = \frac{1}{2}ST$`, 'Take the square root'],
      [r`In the same way $MT = \frac{1}{2}ST$`, r`$x_2 - \frac{x_1 + x_2}{2} = \frac{x_2 - x_1}{2}$, and the same for y`],
      ['SM + MT = ST, so M lies on the segment ST', 'Test for three points on a line'],
      ['SM = MT, so M is the midpoint', 'Definition of the midpoint'],
    ],
  },
]

export const trisection: Proof[] = [
  {
    given: 'A(x₁, y₁) and B(x₂, y₂). P and Q divide AB into three equal parts, with P closer to A.',
    prove: r`$P = \left(\frac{2x_1 + x_2}{3}, \frac{2y_1 + y_2}{3}\right)$ and $Q = \left(\frac{x_1 + 2x_2}{3}, \frac{y_1 + 2y_2}{3}\right)$`,
    rows: [
      ['P is the midpoint of AQ, and Q is the midpoint of PB', 'AP = PQ = QB, and the points lie on one line'],
      ['Let p and q be the x-coordinates of P and Q. Then 2p = x₁ + q and 2q = p + x₂', 'Midpoint formula'],
      ['4p = 2x₁ + 2q = 2x₁ + p + x₂', 'Double the first equation, and put in the second'],
      [r`$3p = 2x_1 + x_2$, so $p = \frac{2x_1 + x_2}{3}$`, 'Subtract p, and divide by 3'],
      [r`$q = 2p - x_1 = \frac{x_1 + 2x_2}{3}$`, 'First equation'],
      ['The same calculation works for the y-coordinates', 'The midpoint formula is the same for y'],
    ],
  },
]

export const onCircle: Proof[] = [
  {
    given: 'The points A(1, −8), B(−4, 7), C(−7, −4) and O(0, 0).',
    prove: 'A, B and C lie on a circle with centre O.',
    rows: [
      ['OA² = 1² + (−8)² = 1 + 64 = 65', 'Distance formula'],
      ['OB² = (−4)² + 7² = 16 + 49 = 65', 'Distance formula'],
      ['OC² = (−7)² + (−4)² = 49 + 16 = 65', 'Distance formula'],
      ['OA = OB = OC = √65', 'Equal squares, and lengths are not negative'],
      ['A, B and C lie on the circle with centre O and radius √65', 'A circle contains all points with the same distance from the centre'],
    ],
  },
]

export const midTriangle: Proof[] = [
  {
    given: 'D, E and F are the midpoints of BC, CA and AB.',
    prove: 'A = E + F − D, B = F + D − E and C = D + E − F, for x and for y.',
    rows: [
      ['Let a, b, c, d, e, f be the x-coordinates of the six points. Then 2d = b + c, 2e = c + a, 2f = a + b', 'Midpoint formula'],
      ['2e + 2f − 2d = (c + a) + (a + b) − (b + c) = 2a', 'Add the last two, and subtract the first'],
      ['a = e + f − d', 'Divide by 2'],
      ['In the same way b = f + d − e and c = d + e − f', 'Change the roles of the letters'],
      ['The same is true for the y-coordinates', 'The midpoint formula is the same for y'],
    ],
  },
]

export const square: Proof[] = [
  {
    given: 'The points A(2, 1), B(−1, 2), C(−2, −1) and D(1, −2).',
    prove: 'ABCD is a square.',
    rows: [
      ['AB² = (−3)² + 1² = 10 and BC² = (−1)² + (−3)² = 10', 'Distance formula'],
      ['CD² = 3² + (−1)² = 10 and DA² = 1² + 3² = 10', 'Distance formula'],
      ['So all four sides are equal, and ABCD is a rhombus', 'Each side is √10'],
      ['AC² = (−4)² + (−2)² = 20', 'Distance formula'],
      ['AB² + BC² = 10 + 10 = 20 = AC²', 'Compare'],
      ['So ∠B = 90°', 'Converse of the Baudhāyana–Pythagoras theorem'],
      ['ABCD is a square', 'A rhombus with one right angle is a square'],
    ],
  },
]

export const twoCircles: Proof[] = [
  {
    given: 'Two circles with the radii r ≥ s and the distance d > 0 between their centres.',
    prove: 'They cut each other at two points if and only if r − s < d < r + s.',
    construction: 'Choose the axes so that the centres are (0, 0) and (d, 0).',
    rows: [
      ['A common point (x, y) satisfies x² + y² = r² and (x − d)² + y² = s²', 'Distance formula'],
      [r`Subtract: $2dx - d^2 = r^2 - s^2$, so $x = \frac{d^2 + r^2 - s^2}{2d}$`, '(x − d)² = x² − 2dx + d²'],
      ['There are two points, (x, y) and (x, −y), exactly when y² = r² − x² > 0, that is −r < x < r', 'A positive number has two square roots'],
      ['x < r means d² + r² − s² < 2dr, so (d − r)² < s², so r − s < d < r + s', 'Put in x, and rearrange'],
      ['−r < x means (d + r)² > s². This is always true', 'd > 0 and r ≥ s'],
      ['So there are two common points exactly when r − s < d < r + s', 'Both conditions together'],
    ],
  },
]
