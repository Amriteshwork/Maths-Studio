import type { Proof } from '../../components/WorkedSolutions'

const RAD = 'Radii of the same circle'
const CPCT = 'Matching parts of congruent triangles'
const BP = 'Baudhāyana–Pythagoras theorem'
const COMMON = 'Common side'
const ISO = 'Angles opposite to equal sides'
const EXT = 'Exterior angle theorem'
const LINE = 'Angles on a line'
const T = (n: number) => `Theorem ${n}`

/* ---------- 5.2 and 5.3 ---------- */
export const locus: Proof[] = [
  {
    given: 'Two points A and B. M is the midpoint of AB, and ℓ is the perpendicular bisector of AB.',
    prove: 'P lies on ℓ exactly when PA = PB.',
    rows: [
      ['(1) Let P be on ℓ. If P = M, then PA = PB', 'M is the midpoint'],
      ['If P ≠ M: AM = BM, ∠PMA = ∠PMB = 90°, PM = PM', 'ℓ is the perpendicular bisector; common side'],
      ['∆PMA ≅ ∆PMB, so PA = PB', `SAS. ${CPCT}`],
      ['(2) Now let PA = PB. If P is on the line AB, then P = M, and this is on ℓ', 'Only the midpoint of AB has equal distances on this line'],
      ['If not: PA = PB, AM = BM, PM = PM. So ∆PMA ≅ ∆PMB', 'SSS'],
      ['∠PMA = ∠PMB, and both together are 180°. So both are 90°', `${CPCT}. ${LINE}`],
      ['So PM is perpendicular to AB at its midpoint, and P is on ℓ', 'There is only one perpendicular to AB at M'],
    ],
  },
]
export const oneCircle: Proof[] = [
  {
    given: 'A, B and C are not on one line.',
    prove: 'There is exactly one circle through A, B and C.',
    construction: 'Draw the perpendicular bisector ℓ of AB and the perpendicular bisector m of AC.',
    rows: [
      ['ℓ and m are not parallel', 'If ℓ ∥ m, then AB and AC would both be perpendicular to the same direction. So AB ∥ AC, and A, B, C would be on one line'],
      ['So ℓ and m meet in exactly one point O', 'Two lines that are not parallel have one common point'],
      ['OA = OB and OA = OC', 'O lies on both perpendicular bisectors'],
      ['So the circle with centre O and radius OA goes through A, B and C', 'Definition of a circle'],
      ['Take any circle through A, B, C. Its centre has equal distances from A and B, and from A and C. So it lies on ℓ and on m', 'Points with equal distances lie on the perpendicular bisector'],
      ['So its centre is O and its radius is OA. It is the same circle', 'ℓ and m have only one common point'],
    ],
  },
]
export const collinear: Proof[] = [
  {
    given: 'Three different points A, B and C on a line n.',
    prove: 'No circle goes through all three.',
    rows: [
      ['Suppose O is the centre of such a circle. Then OA = OB = OC', 'Definition of a circle'],
      ['O lies on the perpendicular bisector of AB and on that of BC', 'Equal distances'],
      ['Both bisectors are perpendicular to n. So they are parallel', 'Two lines perpendicular to the same line'],
      ['They meet n at the midpoints of AB and of BC. These are different points', 'A ≠ C'],
      ['So the two bisectors have no common point, but O would be on both. This is impossible', 'Different parallel lines do not meet'],
    ],
  },
]
export const centrePlace: Proof[] = [
  {
    given: 'O is the centre of the circle through A, B and C.',
    prove: 'O and C are on the same side of AB if ∠C < 90°. O is on AB if ∠C = 90°. They are on different sides if ∠C > 90°. So O is inside an acute-angled triangle, on the hypotenuse of a right-angled one, and outside an obtuse-angled one.',
    rows: [
      ['The arc AB without C subtends the angle 2∠C at O', T(9)],
      ['If ∠C < 90°, this angle is less than 180°. So the arc is the minor arc, and C is on the major arc', '2∠C < 180°'],
      ['The major arc and the centre are on the same side of the chord. So O and C are on the same side of AB', 'The major arc is more than a half circle'],
      ['If ∠C = 90°, the angle at O is 180°. So A, O and B are on a line, and O is the midpoint of AB', 'Straight angle; OA = OB'],
      ['If ∠C > 90°, the arc without C is the major arc. So C is on the minor arc, and O is on the other side of AB', '2∠C > 180°'],
      ['All three angles acute: O is on the inner side of AB, BC and CA. So O is inside the triangle', 'Use the first case three times'],
      ['∠C obtuse: O and C are on different sides of AB. So O is outside the triangle', 'The whole triangle is on one side of AB'],
    ],
  },
]

