import { build, choice, parts, text, yesNo } from '../../components/parts'
import { numIs } from '../../lib/checkers'
import { rootIs } from '../ch1/checks'
import { ids } from './ids'
import * as S from './solutionData'

const r = String.raw
const num = (label: string, v: number, tol?: number) => text(label, numIs(v, tol))
const root = (label: string, n: number) => text(label, rootIs(n), 'like √29 or 5.39')
const PLACE = ['inside the triangle', 'on a side of the triangle', 'outside the triangle']
const RULE = ['SSS', 'SAS', 'RHS', 'ASA']

export const ex51 = build(S.ex51, ids.ex51, [
  [parts(num('∠C in degrees:', 50), choice('The centre is', PLACE, 0, 'Are all three angles less than 90°?'), num('Measure the radius, in cm:', 3.2635, 0.05)), ['The three angles add up to 180°.', 'Draw it on paper with ruler, protractor and compass.']],
  [parts(choice('The triangle is', ['acute-angled', 'right-angled', 'obtuse-angled'], 2, 'Look at the angle of 100°.'), choice('The centre is', PLACE, 2, 'Draw the perpendicular bisectors of AB and AC. Where do they meet?')), ['Compare the largest angle with 90°.']],
  [parts(choice('OA, OB and OC are', ['all different', 'all equal', 'only two are equal'], 1, 'All three are radii of the same circle.'), num('Their length in cm:', 3.8735, 0.05)), ['Draw the triangle with arcs of 7 cm around A and B.']],
  [parts(choice('The least possible radius is', ['AB', 'half of AB', '0', 'There is no least radius.'], 1, 'The diameter is the longest chord. So AB is at most 2r.')), ['AB is a chord. How long must the diameter be at least?']],
])

export const ex52 = build(S.ex52, ids.ex52, [
  [parts(choice('Which two sides are equal?', ['OA and OB', 'OA and AB', 'OB and AB'], 0, 'Which sides go from the centre to the circle?'), choice('They are equal because they are', ['chords', 'radii', 'diameters'], 1, 'They join the centre to a point on the circle.')), ['Draw the centre, the chord and the two radii.']],
  [parts(choice('The triangles are congruent by', RULE, 0, 'We know all three sides, and no angle.'), yesNo('Is this also true for triangles from two circles with different radii?', false, 'Then the other sides are not equal.')), ['Which sides of the two triangles are equal?']],
])

export const ex53 = build(S.ex53, ids.ex53, [
  [parts(choice('OA = OB, OM = OM and right angles at M. The triangles are congruent by', RULE, 2, 'There is a right angle, and the hypotenuses are equal.'), choice('So', ['OA = AM', 'AM = BM', 'OM = AM'], 1, 'Which sides match in ∆OMA and ∆OMB?')), ['OA and OB are the hypotenuses.']],
  [parts(choice('The altitude AD meets BC', ['at its midpoint', 'at B', 'at any point'], 0, '∆ABD and ∆ACD are congruent by RHS.'), choice('The centre lies on AD because', ['AD is a diameter by definition', 'it has equal distances from B and C', 'AD is the longest side'], 1, 'Where are all the points with equal distances from B and C?')), ['First show that AD is the perpendicular bisector of BC.']],
  [parts(num('Distance of the chord of 6 cm from O, in cm:', 4), num('Distance of the chord of 8 cm from O, in cm:', 3), num('Distance between the midpoints, in cm:', 7)), ['Half chords: 3 cm and 4 cm. The hypotenuse is 5 cm.', 'The centre is between the chords. So add.']],
])

export const ex54 = build(S.ex54, ids.ex54, [
  [parts(choice('OE² is equal to', ['OA² + AE²', 'OA² − AE²', 'AE² − OA²'], 1, 'OA is the hypotenuse.'), choice('OE = OH because', ['the radii are equal and the half chords are equal', 'the chords are parallel', 'all distances in a circle are equal'], 0, 'Compare OA² − AE² and OF² − FH².')), ['Find the right-angled triangle with the hypotenuse OA.']],
  [parts(choice('∆OEA and ∆OHF are congruent by', RULE, 2, 'Right angle, hypotenuse, one side.'), choice('So AE = FH, and AB = GF because', ['E and H are the midpoints of the chords', 'AB is parallel to GF', 'AB is a diameter'], 0, 'What does the perpendicular from the centre do with the chord?')), ['OA and OF are radii.']],
  [parts(choice('AE² is equal to', ['OA² − OE²', 'OA² + OE²', 'OE² − OA²'], 0, 'OA is the hypotenuse.'), choice('OA = OF and OE = OH. So', ['AE² = FH²', 'AE² = 2FH²', 'nothing follows'], 0, 'Write the same equation for FH².')), ['Write the theorem for both triangles.']],
])

