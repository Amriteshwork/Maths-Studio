import { Plane } from '../../components/Plane'
import { Table } from '../../components/Table'
import type { Solution } from '../../components/WorkedSolutions'
import { SERIES } from '../../lib/palette'
import { Poly } from './figures'
import * as P from './proofs'

const r = String.raw
const [BLUE, ORANGE, , , , , , RED] = SERIES

/** Places where the chapter leaves something open, or has a slip, with the missing part. */
export const gaps: Solution[] = [
  {
    id: 'gap-1',
    label: 'Page 1: two wrong dates',
    q: ['The book writes “Baudhāyana (c. 800 C.E.)” and “Ptolemy (c. 150 BCE)”. Can this be right?'],
    idea: 'Compare with the other dates in the same story.',
    steps: [{ t: 'Baudhāyana lived around **800 BCE**. His Śulbasūtra is one of the oldest texts on geometry. In 800 CE he would have lived after Āryabhaṭa (499 CE) and Brahmagupta (628 CE), who came much later.' }, { t: 'Ptolemy lived around **150 CE**. The book says that he built on the work of Hipparchus. Hipparchus lived around 150 BCE, about 300 years before him.' }],
    answer: 'The two labels are exchanged: Baudhāyana c. 800 **BCE**, Ptolemy c. 150 **CE**.',
  },
  {
    id: 'gap-2',
    label: 'Pages 3 and 7: two plans that do not agree',
    q: ['Fig. 1.1 and Fig. 1.5 show the same bathroom. Are the two drawings the same?'],
    idea: 'Read the coordinates of H and of the door in both figures.',
    steps: [
      { t: 'We measured both drawings:', fig: <Table head={['', 'Fig. 1.1', 'Fig. 1.5']} rows={[['Corner H of the shower', '(−3, 5)', '(−3, 6)'], ['Bathroom door', 'hinge at the corner O, about 2.5 ft wide', 'from B₁ (0, 1.5) to B₂ (0, 4)']]} /> },
      { t: 'In Fig. 1.1 the side SH is slanted. In Fig. 1.5 it is parallel to the x-axis.' },
      { t: 'The exercises refer to Fig. 1.5. So all solutions here use Fig. 1.5.' },
    ],
    answer: 'No. Use Fig. 1.5: H = (−3, 6), and the door goes from (0, 1.5) to (0, 4).',
  },
  {
    id: 'gap-3',
    label: 'Page 6: a distance is never negative',
    q: ['The book says that $x$ “represents the perpendicular distance of P from the y-axis”. The summary on page 14 says the same. What about Q (−5, 3)?'],
    idea: 'Distance and coordinate are not the same thing.',
    steps: [{ t: 'The distance of Q from the y-axis is 5. But its x-coordinate is −5.' }, { t: 'So the coordinate is a distance **with a sign**. The sign tells us the side: right or left, above or below.' }, { t: 'In symbols: the distance from the y-axis is $|x|$, and the distance from the x-axis is $|y|$.' }],
    answer: 'The distances are $|x|$ and $|y|$. The coordinates $x$ and $y$ also have a sign.',
  },
  {
    id: 'gap-4',
    label: 'Page 6: in which quadrant is (4, 0)?',
    q: ['“The axes divide the plane into four parts, called quadrants.” To which quadrant do the points on the axes belong?'],
    idea: 'Read the sign rules: each of them says “positive” or “negative”.',
    steps: [{ t: 'On an axis, one of the coordinates is 0. And 0 is neither positive nor negative.' }, { t: 'So none of the four rules fits. You need this for Question 2 at the end of the chapter.' }],
    answer: 'Points on the axes lie in **no** quadrant.',
  },
  {
    id: 'gap-5',
    label: 'Page 6: why does this always work?',
    q: ['The book uses without a reason that every point has exactly one pair of coordinates, and every pair belongs to exactly one point. Why is this so?'],
    idea: 'Draw parallels to the axes.',
    steps: [{ t: 'From the point to the numbers: draw the parallels to the axes through the point, and read where they meet the axes.' }, { t: 'From the numbers to the point: draw the parallels through the two numbers. They cross at one point.' }],
    answer: 'The parallels to the axes give exactly one result, in both directions.',
    proofs: P.onePair,
  },
  {
    id: 'gap-6',
    label: 'Page 7: when is (x, y) = (y, x)?',
    q: ['“If $x \\neq y$, then $(x, y) \\neq (y, x)$; and $(x, y) = (y, x)$ if and only if $x = y$. Is this claim true?” The book gives no proof.'],
    idea: 'Two pairs are equal only if both coordinates agree.',
    steps: [{ t: 'The claim has two directions, so the proof needs two parts.' }, { t: 'There is also a picture: $(y, x)$ is the mirror image of $(x, y)$ in the line through all points with $x = y$. Only the points on the mirror line stay where they are.' }],
    answer: 'Yes, the claim is true.',
    proofs: P.swapPair,
  },
  {
    id: 'gap-7',
    label: 'Page 9: is triangle ADM really acute-angled?',
    q: ['“Triangle ADM is an acute angled triangle.” The book does not say how we can know this.'],
    fig: <Poly pts={{ A: [3, 4], D: [7, 1], M: [9, 6] }} closed box={[-1, 12, -1, 8]} u={28} dirs={{ A: 'nw', D: 's', M: 'n' }} title="Triangle ADM" />,
    idea: 'Compare the squares of the sides. The largest angle is opposite the longest side.',
    steps: [{ t: '$AD^2 = 25$, $DM^2 = 29$ and $MA^2 = 40$.' }, { t: 'In a right-angled triangle we would have $MA^2 = 25 + 29 = 54$.' }, { t: 'But 40 is less than 54. So the side MA is too short for a right angle, and the angle at D is smaller than 90°.' }],
    answer: 'Yes. The square of the longest side is less than the sum of the other two squares.',
    proofs: P.acute,
  },
  {
    id: 'gap-8',
    label: 'Pages 10 and 11: the distance formula for all points',
    q: ['The book shows the formula with one triangle in the first quadrant, and then asks: “What if x₁, x₂, y₁, y₂ take negative values?” What if the segment is parallel to an axis, so that there is no triangle?'],
    idea: 'Go through all cases.',
    steps: [{ t: 'In Fig. 1.8 the side AF is labelled $y_2 - y_1$. But D lies below A, so this number is negative. The length is $|y_2 - y_1|$.' }, { t: 'This does no harm, because we square it: $(-3)^2 = 3^2$.' }, { t: 'The formula also needs the same unit on both axes. On a graph with different scales you must not measure lengths with a ruler.' }],
    answer: 'The formula is true for any two points.',
    proofs: P.distanceFormula,
  },
  {
    id: 'gap-9',
    label: 'Page 11: reflection keeps lengths',
    q: ['The book writes “we get AD = 5”, and then concludes from one triangle that reflection preserves lengths. Is this always so?'],
    idea: 'Use letters in place of numbers.',
    steps: [{ t: 'A small slip: this line is about the image, so it should say A′D′ = 5.' }, { t: 'One triangle is only an example. The proof below works for every segment and for both axes.' }],
    answer: 'Yes, for all segments and both axes.',
    proofs: P.reflection,
  },
  {
    id: 'gap-10',
    label: 'Page 12, Question 3: one side, or two?',
    q: ['“One side of RAMP that is parallel to one of the axes.” Is there only one?'],
    idea: 'Look for equal coordinates.',
    steps: [{ t: 'A (0, −2) and M (−5, −2) have the same y-coordinate. So AM is parallel to the x-axis.' }, { t: 'M (−5, −2) and P (−5, 2) have the same x-coordinate. So MP is parallel to the y-axis.' }],
    answer: 'There are two: AM and MP. Either answer is correct.',
  },
  {
    id: 'gap-11',
    label: 'Page 12, Questions 6 and 7: why does the test work?',
    q: ['To check whether three points lie on one line, we compare distances. Why can we trust this method?'],
    idea: 'A detour is always longer than the straight way.',
    steps: [{ t: 'If Q lies between P and R, then $PQ + QR = PR$.' }, { t: 'If not, the way over Q is a detour: $PQ + QR > PR$.' }, { t: r`In Question 7 the values are 14.2195 and 14.2127. With one decimal both become 14.2! So calculate exactly: is $5 + \sqrt{85} = \sqrt{202}$? Square both sides: $110 + 10\sqrt{85} = 202$ would mean $\sqrt{85} = 9.2$. But $9.2^2 = 84.64$, and not 85.` }],
    answer: 'The sum of two distances equals the third exactly when the points lie on one line. Do not round too early.',
    proofs: P.lineTest,
  },
  {
    id: 'gap-12',
    label: 'Page 13: the midpoint formula',
    q: ['“Can you find any connection between the coordinates of M, S and T?” Questions 10, 11 and 13 need this connection, but the book never states or proves it.'],
    idea: 'The midpoint is halfway for x and halfway for y.',
    steps: [{ t: r`**Midpoint formula:** $M = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$. Each coordinate is the average of the two ends.` }, { t: 'Examples do not prove it. The proof uses the distance formula.' }],
    answer: 'The coordinates of the midpoint are the averages of the coordinates of the ends.',
    proofs: P.midpoint,
  },
  {
    id: 'gap-13',
    label: 'Page 13, Question 13: which midpoint is on which side?',
    q: ['“The midpoints of the sides of triangle ABC are the points D, E, and F.” The book does not say which point lies on which side.'],
    idea: 'Use the usual rule: D is opposite A, E is opposite B, F is opposite C.',
    steps: [{ t: 'So D is on BC, E is on CA, and F is on AB.' }, { t: 'With another rule we get the same three corners. Only their names change.' }],
    answer: 'We take D on BC, E on CA and F on AB. The triangle is the same in every case.',
  },
  {
    id: 'gap-14',
    label: 'Page 13, Question 14: from where do we count the streets?',
    q: ['Two main roads cross at the centre of the city. “There are 10 streets in each direction.” Where is the first street? Do the main roads count as streets?'],
    idea: 'Try two ways of counting.',
    steps: [{ t: '**From one corner:** the streets have the numbers 1 to 10. Then (4, 3) is exactly one crossing. The question means this.' }, { t: '**From the centre, without signs:** the 4th street to the right and the 4th street to the left would both have the number 4. Then four crossings would have the name (4, 3).' }, { t: 'If “all the other streets” are 10 in each direction, then there are 5 on each side of the main road, and the map has 11 lines in each direction.' }],
    answer: 'We must fix where counting starts. From one corner, each name belongs to one crossing. From the centre we need negative numbers: this is the coordinate plane!',
  },
  {
    id: 'gap-15',
    label: 'Page 14, Question 15: when do two circles cut each other?',
    q: ['It is not enough to check that the distance between the centres is less than the sum of the radii. Why?'],
    idea: 'Think of a small circle inside a large one.',
    steps: [{ t: 'Take the radii 100 and 20, and the distance 30. Then $30 < 100 + 20$. But the small circle lies completely inside the large one, and the circles never meet.' }, { t: 'So we need two conditions: the distance is **less than the sum** and **greater than the difference** of the radii.' }],
    fig: (
      <Plane box={[-110, 130, -110, 110]} u={1.5} step={50} title="A small circle inside a large circle">
        {(s) => (
          <>
            <circle cx={s.X(0)} cy={s.Y(0)} r={150} fill={BLUE} fillOpacity={0.12} stroke={BLUE} strokeWidth={2.4} />
            <circle cx={s.X(30)} cy={s.Y(0)} r={30} fill={ORANGE} fillOpacity={0.35} stroke={RED} strokeWidth={2.4} />
          </>
        )}
      </Plane>
    ),
    answer: 'The circles cut each other exactly when the distance lies between the difference and the sum of the radii.',
    proofs: P.twoCircles,
  },
  {
    id: 'gap-16',
    label: 'Page 14, Question 16: four equal sides are not enough',
    q: ['Many students find four equal sides and write: “So ABCD is a square.” Is this correct?'],
    fig: <Poly pts={{ A: [3, 0], B: [0, 2], C: [-3, 0], D: [0, -2] }} closed box={[-5, 5, -4, 4]} u={30} dirs={{ A: 'ne', B: 'ne', C: 'nw', D: 'se' }} color={ORANGE} title="A rhombus that is not a square" />,
    idea: 'Look for a figure with four equal sides that is not a square.',
    steps: [{ t: r`In the picture every side is $\sqrt{3^2 + 2^2} = \sqrt{13}$. But the diagonals are 6 and 4, so this is a rhombus and not a square.` }, { t: 'We also need one right angle, or equal diagonals.' }],
    answer: 'No. Four equal sides only give a rhombus. Check an angle or the diagonals as well.',
  },
]