/* ---------- 5.4 ---------- */
export const equalChordsAngles: Proof[] = [
  {
    given: 'A circle with centre O. The chords AB and DE are equal.',
    prove: '∠AOB = ∠DOE',
    rows: [['OA = OD and OB = OE', RAD], ['AB = DE', 'Given'], ['∆OAB ≅ ∆ODE', 'SSS'], ['∠AOB = ∠DOE', CPCT]],
  },
]
export const equalAnglesChords: Proof[] = [
  {
    given: 'A circle with centre O. The chords AB and DE have ∠AOB = ∠DOE.',
    prove: 'AB = DE',
    rows: [['OA = OD and OB = OE', RAD], ['∠AOB = ∠DOE', 'Given'], ['∆OAB ≅ ∆ODE', 'SAS'], ['AB = DE', CPCT]],
  },
]
export const isosceles: Proof[] = [
  {
    given: 'AB is a chord of a circle with centre O, and AB is not a diameter.',
    prove: '∆OAB is isosceles.',
    rows: [['O, A and B are not on one line', 'Otherwise AB would go through the centre and be a diameter'], ['OA = OB', RAD], ['So ∆OAB is isosceles, with the base AB', 'Two sides are equal']],
  },
]
export const sameBase: Proof[] = [
  {
    given: 'AB and DE are chords of a circle with centre O, and AB = DE. They are not diameters.',
    prove: '∆OAB ≅ ∆ODE',
    rows: [['OA = OD and OB = OE', RAD], ['AB = DE', 'Given'], ['∆OAB ≅ ∆ODE', 'SSS']],
  },
]

/* ---------- 5.5 ---------- */
export const midpointPerp: Proof[] = [
  {
    given: 'AB is a chord of a circle with centre O, and not a diameter. M is the midpoint of AB.',
    prove: 'OM ⊥ AB',
    construction: 'Draw OA and OB.',
    rows: [
      ['OA = OB', RAD],
      ['∠A = ∠B', `${ISO} in ∆OAB`],
      ['AM = BM', 'M is the midpoint'],
      ['∆OMA ≅ ∆OMB', 'SAS'],
      ['∠OMA = ∠OMB', CPCT],
      ['∠OMA + ∠OMB = 180°', LINE],
      ['So both are 90°, and OM ⊥ AB', 'Two equal angles with the sum 180°'],
    ],
  },
]
export const perpBisects: Proof[] = [
  {
    given: 'AB is a chord of a circle with centre O. M is on AB, and OM ⊥ AB.',
    prove: 'AM = BM',
    rows: [['OA = OB', `${RAD} (hypotenuses)`], ['OM = OM', COMMON], ['∠OMA = ∠OMB = 90°', 'Given'], ['∆OMA ≅ ∆OMB', 'RHS'], ['AM = BM', CPCT]],
  },
]
export const altitude: Proof[] = [
  {
    given: '∆ABC with AB = AC is inscribed in a circle with centre O. AD is the altitude from A to BC.',
    prove: 'AD goes through O.',
    rows: [
      ['AB = AC, AD = AD, ∠ADB = ∠ADC = 90°', 'Given; common side; altitude'],
      ['∆ABD ≅ ∆ACD, so BD = CD', `RHS. ${CPCT}`],
      ['So the line AD is the perpendicular bisector of BC', 'It is perpendicular to BC at the midpoint D'],
      ['OB = OC, so O lies on the perpendicular bisector of BC', `${RAD}; points with equal distances from B and C`],
      ['So O lies on the line AD', 'There is only one perpendicular bisector of BC'],
    ],
  },
]
export const bisectorCentre: Proof[] = [
  {
    given: 'AB is a chord of a circle with centre O. ℓ is the perpendicular bisector of AB.',
    prove: 'O lies on ℓ.',
    rows: [['OA = OB', RAD], ['Every point with equal distances from A and B lies on ℓ', 'The perpendicular bisector is the locus of these points'], ['So O lies on ℓ', 'O is such a point']],
  },
]