export const ex55 = build(S.ex55, ids.ex55, [
  [parts(root('Length of the chord in cm:', 52)), ['Half chord: √(49 − 36)', 'Do not forget to double.']],
  [parts(choice('In the right-angled triangle, the hypotenuse is', ['d', 'r', 'the half chord'], 1, 'Which side is opposite to the right angle?'), choice('The half chord is', [r`$\sqrt{r^2 - d^2}$`, r`$\sqrt{r^2 + d^2}$`, r`$r - d$`], 0, 'A side that is not the hypotenuse: subtract.')), ['Draw the radius to one end of the chord.']],
  [parts(yesNo('Can we conclude CD = 2 AB?', false, 'Test r = 5 with the distances 4 and 2.'), num('Test: r = 5, distance of AB = 4. Then AB =', 6), root('Distance of CD = 2. Then CD =', 84)), ['Use the formula from Question 2.']],
])

export const ex56 = build(S.ex56, ids.ex56, [
  [parts(num('∠OAB in degrees:', 60), num('AB in cm:', 12)), ['OA = OB. So the two other angles are equal.']],
  [
    parts(
      yesNo('(i) Are there such points with different angles?', false, 'Both angles are half of the same angle at the centre.'),
      choice('(ii) The statement is true', ['always', 'only if AB is not a diameter', 'never'], 1, 'What are the angles on both sides of a diameter?'),
      choice('(iii) The circle passes through Y', ['always', 'if X and Y are on the same side of AB', 'never'], 1, 'Look at the condition in Theorem 10, and at the mirror image of X.'),
    ),
    ['(ii) On different sides, the two angles add up to 180°.'],
  ],
  [parts(num('x in degrees:', 80)), ['The opposite angles of a cyclic quadrilateral add up to 180°.']],
])

