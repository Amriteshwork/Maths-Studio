import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw
const ALT = 'Alternate angles, parallel lines'
const VOPP = 'Vertically opposite angles'
const CPCT = 'Matching parts of congruent triangles'
const COMMON = 'Common side'
const MPT = 'Midpoint Theorem'

/* ---------- Theorems ---------- */

export const theorem1: Proof[] = [
  {
    given: 'ABCD is a parallelogram; its diagonals meet at E.',
    prove: '(a) AB = DC and AD = BC  (b) ∠A = ∠C and ∠B = ∠D  (c) EA = EC and EB = ED',
    construction: 'Draw the diagonals AC and BD.',
    rows: [
      ['∠DCA = ∠BAC', `${ALT} AB ∥ DC`],
      ['∠DAC = ∠BCA', `${ALT} AD ∥ BC`],
      ['AC = CA', COMMON],
      ['∆ACD ≅ ∆CAB', 'ASA'],
      ['AB = DC and AD = BC. This is (a).', CPCT],
      ['∠A + ∠B = 180° and ∠B + ∠C = 180°', 'Interior angles on the same side of a transversal'],
      ['∠A = ∠C, and in the same way ∠B = ∠D. This is (b).', 'Both are 180° − ∠B'],
      ['∠DAE = ∠BCE and ∠ADE = ∠CBE', `${ALT} AD ∥ BC`],
      ['∆AED ≅ ∆CEB', 'ASA, with AD = CB from (a)'],
      ['EA = EC and EB = ED. This is (c).', CPCT],
    ],
  },
]

export const theorem2: Proof[] = [
  {
    given: 'In quadrilateral ABCD, AB = DC and AD = BC.',
    prove: 'ABCD is a parallelogram.',
    construction: 'Draw the diagonal AC.',
    rows: [
      ['CD = AB, DA = BC', 'Given'],
      ['AC = CA', COMMON],
      ['∆ACD ≅ ∆CAB', 'SSS'],
      ['∠DCA = ∠BAC, so AB ∥ DC', 'CPCT; equal alternate angles for the transversal AC'],
      ['∠DAC = ∠BCA, so AD ∥ BC', 'CPCT; equal alternate angles for the transversal AC'],
    ],
  },
]

export const theorem3: Proof[] = [
  {
    given: 'In quadrilateral ABCD, ∠A = ∠C and ∠B = ∠D.',
    prove: 'ABCD is a parallelogram.',
    rows: [
      ['∠A + ∠B + ∠C + ∠D = 360°', 'Angle sum of a quadrilateral'],
      ['2(∠A + ∠B) = 360°, so ∠A + ∠B = 180°', '∠C = ∠A and ∠D = ∠B'],
      ['AD ∥ BC', 'Interior angles on the same side of AB add up to 180°'],
      ['2(∠B + ∠C) = 360°, so ∠B + ∠C = 180°', '∠A = ∠C and ∠D = ∠B'],
      ['AB ∥ DC', 'Interior angles on the same side of BC add up to 180°'],
    ],
  },
]

export const theorem4: Proof[] = [
  {
    given: 'The diagonals of ABCD meet at E, with EA = EC and EB = ED.',
    prove: 'ABCD is a parallelogram.',
    rows: [
      ['∠AED = ∠CEB', VOPP],
      ['∆AED ≅ ∆CEB', 'SAS: EA = EC, ED = EB'],
      ['∠DAE = ∠BCE, so AD ∥ BC', 'CPCT; equal alternate angles'],
      ['∠AEB = ∠CED', VOPP],
      ['∆AEB ≅ ∆CED', 'SAS: EA = EC, EB = ED'],
      ['∠BAE = ∠DCE, so AB ∥ DC', 'CPCT; equal alternate angles'],
    ],
  },
]

export const theorem5: Proof[] = [
  {
    given: 'In quadrilateral ABCD, AB ∥ DC and AB = DC.',
    prove: 'ABCD is a parallelogram.',
    construction: 'Draw the diagonals. They meet at a point E, because ABCD is convex.',
    rows: [
      ['∠EAB = ∠ECD and ∠EBA = ∠EDC', `${ALT} AB ∥ DC`],
      ['AB = CD', 'Given'],
      ['∆EAB ≅ ∆ECD', 'ASA'],
      ['EA = EC and EB = ED', CPCT],
      ['ABCD is a parallelogram', 'Theorem 4: the diagonals bisect each other'],
    ],
  },
]