/* ---------- 5.6 ---------- */
export const equalDistance: Proof[] = [
  {
    given: 'AB and FG are equal chords of a circle with centre O. OE ⊥ AB and OH ⊥ FG.',
    prove: 'OE = OH',
    rows: [
      ['E and H are the midpoints of AB and FG', T(5)],
      ['AE = FH', 'Halves of equal chords'],
      ['OA = OF', RAD],
      ['OE² = OA² − AE² and OH² = OF² − FH²', BP],
      ['So OE² = OH², and OE = OH', 'The right sides are equal; distances are not negative'],
    ],
  },
]
export const distanceEqual: Proof[] = [
  {
    given: 'AB and GF are chords of a circle with centre O. OE ⊥ AB, OH ⊥ GF and OE = OH.',
    prove: 'AB = GF',
    rows: [
      ['OA = OF', `${RAD} (hypotenuses)`],
      ['OE = OH', 'Given'],
      ['∠OEA = ∠OHF = 90°', 'Given'],
      ['∆OEA ≅ ∆OHF, so AE = FH', `RHS. ${CPCT}`],
      ['AB = 2AE and GF = 2FH', T(5)],
      ['So AB = GF', 'Doubles of equal lengths. If OE = OH = 0, both chords are diameters, and they are equal too'],
    ],
  },
]
export const distanceEqual2: Proof[] = [
  {
    given: 'AB and GF are chords of a circle with centre O. OE ⊥ AB, OH ⊥ GF and OE = OH.',
    prove: 'AB = GF, with the Baudhāyana–Pythagoras theorem',
    rows: [['AE² = OA² − OE²', BP], ['FH² = OF² − OH²', BP], ['OA = OF and OE = OH, so AE² = FH², and AE = FH', `${RAD}; given`], ['AB = 2AE = 2FH = GF', T(5)]],
  },
]
export const longerCloser: Proof[] = [
  {
    given: 'AB and DE are chords of a circle with centre O and radius r. F and G are the feet of the perpendiculars from O.',
    prove: 'AB > DE exactly when OF < OG.',
    rows: [
      ['AF = AB/2 and DG = DE/2', T(5)],
      ['OF² + AF² = r² = OG² + DG²', BP],
      ['If AB > DE, then AF² > DG². So OF² < OG², and OF < OG', 'The sums are equal. If one part is greater, the other one is smaller'],
      ['If OF < OG, then OF² < OG². So AF² > DG², and AB > DE', 'The same argument in the other direction'],
    ],
  },
]
export const chordLength: Proof[] = [
  {
    given: 'A chord AB at the distance d from the centre O. The radius is r.',
    prove: '$AB = 2\\sqrt{r^2 - d^2}$',
    rows: [['Let M be the foot of the perpendicular from O. Then OM = d and AM = BM', T(5)], ['$AM^2 = r^2 - d^2$', BP], ['$AB = 2 \\times AM = 2\\sqrt{r^2 - d^2}$', 'M is the midpoint']],
  },
]