export const exEnd = build(S.exEnd, ids.end, [
  [parts(num('Length of the chord in cm:', 24)), ['13² − 5² = 144']],
  [parts(num('Angle in degrees, at a point outside the arc:', 35)), ['Half of the angle at the centre']],
  [parts(num('Distance in cm:', 5)), ['The radius is half of 26 cm.', 'Half of the chord is 12 cm.']],
  [parts(num('Length of the chord in cm:', 24)), ['15² − 9² = 144', 'This gives half of the chord.']],
  [parts(choice('Which fact about O do we use?', ['OA = OB', 'O is on the chord', 'OA = AB'], 0, 'The perpendicular bisector is the set of points with equal distances from A and B.')), ['Which points lie on the perpendicular bisector?']],
  [parts(num('∠ACB in degrees:', 90)), ['The angle at the centre is 180°.']],
  [parts(num('∠C in degrees:', 105), num('∠D in degrees:', 70)), ['A and C are opposite. B and D are opposite.']],
  [parts(num('x =', 38), num('∠P in degrees:', 86), num('∠R in degrees:', 94)), ['∠P + ∠R = 180°']],
  [parts(num('Radius in cm:', 10)), ['Half chord 8 cm, distance 6 cm']],
  [parts(num('Two opposite angles are equal and add up to 180°. Each of them in degrees:', 90), num('Area in square units:', 60)), ['Let the sides be AB = AD = 5 and CB = CD = 12. Compare ∆ABC and ∆ADC.']],
  [
    parts(
      choice('The two triangles ABC and ACD have', ['the same circumcircle', 'different circumcircles', 'no circumcircle'], 0, 'All four points are on one circle.'),
      choice('∠D is acute, and ∆ACD is obtuse-angled. Then the centre is', ['inside the quadrilateral', 'outside the quadrilateral'], 1, 'The centre is on the same side of AC as D, but outside ∆ACD.'),
    ),
    ['Draw one diagonal. Where is the centre of an acute-angled triangle?'],
  ],
  [parts(choice('OM and ON are the distances of the equal chords. So', ['OM = ON', 'OM > ON', 'OM = MP'], 0, 'Theorem 6'), choice('∆OMP ≅ ∆ONP by', RULE, 2, 'Right angles at M and N, and the common hypotenuse OP.')), ['Draw the perpendiculars from O to both chords.']],
  [parts(root('Radius of the circle in cm:', 18), num('Angle AOB in degrees:', 90)), ['Half chord 3 cm, distance 3 cm']],
  [parts(choice('In a parallelogram, ∠A and ∠C are', ['equal', 'always 180° together', 'always different'], 0, 'They are opposite angles.'), num('If it is also cyclic, each angle in degrees is', 90)), ['Use both facts: about parallelograms, and about cyclic quadrilaterals.']],
  [parts(choice('∠ABC = 90°. So AC is', ['a radius', 'a diameter', 'a side'], 1, 'The arc AC without B subtends 180° at the centre.')), ['How big is the angle at the centre for the arc AC?']],
  [parts(choice('The midpoints form', ['a line', 'a circle with the same centre', 'a square', 'a circle with another centre'], 1, 'All midpoints have the same distance from O.'), num('Example: r = 5, chords of length 8. Radius of the new shape:', 3)), ['How far is each midpoint from the centre?']],
  [parts(choice('∆OAB ≅ ∆OAC by', RULE, 0, 'AB = AC, OB = OC, OA = OA'), choice('So', ['∠OAB = ∠OAC', '∠AOB = 90°', 'OB = AB'], 0, 'Which angles are at A?')), ['Join O to A, B and C.']],
  [parts(num('Distance of the longer chord from the centre, in cm:', 5), num('Radius in cm:', 13)), ['Call the distance x. Then the other distance is x + 7.', 'x² + 12² = (x + 7)² + 5²']],
  [parts(choice('The side of the hexagon is', ['r', '2r', r`$\frac{r}{2}$`], 0, 'Each triangle at the centre has the angles 60°, 60°, 60°.'), choice('The distance of a side from the centre is', [r`$\frac{r}{2}$`, r`$\frac{\sqrt{3}}{2}r$`, 'r'], 1, 'Use the Baudhāyana–Pythagoras theorem with r and r/2.')), ['360° ÷ 6 = 60°']],
  [parts(choice('The two angles are', ['equal', 'together 180°', 'both 90°'], 0, 'N and O are on the same side of MP.'), num('Example: ∠NMP = 50°. Then ∠MNP in degrees is', 40)), ['Both angles look at the chord MP.', '∠MPN stands on the diameter MN.']],
  [parts(choice('∠ADE and ∠ABC are equal because both are', ['90°', '180° − ∠ADC', '2 × ∠ADC'], 1, 'Use the angles on a line, and Theorem 11.'), num('Example: ∠ABC = 112°. Then ∠ADE in degrees is', 112)), ['What is ∠ADE + ∠ADC? What is ∠ABC + ∠ADC?']],
  [parts(choice('In ∆OAB we know', ['AB < OA + OB', 'AB = OA + OB', 'AB > OA + OB'], 0, 'The straight way is the shortest.'), choice('OA + OB is', ['the radius', 'the diameter', 'the chord'], 1, 'r + r')), ['Go from A to B over the centre.']],
  [parts(choice('The shortest chord through A is the one that is', ['closest to the centre', 'farthest from the centre'], 1, 'Theorem 8: longer chords are closer.'), choice('For another chord through A, the distance ON is less than OA because', ['OA is the hypotenuse of ∆ONA', 'ON is a radius', 'N is on the circle'], 0, 'The right angle is at N.')), ['Draw the perpendicular from O to another chord.']],
  [parts(choice('The angle at A is', ['a − b', 'a + b', '2a'], 1, 'OA cuts it into two parts.'), num('2a + 2b = 180°. So a + b in degrees is', 90)), ['OA = OB = OC']],
  [parts(choice('The mirror image of C in the line AB is', ['C′', 'D', 'D′'], 0, 'AB is perpendicular to CC′ and bisects it.'), choice('So the mirror image of M is', ['the centre', 'M′', 'C′'], 1, 'The image of the segment CD is C′D′.')), ['Use the symmetry of the circle.']],
  [parts(num('p + q + u + v in degrees:', 180), choice('∠A + ∠C is', ['(v + p) + (q + u)', '2(p + q)', 'p + u'], 0, 'Which two small angles are at A? And at C?')), ['Each letter appears two times in the quadrilateral.']],
])