export const theorem6: Proof[] = [
  {
    given: 'In ∆ABC, P and Q are the midpoints of AB and AC.',
    prove: r`PQ ∥ BC and $PQ = \frac{1}{2}BC$`,
    construction: 'Draw the line through C parallel to BA. Let it meet line PQ at R.',
    rows: [
      ['AQ = CQ', 'Q is the midpoint of AC'],
      ['∠AQP = ∠CQR', VOPP],
      ['∠APQ = ∠CRQ', `${ALT} AB ∥ CR`],
      ['∆APQ ≅ ∆CRQ', 'AAS'],
      ['PQ = RQ and AP = CR', CPCT],
      ['PB = CR', 'AP = PB, because P is the midpoint of AB'],
      ['PBCR is a parallelogram', 'Theorem 5: PB ∥ CR and PB = CR'],
      ['PR ∥ BC and PR = BC', 'Opposite sides of a parallelogram'],
      [r`PQ ∥ BC and $PQ = \frac{1}{2}PR = \frac{1}{2}BC$`, 'PQ = RQ, and Q lies on PR'],
    ],
  },
]

export const theorem7: Proof[] = [
  {
    given: 'In ∆ABC, P is the midpoint of AB. The line through P parallel to BC meets AC at Q.',
    prove: 'AQ = QC',
    construction: 'Draw the line through C parallel to BA. Let it meet line PQ at R.',
    rows: [
      ['BCRP is a parallelogram', 'PR ∥ BC (given) and CR ∥ BP (construction)'],
      ['CR = BP', 'Opposite sides of a parallelogram'],
      ['CR = AP', 'BP = AP, because P is the midpoint of AB'],
      ['∠AQP = ∠CQR', VOPP],
      ['∠APQ = ∠CRQ', `${ALT} AB ∥ CR`],
      ['∆APQ ≅ ∆CRQ', 'AAS'],
      ['AQ = CQ', CPCT],
    ],
  },
]

export const theorem8: Proof[] = [
  {
    given: 'In ∆ABC, P, Q and R are the midpoints of AB, AC and BC.',
    prove: 'AR, BQ and CP pass through one point M, and AM : MR = BM : MQ = CM : MP = 2 : 1.',
    construction: 'Let CP and BQ meet at M. Let X and Y be the midpoints of BM and CM.',
    rows: [
      [r`PQ ∥ BC and $PQ = \frac{1}{2}BC$`, `${MPT} in ∆ABC`],
      [r`XY ∥ BC and $XY = \frac{1}{2}BC$`, `${MPT} in ∆MBC`],
      ['PQ ∥ XY and PQ = XY', 'Both are parallel to BC and half as long'],
      ['∠MPQ = ∠MYX and ∠MQP = ∠MXY', `${ALT} PQ ∥ XY`],
      ['∆MPQ ≅ ∆MYX', 'ASA'],
      ['MP = MY = YC and MQ = MX = XB', 'CPCT; X and Y are midpoints'],
      ['CM : MP = 2 : 1 and BM : MQ = 2 : 1', 'CM = CY + YM and BM = BX + XM'],
      ['Let AR and BQ meet at N. Then BN : NQ = 2 : 1 and AN : NR = 2 : 1', 'The same argument for the medians AR and BQ'],
      ['N = M', 'Only one point divides BQ in the ratio 2 : 1 from B'],
    ],
  },
]

export const theorem9: Proof[] = [
  {
    given: 'P, Q, R and S are the midpoints of the sides AB, BC, CD and DA of a quadrilateral ABCD.',
    prove: 'PQRS is a parallelogram.',
    construction: 'Draw the diagonals AC and BD.',
    rows: [
      ['PQ ∥ AC', `${MPT} in ∆ABC`],
      ['SR ∥ AC', `${MPT} in ∆ADC`],
      ['PQ ∥ SR', 'Both are parallel to AC'],
      ['QR ∥ BD and PS ∥ BD', `${MPT} in ∆BCD and ∆BAD`],
      ['QR ∥ PS', 'Both are parallel to BD'],
    ],
  },
]

/* ---------- Exercise Set 12.2 ---------- */

export const equalDiagonals: Proof[] = [
  {
    given: 'ABCD is a parallelogram with AC = BD (part iii).',
    prove: 'ABCD is a rectangle.',
    rows: [
      ['AB = DC', 'Opposite sides of a parallelogram'],
      ['BC = CB', COMMON],
      ['AC = DB', 'Given'],
      ['∆ABC ≅ ∆DCB', 'SSS'],
      ['∠ABC = ∠DCB', CPCT],
      ['∠ABC + ∠DCB = 180°, so both are 90°', 'Interior angles, AB ∥ DC'],
      ['All angles are 90°', 'Opposite angles of a parallelogram are equal'],
    ],
  },
]