/* ---------- 5.7 ---------- */
export const central: Proof[] = [
  {
    given: 'D is on the circle with centre O, outside the arc AB. The line DO meets the circle again at E, and E lies on the arc AB, between A and B.',
    prove: 'Case 1: the arc AB subtends at O the angle 2∠ADB.',
    rows: [
      ['OA = OD, so ∠OAD = ∠ODA', `${RAD}. ${ISO}`],
      ['∠AOE = ∠OAD + ∠ODA = 2∠ODA', `${EXT} in ∆AOD`],
      ['In the same way ∠BOE = 2∠ODB', `${EXT} in ∆BOD`],
      ['Angle of the arc AB at O = ∠AOE + ∠EOB = 2(∠ODA + ∠ODB) = 2∠ADB', 'E lies on the arc, so we add'],
    ],
  },
  {
    given: 'The same, but E lies outside the arc AB (here on the side of B).',
    prove: 'Case 2: ∠AOB = 2∠ADB.',
    rows: [
      ['∠AOE = 2∠ODA and ∠BOE = 2∠ODB', 'As in case 1'],
      ['∠AOB = ∠AOE − ∠BOE', 'OB lies between OA and OE'],
      ['∠ADB = ∠ODA − ∠ODB', 'DB lies between DA and DE'],
      ['So ∠AOB = 2(∠ODA − ∠ODB) = 2∠ADB', 'Put it in'],
    ],
  },
  {
    given: 'The same, but E = B.',
    prove: 'Case 3: ∠AOB = 2∠ADB.',
    rows: [['∠AOB = ∠OAD + ∠ODA = 2∠ODA', `${EXT} in ∆AOD; isosceles triangle`], ['∠ODA = ∠ADB, so ∠AOB = 2∠ADB', 'O lies on DB. For E = A, exchange A and B']],
  },
]
export const semicircle: Proof[] = [
  {
    given: 'AB is a diameter of a circle with centre O. D is another point on the circle.',
    prove: '∠ADB = 90°',
    rows: [['The arc AB without D subtends at O the angle 180°', 'A, O and B are on one line'], ['∠ADB = 180° ÷ 2 = 90°', T(9)]],
  },
]
export const semicircleBack: Proof[] = [
  {
    given: 'A, B and D are on a circle with centre O, and ∠ADB = 90°.',
    prove: 'AB is a diameter.',
    rows: [['The arc AB without D subtends at O the angle 2 × 90° = 180°', T(9)], ['So A, O and B are on one line', 'Straight angle'], ['So AB goes through the centre: it is a diameter', 'Definition']],
  },
]
export const otherArc: Proof[] = [
  {
    given: 'D and F are on a circle with centre O, on different sides of the chord AB.',
    prove: '∠ADB + ∠AFB = 180°',
    rows: [['∠ADB is half the angle of the arc AB with F', T(9)], ['∠AFB is half the angle of the arc AB with D', T(9)], ['The two arcs together are the whole circle: 360°', 'Full turn at O'], ['∠ADB + ∠AFB = 360° ÷ 2 = 180°', 'Add']],
  },
]

/* ---------- 5.8 ---------- */
export const concyclic: Proof[] = [
  {
    given: 'C and D lie on the same side of AB, and ∠ACB = ∠ADB.',
    prove: 'A, B, C and D lie on one circle.',
    construction: 'Draw the circle through A, B and C. Let M be the midpoint of AB. Draw the ray from M through D. It meets the circle at E, on the same side of AB as D.',
    rows: [
      ['There is such a point E', 'M is inside the circle. So each ray from M leaves the circle exactly once'],
      ['∠AEB = ∠ACB = ∠ADB', `${T(9)}, same arc; given`],
      ['Suppose D is outside. Then E is between M and D', 'D is farther from M than E'],
      ['∠AEM > ∠ADM and ∠BEM > ∠BDM. So ∠AEB > ∠ADB', `${EXT} in ∆AED and ∆BED`],
      ['This is a contradiction', '∠AEB = ∠ADB'],
      ['Suppose D is inside. Then D is between M and E, and in the same way ∠ADB > ∠AEB. Again a contradiction', `${EXT}, with D and E exchanged`],
      ['So D is on the circle', 'No other case is left'],
    ],
  },
]
export const cyclicSum: Proof[] = [
  {
    given: 'ABCD is a cyclic quadrilateral. O is the centre of the circle.',
    prove: '∠A + ∠C = 180° and ∠B + ∠D = 180°',
    rows: [
      ['∠A is half the angle that the arc BCD subtends at O', `${T(9)}: A is outside this arc`],
      ['∠C is half the angle that the arc BAD subtends at O', `${T(9)}: C is outside this arc`],
      ['The two arcs together are the whole circle', 'Both go from B to D, on different ways'],
      ['∠A + ∠C = 360° ÷ 2 = 180°', 'Full turn at O'],
      ['∠B + ∠D = 360° − 180° = 180°', 'Angle sum of a quadrilateral'],
    ],
  },
]
export const cyclicBack: Proof[] = [
  {
    given: 'In the quadrilateral ABCD, ∠A + ∠C = 180°.',
    prove: 'ABCD is cyclic.',
    construction: 'Draw the circle through A, B and D. Let M be the midpoint of BD. Draw the ray from M through C. It meets the circle at E.',
    rows: [
      ['A and C lie on different sides of BD', 'All angles are less than 180°, so ABCD is convex. If B had a dent, ∠A + ∠C would be 360° − ∠B − ∠D, which is less than 180°'],
      ['ABED is cyclic, so ∠A + ∠BED = 180°', T(11)],
      ['So ∠BED = ∠BCD', 'Both are 180° − ∠A'],
      ['Suppose C is outside. Then E is between M and C, and ∠BED > ∠BCD. Contradiction', `${EXT} in ∆BEC and ∆DEC`],
      ['Suppose C is inside. Then C is between M and E, and ∠BCD > ∠BED. Contradiction', `${EXT}, with C and E exchanged`],
      ['So C is on the circle', 'No other case is left'],
    ],
  },
]