export const bisector: Proof[] = [
  {
    given: 'ABCD is a parallelogram, and ∠BAC = ∠DAC.',
    prove: 'AC bisects ∠C, and ABCD is a rhombus.',
    rows: [
      ['∠DCA = ∠BAC', `${ALT} AB ∥ DC`],
      ['∠BCA = ∠DAC', `${ALT} AD ∥ BC`],
      ['∠DCA = ∠BCA, so AC bisects ∠C', '∠BAC = ∠DAC (given)'],
      ['∠BAC = ∠BCA', 'Both are equal to ∠DAC'],
      ['BC = AB', 'Sides opposite equal angles of ∆ABC'],
      ['AB = BC = CD = DA', 'Opposite sides of a parallelogram are equal'],
    ],
  },
]

export const rhombusTests: Proof[] = [
  {
    given: '(i) AC bisects ∠A and ∠C, and BD bisects ∠B and ∠D.',
    prove: 'ABCD is a rhombus.',
    rows: [
      ['∠BAC = ∠DAC and ∠BCA = ∠DCA', 'AC bisects ∠A and ∠C'],
      ['AC = AC', COMMON],
      ['∆ABC ≅ ∆ADC', 'ASA'],
      ['AB = AD and CB = CD', CPCT],
      ['BA = BC and DA = DC', 'The same argument with the diagonal BD'],
      ['AB = BC = CD = DA', 'From the two lines above'],
    ],
  },
  {
    given: '(ii) AC and BD meet at E, with EA = EC, EB = ED and ∠AEB = 90°.',
    prove: 'ABCD is a rhombus.',
    rows: [
      ['ABCD is a parallelogram', 'Theorem 4'],
      ['EA = EC, EB = EB, ∠AEB = ∠CEB = 90°', 'Given; common side'],
      ['∆AEB ≅ ∆CEB', 'SAS'],
      ['AB = CB', CPCT],
      ['AB = BC = CD = DA', 'Opposite sides of a parallelogram are equal'],
    ],
  },
]

export const bisectorRectangle: Proof[] = [
  {
    given: 'ABCD is a parallelogram with AB ≠ BC. The angle bisectors from A, B meet at P; from B, C at Q; from C, D at R; from D, A at S.',
    prove: 'PQRS is a rectangle.',
    rows: [
      ['∠A + ∠B = 180°', 'Interior angles, AD ∥ BC'],
      [r`∠PAB + ∠PBA = $\frac{1}{2}$(∠A + ∠B) = 90°`, 'AP and BP are bisectors'],
      ['∠APB = 90°', 'Angle sum of ∆APB'],
      ['The bisectors from B and C, from C and D, and from D and A also meet at 90°', 'The same argument at the other sides'],
      ['All four angles of PQRS are 90°', 'They are these angles, or vertically opposite to them'],
      ['P, Q, R and S are four different points', 'The bisectors from A and C are parallel, and they are different lines because AB ≠ BC. The same holds for B and D'],
    ],
  },
]

/* ---------- Exercise Set 12.3 ---------- */

export const fourTriangles: Proof[] = [
  {
    given: 'P, Q and R are the midpoints of AB, AC and BC.',
    prove: '∆PQR ≅ ∆QPA ≅ ∆RBP ≅ ∆CRQ',
    rows: [
      [r`$PQ = \frac{1}{2}BC = BR = RC$`, `${MPT}; R is the midpoint of BC`],
      [r`$QR = \frac{1}{2}AB = AP = PB$`, `${MPT}; P is the midpoint of AB`],
      [r`$PR = \frac{1}{2}AC = AQ = QC$`, `${MPT}; Q is the midpoint of AC`],
      ['∆PQR ≅ ∆QPA', 'SSS: PQ = QP, QR = PA, RP = AQ'],
      ['∆PQR ≅ ∆RBP', 'SSS: PQ = RB, QR = BP, RP = PR'],
      ['∆PQR ≅ ∆CRQ', 'SSS: PQ = CR, QR = RQ, RP = QC'],
    ],
  },
]

export const mnBisects: Proof[] = [
  {
    given: 'M and N are the midpoints of AB and AC. D is a point on BC. MN meets AD at E.',
    prove: 'AE = ED',
    rows: [
      ['MN ∥ BC', `${MPT} in ∆ABC`],
      ['ME ∥ BD', 'ME lies on MN, and BD lies on BC'],
      ['E is the midpoint of AD, so AE = ED', 'Theorem 7 in ∆ABD: M is the midpoint of AB'],
    ],
  },
]

export const ghParallel: Proof[] = [
  {
    given: 'AB ∥ DC and AB ≠ CD. G and H are the midpoints of AC and BD.',
    prove: 'GH ∥ AB',
    construction: 'Let E be the midpoint of AD. Draw EH and EG.',
    rows: [
      ['EH ∥ AB', `${MPT} in ∆DAB`],
      ['EG ∥ DC', `${MPT} in ∆ADC`],
      ['EG ∥ AB', 'DC ∥ AB'],
      ['E, H and G lie on one line', 'Only one line through E is parallel to AB'],
      ['GH ∥ AB', 'GH lies on this line; G ≠ H because EH = ½AB ≠ ½CD = EG'],
    ],
  },
]

export const midSegments: Proof[] = [
  {
    given: 'P, Q, R and S are the midpoints of AB, BC, CD and DA.',
    prove: '(i) PR and QS bisect each other. (ii) PR ⊥ QS if and only if AC = BD.',
    rows: [
      ['PQRS is a parallelogram', 'Theorem 9'],
      ['PR and QS bisect each other. This is (i).', 'Diagonals of a parallelogram'],
      [r`$PQ = \frac{1}{2}AC$ and $QR = \frac{1}{2}BD$`, MPT],
      ['If AC = BD, then PQ = QR, so PQRS is a rhombus and PR ⊥ QS', 'The diagonals of a rhombus are perpendicular'],
      ['If PR ⊥ QS, then PQRS is a rhombus', 'Its diagonals bisect each other at right angles'],
      ['So PQ = QR, and AC = BD', 'From the lengths above'],
    ],
  },
]

export const varignonCopy: Proof[] = [
  {
    given: '(ii) ∆SA′P ≅ ∆SAP; P, Q, R are the midpoints of A′B′, B′C′, C′D′ by construction.',
    prove: 'A′B′C′D′ ≅ ABCD, and S is the midpoint of A′D′.',
    rows: [
      ['PB′ = PA′ = PA = PB', 'Construction; P is the midpoint of AB'],
      ['∠QPB′ = 180° − ∠SPQ − ∠A′PS = 180° − ∠SPQ − ∠APS = ∠QPB', 'A′PB′ and APB are straight lines'],
      ['∆PB′Q ≅ ∆PBQ', 'SAS: PB′ = PB, PQ common'],
      ['∆QC′R ≅ ∆QCR and ∆RD′S ≅ ∆RDS', 'The same argument at Q and at R'],
      ['∠D′SR + ∠RSP + ∠PSA′ = ∠DSR + ∠RSP + ∠PSA = 180°', 'CPCT; DSA is a straight line'],
      ['D′, S, A′ lie on one line, and SD′ = SD = SA = SA′', CPCT],
      ['A′B′C′D′ ≅ ABCD', 'Both consist of PQRS and four congruent triangles in the same positions'],
    ],
  },
  {
    given: '(iii) PQRS is the Varignon parallelogram of ABCD.',
    prove: 'PQRS is a square if and only if AC = BD and AC ⊥ BD.',
    rows: [
      [r`PQ ∥ AC, $PQ = \frac{1}{2}AC$, QR ∥ BD, $QR = \frac{1}{2}BD$`, MPT],
      ['If PQRS is a square: PQ = QR and PQ ⊥ QR', 'Properties of a square'],
      ['So AC = BD and AC ⊥ BD', 'The diagonals are parallel to PQ and QR and twice as long'],
      ['If AC = BD and AC ⊥ BD: PQ = QR and PQ ⊥ QR', 'The same relations, used backwards'],
      ['PQRS is a square', 'A parallelogram with equal adjacent sides and a right angle'],
    ],
  },
]

/* ---------- End-of-Chapter Exercises ---------- */

export const crossedSum: Proof[] = [
  {
    given: 'The sides AB and CD of ABCD cross at E.',
    prove: '∠A + ∠B + ∠C + ∠D < 360°',
    rows: [
      ['∠A + ∠D = 180° − ∠AED', 'Angle sum of ∆ADE'],
      ['∠B + ∠C = 180° − ∠BEC', 'Angle sum of ∆BCE'],
      ['∠AED = ∠BEC', VOPP],
      ['∠A + ∠B + ∠C + ∠D = 360° − 2∠AED', 'Add the first two lines'],
      ['The sum is less than 360°', '∠AED > 0°'],
    ],
  },
]