/* ---------- End of chapter ---------- */
export const crossing: Proof[] = [
  {
    given: 'The equal chords AB and CD meet at P inside the circle with centre O. OM ⊥ AB and ON ⊥ CD.',
    prove: 'The parts of one chord are equal to the parts of the other chord.',
    rows: [
      ['OM = ON', `${T(6)}: equal chords`],
      ['OP = OP and ∠OMP = ∠ONP = 90°', COMMON],
      ['∆OMP ≅ ∆ONP, so PM = PN', `RHS. ${CPCT}. If P = O, both chords are diameters, and all four parts are radii`],
      ['AM = BM = CN = DN', `${T(5)}; halves of equal chords`],
      ['Longer part of AB = BM + PM, longer part of CD = DN + PN. They are equal', 'P lies at the distance PM = PN from the midpoints'],
      ['Shorter part of AB = AM − PM, shorter part of CD = CN − PN. They are equal', 'Same reason'],
    ],
  },
]
export const onlyRectangle: Proof[] = [
  {
    given: 'ABCD is a parallelogram, and its vertices lie on a circle.',
    prove: 'ABCD is a rectangle.',
    rows: [['∠A = ∠C', 'Opposite angles of a parallelogram'], ['∠A + ∠C = 180°', `${T(11)}: ABCD is cyclic`], ['So ∠A = ∠C = 90°', 'Two equal angles with the sum 180°'], ['∠B = 180° − ∠A = 90°, and ∠D = 90°', 'Interior angles between parallel lines'], ['So ABCD is a rectangle', 'All angles are 90°']],
  },
  {
    given: 'ABCD is a rectangle.',
    prove: 'It can really be inscribed in a circle.',
    rows: [['∠A + ∠C = 90° + 90° = 180°', 'Angles of a rectangle'], ['So ABCD is cyclic', T(12)]],
  },
]
export const rectangleCentre: Proof[] = [
  {
    given: 'The rectangle ABCD is inscribed in a circle with centre O.',
    prove: 'The diagonals meet at O.',
    rows: [['∠ABC = 90°, so AC is a diameter', 'If the angle on the circle is 90°, the chord is a diameter'], ['∠BAD = 90°, so BD is a diameter', 'Same reason'], ['Both diagonals go through O', 'A diameter contains the centre'], ['So they meet at O', 'Two different lines have only one common point']],
  },
]
export const midLocus: Proof[] = [
  {
    given: 'A circle with centre O and radius r. All chords with the length l are considered, where l < 2r.',
    prove: 'Their midpoints form a circle with centre O and radius $k = \\sqrt{r^2 - \\frac{l^2}{4}}$.',
    rows: [
      ['Let M be the midpoint of such a chord AB. Then OM ⊥ AB', T(4)],
      ['$OM^2 = r^2 - \\left(\\frac{l}{2}\\right)^2$, so OM = k', BP],
      ['So M lies on the circle with centre O and radius k', 'The distance is the same for all these chords'],
      ['Now take any point M with OM = k. Draw the chord through M that is perpendicular to OM', 'k < r, so M is inside the circle'],
      ['M is its midpoint, and its length is $2\\sqrt{r^2 - k^2} = l$', `${T(5)}; ${BP}`],
      ['So every point of the small circle is such a midpoint', 'Both directions are shown'],
    ],
  },
]
export const bisectsAngle: Proof[] = [
  {
    given: 'AB and AC are equal chords of a circle with centre O.',
    prove: 'O lies on the bisector of ∠BAC.',
    rows: [
      ['AB = AC, OB = OC, AO = AO', `Given; ${RAD}; common side`],
      ['∆OAB ≅ ∆OAC', 'SSS'],
      ['∠OAB = ∠OAC', CPCT],
      ['B and C lie on different sides of the line AO', 'On one side there is only one chord from A that makes this angle with AO'],
      ['So AO cuts ∠BAC into two equal parts', 'AO lies between AB and AC'],
    ],
  },
]
export const exterior: Proof[] = [
  {
    given: 'ABCD is cyclic. E is a point on the line CD, beyond D.',
    prove: '∠ADE = ∠ABC',
    rows: [['∠ADE + ∠ADC = 180°', LINE], ['∠ABC + ∠ADC = 180°', T(11)], ['So ∠ADE = ∠ABC', 'Both are 180° − ∠ADC']],
  },
]
export const longest: Proof[] = [
  {
    given: 'AB is a chord of a circle with centre O and radius r.',
    prove: 'AB ≤ 2r',
    rows: [['If AB goes through O, then AB = 2r', 'AB is a diameter'], ['If not, O, A and B form a triangle. So AB < OA + OB', 'Two sides of a triangle are together longer than the third one'], ['OA + OB = r + r = 2r, so AB < 2r', RAD]],
  },
]
export const shortest: Proof[] = [
  {
    given: 'A is a point inside a circle with centre O, and A ≠ O. PQ is the chord through A with PQ ⊥ OA. RS is any other chord through A.',
    prove: 'PQ < RS',
    construction: 'Draw ON ⊥ RS, with N on RS.',
    rows: [
      ['The distance of PQ from O is OA', 'OA ⊥ PQ'],
      ['N ≠ A', 'Only one line through A is perpendicular to OA, and this is PQ'],
      ['∆ONA has a right angle at N. So ON < OA', 'The hypotenuse OA is the longest side. If N = O, then ON = 0 < OA'],
      ['So RS is closer to the centre than PQ, and RS > PQ', T(8)],
    ],
  },
]
export const semicircleFigure: Proof[] = [
  {
    given: 'BC is a diameter with the midpoint O. A is on the circle. ∠ABO = a and ∠ACO = b.',
    prove: '∠BAC = 90°',
    construction: 'Draw OA.',
    rows: [['∠OAB = a', `OA = OB. ${ISO}`], ['∠OAC = b', `OA = OC. ${ISO}`], ['∠BAC = a + b', 'OA lies between AB and AC'], ['a + b + (a + b) = 180°', 'Angle sum of ∆ABC'], ['So a + b = 90°, and ∠BAC = 90°', 'Divide by 2']],
  },
]
export const mirror: Proof[] = [
  {
    given: 'The chords CC′ and DD′ are perpendicular to the diameter AB. M is the midpoint of CD, and M′ is the midpoint of C′D′.',
    prove: 'MM′ ⊥ AB',
    rows: [
      ['AB bisects CC′ and DD′', `${T(5)}: AB goes through the centre and is perpendicular to the chords`],
      ['So C′ is the mirror image of C in the line AB, and D′ is the mirror image of D', 'AB is the perpendicular bisector of CC′ and DD′'],
      ['So the segment C′D′ is the mirror image of CD', 'A reflection maps segments to segments'],
      ['So M′ is the mirror image of M', 'A reflection keeps lengths. So midpoints go to midpoints'],
      ['So MM′ ⊥ AB', 'The line from a point to its mirror image is perpendicular to the mirror line. (If M is on AB, then M = M′, and there is no segment.)'],
    ],
  },
]
export const quadFigure: Proof[] = [
  {
    given: 'ABCD is cyclic, and the centre O is inside. The base angles of the triangles OAB, OBC, OCD and ODA are p, q, u and v.',
    prove: '∠A + ∠C = 180°',
    rows: [
      ['∠OAB = ∠OBA = p, ∠OBC = ∠OCB = q, ∠OCD = ∠ODC = u, ∠ODA = ∠OAD = v', `${RAD}. ${ISO}`],
      ['∠A = v + p, ∠B = p + q, ∠C = q + u, ∠D = u + v', 'O is inside, so we add'],
      ['2(p + q + u + v) = 360°', 'Angle sum of a quadrilateral'],
      ['∠A + ∠C = p + q + u + v = 180°', 'Divide by 2'],
    ],
  },
]
export const quadFigureOut: Proof[] = [
  {
    given: 'ABCD is cyclic, and the centre O is outside, beyond the side CD. The base angles are p, q, u and v as before.',
    prove: '∠A + ∠C = 180°',
    rows: [
      ['∠A = v + p, ∠B = p + q, ∠C = q − u, ∠D = v − u', 'The triangle OCD now lies outside. So we subtract u'],
      ['2(p + q + v − u) = 360°', 'Angle sum of a quadrilateral'],
      ['∠A + ∠C = p + q + v − u = 180°', 'Divide by 2. If O is on CD, put u = 0'],
    ],
  },
]