export const apcq: Proof[] = [
  {
    given: 'ABCD is a parallelogram. P and Q lie on BD with DP = BQ.',
    prove: 'APCQ is a parallelogram.',
    construction: 'Draw AC. Let it meet BD at O.',
    rows: [
      ['OA = OC and OB = OD', 'Diagonals of a parallelogram'],
      ['OD − DP = OB − BQ', 'OD = OB and DP = BQ'],
      ['OP = OQ', 'From the line above'],
      ['APCQ is a parallelogram', 'Theorem 4: AC and PQ bisect each other at O'],
    ],
  },
]

export const crease: Proof[] = [
  {
    given: '∆ABC with ∠B = 90°. The crease, made by folding A onto B, meets AB at P and AC at Q.',
    prove: 'P is the midpoint of AB, and Q is the midpoint of AC.',
    rows: [
      ['PA = PB and ∠APQ = ∠BPQ', 'The fold puts PA exactly on PB'],
      ['P is the midpoint of AB, and ∠APQ = 90°', '∠APQ + ∠BPQ = 180°'],
      ['PQ ∥ BC', '∠APQ = ∠ABC = 90°: equal corresponding angles'],
      ['Q is the midpoint of AC', 'Theorem 7'],
    ],
  },
]

export const sallows: Proof[] = [
  {
    given: '(i) The medians AP, BQ and CR of ∆ABC meet at M. ∆MPB is turned by 180° about P; M goes to M′.',
    prove: 'The two pieces form a triangle with sides AM, BM, CM, and the three assembled triangles are congruent.',
    rows: [
      ['B goes to C, and PM′ = PM', 'P is the midpoint of BC; half turn about P'],
      ['M, P and M′ lie on one line', 'A half turn sends M to the opposite side of P'],
      ['The pieces form ∆CMM′ with sides CM, CM′ = BM, MM′ = 2PM', 'They share the side PC'],
      ['2PM = AM', 'Centroid Theorem'],
      ['The pieces at Q and at R also give triangles with sides AM, BM, CM', 'The same argument at Q and at R'],
      ['The three triangles are congruent', 'SSS'],
    ],
  },
  {
    given: '(ii) The same cutting is done with each of the three triangles from part (i).',
    prove: r`Each of the 9 new triangles has sides $\frac{1}{3}AB$, $\frac{1}{3}BC$ and $\frac{1}{3}CA$.`,
    rows: [
      [r`CP is a median of ∆CMM′, and $CP = \frac{1}{2}BC$`, 'P is the midpoint of MM′ and of BC'],
      [r`The triangles made at Q and R have medians $\frac{1}{2}CA$ and $\frac{1}{2}AB$. These belong to three different sides`, 'In the three triangles the doubled side is AM, BM and CM in turn'],
      [r`Each of the three triangles has the medians $\frac{1}{2}AB$, $\frac{1}{2}BC$ and $\frac{1}{2}CA$`, 'The three triangles are congruent'],
      [r`The new sides are $\frac{2}{3}$ of these medians: $\frac{1}{3}AB$, $\frac{1}{3}BC$, $\frac{1}{3}CA$`, 'Part (i)'],
    ],
  },
  {
    given: '(iii) AP is a median of ∆ABC, and R is the midpoint of AB. ∆BRP is turned by 180° about R; P goes to P′.',
    prove: 'The pieces form two congruent triangles.',
    rows: [
      ['B goes to A, and P, R, P′ lie on one line', 'R is the midpoint of AB; half turn about R'],
      ['∆ARP and the turned piece form ∆APP′', 'They share the side AR'],
      ['AP′ = BP = PC', 'Half turn; P is the midpoint of BC'],
      ['AP′ ∥ BP, so ∠P′AP = ∠CPA', 'Half turn; alternate angles'],
      ['∆P′AP ≅ ∆CPA', 'SAS: AP′ = PC, AP common'],
    ],
  },
]

export const trapezium: Proof[] = [
  {
    given: '(i) AB ∥ DC, E is the midpoint of AD, and EF ∥ AB with F on BC.',
    prove: r`F is the midpoint of BC, and $EF = \frac{1}{2}(AB + CD)$.`,
    construction: 'Draw BD. Let it meet EF at M.',
    rows: [
      ['M is the midpoint of BD', 'Theorem 7 in ∆DAB: EM ∥ AB'],
      ['MF ∥ DC', 'EF ∥ AB and AB ∥ DC'],
      ['F is the midpoint of BC', 'Theorem 7 in ∆BCD'],
      [r`$EM = \frac{1}{2}AB$ and $MF = \frac{1}{2}CD$`, MPT],
      [r`$EF = EM + MF = \frac{1}{2}(AB + CD)$`, 'M lies on EF'],
    ],
  },
  {
    given: '(ii) AB ∥ DC; E and F are the midpoints of AD and BC.',
    prove: 'EF ∥ AB',
    construction: 'Draw the line through E parallel to AB. Let it meet BC at F′.',
    rows: [
      ['F′ is the midpoint of BC', 'Part (i)'],
      ['F′ = F', 'BC has only one midpoint'],
      ['EF ∥ AB', 'EF is the line that we drew'],
    ],
  },
]

export const throughO: Proof[] = [
  {
    given: 'The diagonals of the parallelogram ABCD meet at O. A line through O meets AB at P and CD at Q.',
    prove: 'OP = OQ',
    rows: [
      ['OA = OC', 'Diagonals of a parallelogram'],
      ['∠OAP = ∠OCQ', `${ALT} AB ∥ DC`],
      ['∠AOP = ∠COQ', VOPP],
      ['∆OAP ≅ ∆OCQ', 'ASA'],
      ['OP = OQ', CPCT],
    ],
  },
]

export const ratio: Proof[] = [
  {
    given: r`(iv) PQ ∥ BC, and $\frac{AP}{PB} = \frac{m}{n}$ with whole numbers m and n.`,
    prove: r`$\frac{AQ}{QC} = \frac{m}{n}$`,
    construction: 'Divide AP into m equal parts and PB into n equal parts. Draw lines parallel to BC through all the dividing points.',
    rows: [
      ['All the parts of AB have the same length', r`$\frac{AP}{m} = \frac{PB}{n}$`],
      ['The first two parts on AC are equal', 'Theorem 7: the first line passes through the midpoint of the first two parts'],
      ['Any two neighbouring parts on AC are equal', 'Question 7 (i), in the trapezium between three neighbouring lines'],
      ['All the parts on AC are equal', 'Each is equal to the next one'],
      ['AQ has m of these parts, and QC has n', 'The line through P is the line PQ'],
      [r`$\frac{AQ}{QC} = \frac{m}{n} = \frac{AP}{PB}$`, 'From the line above'],
    ],
  },
]

export const trisect: Proof[] = [
  {
    given: 'ABCD is a parallelogram. M and N are the midpoints of AB and CD. DM and BN meet AC at E and F.',
    prove: 'AE = EF = FC',
    rows: [
      ['MB ∥ DN and MB = DN', 'Halves of the equal and parallel sides AB and DC'],
      ['MBND is a parallelogram, so DM ∥ BN', 'Theorem 5'],
      ['E is the midpoint of AF, so AE = EF', 'Theorem 7 in ∆ABF: M is the midpoint of AB, ME ∥ BF'],
      ['F is the midpoint of CE, so EF = FC', 'Theorem 7 in ∆CDE: N is the midpoint of CD, NF ∥ DE'],
      ['AE = EF = FC', 'From the two lines above'],
    ],
  },
]

export const varignonAlways: Proof[] = [
  {
    given: 'A, B, C, D are any four points, no three collinear, in a plane or not. P, Q, R, S are the midpoints of AB, BC, CD, DA, and AC is not parallel to BD.',
    prove: 'PQRS is a (planar) parallelogram.',
    rows: [
      [r`PQ ∥ AC and $PQ = \frac{1}{2}AC$`, `${MPT} in the plane of ∆ABC`],
      [r`SR ∥ AC and $SR = \frac{1}{2}AC$`, `${MPT} in the plane of ∆ADC`],
      ['PQ ∥ SR and PQ = SR', 'Both are parallel to AC and half as long'],
      ['P, Q, R and S lie in one plane', 'Two parallel lines lie in one plane'],
      ['QR ∥ BD, so QR is not parallel to PQ', `${MPT} in ∆BCD; AC is not parallel to BD`],
      ['QR ∥ PS, since both are parallel to BD', `${MPT} in ∆BCD and ∆BAD`],
      ['PQRS is a parallelogram', 'Both pairs of opposite sides are parallel'],
    ],
  },
]

export const midpointAgain: Proof[] = [
  {
    given: '(i) P and Q are the midpoints of AB and AC.',
    prove: r`PQ ∥ BC and $PQ = \frac{1}{2}BC$`,
    construction: 'Extend PQ to S so that QS = PQ. Join CS.',
    rows: [
      ['AQ = CQ, PQ = SQ', 'Midpoint; construction'],
      ['∠AQP = ∠CQS', VOPP],
      ['∆APQ ≅ ∆CSQ', 'SAS'],
      ['CS = AP = PB', 'CPCT; P is the midpoint of AB'],
      ['∠PAQ = ∠SCQ, so CS ∥ AB', 'CPCT; equal alternate angles'],
      ['PBCS is a parallelogram', 'Theorem 5'],
      [r`PQ ∥ BC and $PQ = \frac{1}{2}PS = \frac{1}{2}BC$`, 'Opposite sides of a parallelogram'],
    ],
  },
  {
    given: '(ii) P is the midpoint of AB, and PQ ∥ BC with Q on AC.',
    prove: 'AQ = CQ',
    construction: 'Extend PQ to S so that PS = BC. Join CS.',
    rows: [
      ['PS ∥ BC and PS = BC, so PBCS is a parallelogram', 'Theorem 5'],
      ['CS = PB = AP and CS ∥ AB', 'Opposite sides; P is the midpoint of AB'],
      ['∠PAQ = ∠SCQ and ∠APQ = ∠CSQ', `${ALT} AB ∥ CS`],
      ['∆APQ ≅ ∆CSQ', 'ASA'],
      ['AQ = CQ', CPCT],
    ],
  },
]

export const strongConverses: Proof[] = [
  {
    given: 'The diagonals of ABCD are equal, perpendicular, and bisect each other.',
    prove: 'ABCD is a square.',
    rows: [
      ['ABCD is a parallelogram', 'Theorem 4'],
      ['ABCD is a rectangle', 'Its diagonals are equal: Exercise Set 12.2, Question 1 (iii)'],
      ['ABCD is a rhombus', 'Its diagonals bisect each other at right angles: Question 3 (ii)'],
      ['ABCD is a square', 'It has four right angles and four equal sides'],
    ],
  },
]

export const nonPlanar: Proof[] = [
  {
    given: 'A, B, C and D do not lie in one plane.',
    prove: '∠ABC + ∠BCD + ∠CDA + ∠DAB < 360°',
    construction: 'Draw AC. Turn ∆ADC about AC until it lies in the plane of ∆ABC, on the other side of AC. Let D go to D₁.',
    rows: [
      ['AD₁ = AD, CD₁ = CD and ∠CAD₁ = ∠CAD', '∆AD₁C is ∆ADC in a new position'],
      ['BD < BD₁', 'Turning D away from B makes the distance larger; it is largest in the flat position on the other side of AC'],
      ['∠DAB < ∠BAC + ∠CAD', '∆ABD and the flat position have equal sides AB and AD, and a shorter third side is opposite a smaller angle (if the sum is 180° or more, the claim is clear)'],
      ['∠BCD < ∠BCA + ∠ACD', 'The same argument at C'],
      ['∠ABC + ∠BAC + ∠BCA = 180° and ∠CDA + ∠CAD + ∠ACD = 180°', 'Angle sums of ∆ABC and ∆ADC'],
      ['∠ABC + ∠BCD + ∠CDA + ∠DAB < 360°', 'Add, and use the two inequalities'],
    ],
  },
]

export const slides: Proof[] = [
  {
    given: '(i) SOME and S′O′M′E′ are congruent copies. E, O = E′ and O′ lie on one line in this order, and both copies lie the same way round.',
    prove: 'One slide along EO moves S, O, M, E to S′, O′, M′, E′.',
    rows: [
      ['EO = E′O′ = OO′', 'Congruent copies; E′ = O'],
      ['ES = E′S′ and ∠SEO = ∠S′E′O′', 'Congruent copies'],
      ['ES ∥ E′S′', 'Equal corresponding angles for the line EO′'],
      ['EE′S′S is a parallelogram', 'Theorem 5'],
      ['EE′M′M is a parallelogram', 'The same argument with M'],
      ['SS′O′O and MM′O′O are parallelograms', 'SS′ and MM′ are equal and parallel to EE′, and EE′ is equal to OO′ on the same line: Theorem 5'],
      ['SS′, OO′, MM′ and EE′ are equal and have the same direction', 'Opposite sides of the parallelograms'],
    ],
  },
]

export const diagonalCount: Proof[] = [
  {
    given: 'A polygon with n sides, n ≥ 3.',
    prove: r`It has $\frac{n(n-3)}{2}$ diagonals.`,
    rows: [
      ['A diagonal from a vertex V goes to any vertex except V and its 2 neighbours', 'Definition of a diagonal'],
      ['So n − 3 diagonals start at V', 'n vertices, minus 3'],
      ['All n vertices together give n(n − 3) ends of diagonals', 'The same count at every vertex'],
      [r`There are $\frac{n(n-3)}{2}$ diagonals`, 'Each diagonal has exactly 2 ends'],
    ],
  },
]

export const angleSum: Proof[] = [
  {
    given: 'A polygon with n sides that do not cross, convex or not.',
    prove: 'The sum of its internal angles is (n − 2) × 180°.',
    rows: [
      ['True for n = 3', 'Angle sum of a triangle'],
      ['For n > 3 there is a diagonal that lies inside', 'Shown in the steps above'],
      ['It cuts the n-gon into a p-gon and a q-gon with p + q = n + 2, both with fewer than n sides', 'The diagonal is a side of both parts'],
      ['The angle sum of the n-gon is the sum for the two parts', 'The diagonal only splits two of the angles'],
      ['If the formula is true for fewer sides, the sum is (p − 2) × 180° + (q − 2) × 180° = (n − 2) × 180°', 'p + q − 4 = n − 2'],
      ['So it is true for n = 4, then for n = 5, then for n = 6, and so on', 'Each case follows from the smaller ones'],
    ],
  },
]

export const halfAndParallel: Proof[] = [
  {
    given: r`(i) P lies on AB and Q on AC, PQ ∥ BC and $PQ = \frac{1}{2}BC$.`,
    prove: 'P and Q are the midpoints of AB and AC.',
    construction: 'Extend PQ to S so that PS = BC. Join CS.',
    rows: [
      ['PBCS is a parallelogram', 'Theorem 5: PS ∥ BC and PS = BC'],
      ['CS = PB and CS ∥ AB', 'Opposite sides of a parallelogram'],
      [r`$PQ = \frac{1}{2}PS$, so PQ = SQ`, r`$PQ = \frac{1}{2}BC$ and PS = BC`],
      ['∠APQ = ∠CSQ', `${ALT} AB ∥ CS`],
      ['∠AQP = ∠CQS', VOPP],
      ['∆APQ ≅ ∆CSQ', 'ASA'],
      ['AQ = CQ and AP = CS = PB', CPCT],
    ],
  },
]

export const tilingProof: Proof[] = [
  {
    given: 'Any 4-gon SOME, convex or not, named so that the diagonal EO lies inside it. Write u for the slide from E to O, and v for the slide from S to M.',
    prove: 'The copies of SOME moved by slides u and v (any number of times, in both directions), together with the half turn of SOME about the midpoint of OM moved in the same way, cover the plane without gaps or overlaps.',
    construction: 'Draw the line e through E and O, the line s through S parallel to e, and the line m through M parallel to e.',
    rows: [
      ['S and M lie on opposite sides of e', 'EO lies inside SOME'],
      ['∆ESO and the triangle with corners S, S + u, O form a parallelogram', 'ES and the segment from O to S + u are equal and parallel (slide by u)'],
      ['This parallelogram, moved by u again and again, fills the strip between s and e', 'Each copy shares a whole side with the next one'],
      ['∆EOM and the triangle M, M + u, O fill the strip between e and m in the same way', 'The same argument on the other side of e'],
      ['So these four kinds of triangles fill the wide strip between s and m exactly once', 'The two strips meet only along e'],
      ['The slide v moves the line s to the line m', 'v goes from S to M, and s ∥ m'],
      ['The wide strip, moved by v again and again, fills the plane exactly once', 'The strips meet only along their edges'],
      ['∆ESO and ∆EOM together are SOME', 'They share EO'],
      ['The triangles M, M + u, O and S, S + u, O moved by v share the side from M to M + u', 'S + v = M'],
      ['Together they are SOME turned by 180° about the midpoint of OM', 'This half turn sends O, M, E, S to M, O, M + u, O + v'],
      ['So the slid copies of SOME and of the turned SOME cover the plane exactly once', 'They consist of the triangles that fill the plane'],
    ],
  },
  {
    given: 'The tiling above.',
    prove: 'Methods 1, 2 and 3 place exactly these copies.',
    rows: [
      ['Method 3: the slides along the diagonals are u and v, and the gaps are the turned copies', 'By the first proof'],
      ['Method 1: the half turn about the midpoint of OM is the turned copy T', 'Definition of T'],
      ['The half turns about the midpoints of ME, SO and ES give T moved by −u, by −v, and by −u and −v', 'T sends O to M. These half turns send O to M − u, to S = M − v, and to S − u = M − u − v'],
      ['So turning about midpoints again and again gives all these copies and no others', 'Two half turns make a slide by u, by v, or by both'],
      ['Method 2: the Varignon parallelogram of SOME has sides ½u and ½v, and so has that of T', 'Midpoint Theorem'],
      ['The centre of T is the centre of SOME moved by ½u + ½v', 'The centre is the average of the four corners'],
      ['So all the Varignon parallelograms are cells of one grid, and they fill every second cell as on a chessboard', 'The other copies are moved by whole steps u and v'],
    ],
  },
]
