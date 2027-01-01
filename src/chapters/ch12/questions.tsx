import { build, choice, parts, text, yesNo } from '../../components/parts'
import { numIs } from '../../lib/checkers'
import { parseNum } from '../../lib/math'
import { ids } from './ids'
import * as S from './solutionData'

const num = (v: number) => numIs(v)
const TF = ['True', 'False']
const KINDS = ['Convex', 'Non-convex', 'Self-intersecting']

const fourthSide = (raw: string) => {
  const n = parseNum(raw)
  if (isNaN(n)) return { ok: false, msg: 'Type a number.' }
  return n > 4 && n < 18 ? { ok: true } : { ok: false, msg: n <= 4 ? `With ${n}, the side 11 is not shorter than the other three together.` : `${n} is not shorter than 2 + 5 + 11.` }
}

export const ex121 = build(S.ex121, ids.ex121, [
  [
    parts(
      choice('(i) The sides adjacent to AB are', ['BC and DA', 'BC and CD', 'CD only'], 0, 'Which sides share an endpoint with AB?'),
      choice('The side opposite to AB is', ['BC', 'CD', 'DA'], 1, 'It has no common endpoint with AB.'),
      choice('(ii) The angle opposite to ∠A is', ['∠B', '∠C', '∠D'], 1, 'Its vertex is not joined to A by a side.'),
      choice('(iii) Two sides of a quadrilateral are opposite if', ['they are parallel', 'they have no common endpoint', 'they are equal'], 1, 'The definition must work for every quadrilateral, not only for parallelograms.'),
    ),
    ['Draw ABCD and mark AB in colour.'],
  ],
  [
    parts(
      choice('B and D are on **opposite** sides of the line AC. The internal angle at A is', ['∠BAC + ∠CAD', '∠BAC − ∠CAD', 'always less than 180°'], 0, 'The diagonal AC cuts the internal angle into two parts.'),
      choice('B and D are on the **same** side of the line AC. The internal angle at A is', ['∠BAD, which is less than 180°', '360° − ∠BAD', '∠BAC + ∠CAD'], 0, 'Draw a dart with the dent at D, and look at the angle at A.'),
    ),
    ['Draw the diagonal from A to the opposite vertex C.'],
  ],
  [
    parts(yesNo('AB ∥ DC. Can ABCD be non-convex?', false, 'For a dent, one vertex must lie inside the triangle of the others. Can it, if AB ∥ DC?'), yesNo('AB = CD. Can ABCD be non-convex?', true, 'Try a long thin triangle ABC with D inside it, close to C.'), yesNo('∠A = ∠C. Can ABCD be non-convex?', true, 'Think of a dart that is symmetric about BD.')),
    ['Try to draw a dart with each property.'],
  ],
  [
    parts(
      choice('D is inside ∆ABC:', KINDS, 1, 'Use the region explorer in the lesson.'),
      choice('D is across the side AC:', KINDS, 0, 'B and D are on opposite sides of AC. Do the diagonals cross?'),
      choice('D is across the side AB:', KINDS, 2, 'Draw CD. Which side does it cross?'),
      choice('D is across the side BC:', KINDS, 2, 'Draw DA. Which side does it cross?'),
      choice('D is in a region that touches the triangle only at a vertex:', KINDS, 1, 'Which point is now inside the triangle of the other three?'),
    ),
    ['The sides are AB, BC, CD and DA. Draw the last two for each position of D.'],
  ],
  [parts(yesNo('Can a quadrilateral be both self-intersecting and non-planar?', false, 'If AB and CD cross, how many planes contain both lines?'), choice('The reason is:', ['Two lines that meet lie in one plane', 'All quadrilaterals are planar', 'A crossing makes a triangle'], 0, 'Think of two crossing sticks lying on a table.')), ['Suppose AB and CD cross at a point E.']],
])

export const ex122 = build(S.ex122, ids.ex122, [
  [parts(choice('(i)', TF, 0, 'In (i), adjacent angles of a parallelogram add up to 180°.'), choice('(ii)', TF, 1, 'In (ii): do the diagonals of a rhombus with angles 60° and 120° cross at right angles?'), choice('(iii)', TF, 0, 'In (iii), compare ∆ABC and ∆DCB.')), ['Look for a counterexample first.']],
  [
    parts(
      choice('∠DCA = ∠BAC, because', ['they are vertically opposite', 'they are alternate angles and AB ∥ DC', 'AC bisects ∠A'], 1, 'AC is a transversal of the parallel lines AB and DC.'),
      choice('In ∆ABC we get ∠BAC = ∠BCA. So', ['AB = BC', 'AB = AC', 'AC = BC'], 0, 'Which sides are opposite to these two angles?'),
      choice('A parallelogram with AB = BC is', ['a rectangle', 'a rhombus', 'not possible'], 1, 'Its opposite sides are equal too.'),
    ),
    ['Mark the two equal angles at A. Use parallel lines to find equal angles at C.'],
  ],
  [
    parts(yesNo('(i) Must it be a rhombus?', true, 'In (i), AC makes two triangles that are congruent by ASA.'), yesNo('(ii) Must it be a rhombus?', true, 'In (ii), it is a parallelogram by Theorem 4. Compare two neighbouring small triangles.'), yesNo('(iii) Must it be a rectangle?', false, 'In (iii), think of an isosceles trapezium.'), choice('Which extra condition repairs (iii)?', ['The diagonals are perpendicular', 'The diagonals bisect each other', 'Two sides are parallel'], 1, 'The condition must make ABCD a parallelogram.')),
    ['Try to draw a quadrilateral that has the property, but is not the named shape.'],
  ],
  [
    parts(
      text('∠A + ∠B = 180°. What do half of ∠A and half of ∠B add up to, in degrees?', num(90)),
      text('So what is ∠APB, in degrees?', num(90)),
      choice('What happens if AB = BC?', ['PQRS is a square', 'P, Q, R and S are all the same point', 'PQRS is a rhombus'], 1, 'In a rhombus the angle bisectors are the diagonals.'),
    ),
    ['Look at ∆ABP. Two of its angles are half of ∠A and half of ∠B.'],
  ],
])

export const ex123 = build(S.ex123, ids.ex123, [
  [
    parts(
      choice('Which test shows ∆PQR ≅ ∆QPA?', ['SSS', 'ASA', 'RHS'], 0, 'The Midpoint Theorem gives all the side lengths.'),
      choice('The two other triangles congruent to ∆PQR are', ['∆RBP and ∆CRQ', '∆ABC and ∆PBR', '∆ABR and ∆ARC'], 0, 'Look at the corners at B and C, and match equal sides.'),
      choice('(ii) The side of ∆ABC through P is', ['parallel to PQ', 'parallel to QR', 'perpendicular to QR'], 1, 'AB passes through P. Which side of ∆PQR joins the other two midpoints?'),
    ),
    ['PQ = BC/2. Write down QR and PR in the same way.'],
  ],
  [parts(choice('In which triangle do we use the converse of the Midpoint Theorem?', ['∆ABD', '∆AMN', '∆BMD'], 0, 'We want to bisect AD, and we know a midpoint on AB.'), choice('In that triangle we know: M is the midpoint of AB, and', ['MN ∥ BD', 'MN = BD', 'AD ⊥ BC'], 0, 'MN ∥ BC by the Midpoint Theorem, and D lies on BC.')), ['MN is parallel to BC. Why?']],
  [
    parts(
      choice('Let E be the midpoint of AD. In ∆DAB, EH is parallel to', ['AB', 'BD', 'BC'], 0, 'E and H are midpoints of DA and DB.'),
      choice('In ∆ADC, EG is parallel to', ['AC', 'DC', 'BC'], 1, 'E and G are midpoints of AD and AC.'),
      choice('Why did we assume AB ≠ CD?', ['Otherwise G and H are the same point', 'Otherwise AB is not parallel to DC', 'Otherwise the diagonals do not meet'], 0, 'If AB = CD and AB ∥ DC, then ABCD is a parallelogram.'),
    ),
    ['Use the midpoint E of AD as a helper.'],
  ],
  [
    parts(
      choice('(i) PR and QS bisect each other, because they are the diagonals of', ['a rhombus', 'the parallelogram PQRS', 'the quadrilateral ABCD'], 1, 'Use Theorem 9.'),
      choice('(ii) PQ = AC/2 and QR = BD/2. If AC = BD, then PQRS is', ['a rectangle', 'a rhombus', 'always a square'], 1, 'What do we know about PQ and QR?'),
      yesNo('Is the converse true?', true, 'If the diagonals of the parallelogram PQRS are perpendicular, what kind of parallelogram is it?'),
    ),
    ['What does Theorem 9 say about PQRS?'],
  ],
  [
    parts(
      choice('(i) After placing A′, where is B′?', ['On line A′P, with PB′ = A′P', 'Anywhere on line A′P', 'On line A′S'], 0, 'P is the midpoint of AB.'),
      choice('(ii) ∆PB′Q ≅ ∆PBQ by', ['SSS', 'SAS', 'AAS'], 1, 'PB′ = PB, PQ is common, and the angles at P are equal.'),
      choice('(iii) PQRS is a square exactly when the diagonals of ABCD are', ['equal', 'perpendicular', 'equal and perpendicular'], 2, 'The sides of PQRS are parallel to the diagonals and half as long.'),
    ),
    ['Copy the corner triangle SAP first.'],
  ],
])

export const ex124 = build(S.ex124, ids.ex124, [
  [parts(text('Each angle of a regular pentagon, in degrees:', num(108)), choice('Three of them around a point', ['fill 360° exactly', 'leave a gap', 'overlap'], 1, '3 × 108 = ?'), choice('Four of them around a point', ['fill 360° exactly', 'leave a gap', 'overlap'], 2, '4 × 108 = ?')), ['The angles of a pentagon add up to 540°.']],
  [parts(choice('Why do the four angles of DART fit around a point?', ['They are all less than 180°', 'They add up to 360°', 'Two of them are equal'], 1, 'This is true for every quadrilateral, also for a non-convex one.'), choice('In Method 1, each new copy is a neighbour that is', ['moved without turning', 'turned by 90° about a vertex', 'turned by 180° about the midpoint of a side'], 2, 'Look again at how SOME was placed in the lesson.')), ['Choose “Dart” in the tiling lab.']],
])

export const exEnd = build(S.exEnd, ids.end, [
  [parts(choice('Two copies of a triangle, one turned by 180° about the midpoint of a side, make', ['a bigger triangle', 'a parallelogram', 'always a rectangle'], 1, 'Compare the opposite sides of the new figure.'), yesNo('So can every triangle tile the plane?', true, 'Every parallelogram tiles the plane.')), ['Cut out two equal triangles and put them together.']],
  [parts(text('The segment goes across 4 equal spaces. How many spaces from one end is the midpoint?', num(2)), choice('Which theorem justifies this?', ['Theorem 7, the converse of the Midpoint Theorem', 'The Centroid Theorem', 'Theorem 2'], 0, 'We know a midpoint and a parallel line, and we want another midpoint.')), ['Count the ruled lines that the segment crosses.']],
  [parts(choice('∠A + ∠B + ∠C + ∠D is equal to', ['360° − ∠AED', '360° − 2 × ∠AED', '180° − ∠AED'], 1, 'In each of the two triangles, two angles add up to 180° minus the angle at E.'), text('For a sum of 2°, ∠AED must be (in degrees):', num(179))), ['Look at ∆ADE and ∆BCE.']],
  [parts(choice('Let O be the midpoint of BD. Then OP = OQ, because', ['P and Q are midpoints', 'OD = OB and DP = BQ', 'AP = CQ'], 1, 'OP = OD − DP and OQ = OB − BQ.'), choice('So APCQ is a parallelogram by', ['Theorem 2 (equal opposite sides)', 'Theorem 3 (equal opposite angles)', 'Theorem 4 (diagonals bisect each other)'], 2, 'What are AC and PQ in the quadrilateral APCQ?')), ['Draw the other diagonal AC.']],
  [parts(choice('The crease is', ['a median of the triangle', 'the perpendicular bisector of AB', 'the bisector of ∠A'], 1, 'The fold puts A onto B.'), choice('So the crease is parallel to', ['AC', 'BC', 'no side'], 1, 'The angle at B is a right angle.'), choice('It bisects AC by', ['the Midpoint Theorem', 'Theorem 7', 'the Centroid Theorem'], 1, 'We know a midpoint and a parallel line.')), ['Fold a real paper triangle.']],
  [
    parts(
      choice('(i) The three congruent triangles have sides that are', ['half of the sides of ∆ABC', 'two thirds of the medians of ∆ABC', 'equal to the medians of ∆ABC'], 1, 'The sides are AM, BM and CM. How are they related to the medians?'),
      choice('(ii) Each of the 9 triangles has sides', ['AB/2, BC/2, AC/2', 'AB/3, BC/3, AC/3', 'AB/9, BC/9, AC/9'], 1, 'The medians of each new triangle are AB/2, BC/2 and AC/2.'),
      text('(iii) Into how many pieces do AP and a median of ∆APB cut the triangle?', num(3)),
    ),
    ['Turn ∆MPB about P until PB lies on PC.'],
  ],
  [parts(choice('(i) In ∆DAB, EM ∥ AB and E is the midpoint of AD. So M is the midpoint of', ['AB', 'BD', 'BC'], 1, 'Use Theorem 7 in ∆DAB.'), text('If AB = 6 cm and CD = 10 cm, then EF (in cm) =', num(8)), choice('(ii) E, M and F are on one line, because', ['there is only one line through M parallel to AB', 'M is the centroid', 'EF is a diagonal'], 0, 'EM ∥ AB and MF ∥ AB.')), ['Draw the diagonal BD.']],
  [parts(choice('∆OAP ≅ ∆OCQ by', ['ASA', 'SSS', 'RHS'], 0, 'We know OA = OC and two pairs of angles.'), choice('We know OA = OC, because', ['AB = CD', 'the diagonals of a parallelogram bisect each other', 'PQ is parallel to AD'], 1, 'Use Theorem 1 (c).')), ['Look for alternate angles at A and C.']],
  [parts(text('EF, in cm:', num(4)), choice('The ratio of the areas AEFD : EBCF is', ['3 : 5', '3 : 4', '7 : 9', '4 : 5'], 2, 'Area = half × (sum of the parallel sides) × height. The heights are equal.')), ['Use Question 7 to find EF.']],
  [
    parts(
      text('(i) Number of quadrilaterals:', num(3)),
      text('(ii) No point is inside the triangle of the others. Number of convex ones:', num(1)),
      text('And number of self-intersecting ones:', num(2)),
      text('One point is inside the triangle of the others. Number of self-intersecting ones:', num(0)),
    ),
    ['Which vertex is opposite to A? There are three choices.'],
  ],
  [parts(text(r`(i) $QC = k\sqrt{5}$. Find $k$:`, num(2), 'a number or fraction'), text(r`(ii) $QC = k\sqrt{5}$. Find $k$:`, num(1 / 3), 'a number or fraction'), text(r`(iii) $QC = k\sqrt{5}$. Find $k$:`, num(2 / 3), 'a number or fraction'), choice(r`(iv) If $\frac{AP}{PB} = \frac{m}{n}$, then AQ and QC together consist of`, ['$m \\times n$ equal parts', '$m + n$ equal parts', '$m - n$ equal parts'], 1, 'AP gives m parts and PB gives n parts.')), ['Cut AB into equal parts, and draw lines parallel to BC.']],
  [
    parts(
      choice('(i) MBND is a parallelogram, because', ['MB and DN are equal and parallel', 'all its angles are equal', 'its diagonals are equal'], 0, 'M and N are midpoints of two equal and parallel sides.'),
      choice('In ∆ABF, M is the midpoint of AB and ME ∥ BF. So', ['AE = EF', 'AE = ME', 'BF = ME'], 0, 'Use Theorem 7.'),
      text('If AC = 12 cm, then AE (in cm) =', num(4)),
    ),
    ['First show that DM ∥ BN.'],
  ],
  [
    parts(
      yesNo('Is Theorem 9 true for non-convex quadrilaterals?', true, 'Does the proof use that ABCD is convex? Try it in the Varignon lab.'),
      yesNo('Is it true for self-intersecting ones?', true, 'The proof uses only the triangles ABC, ADC, BCD and BAD.'),
      choice('(ii) PQRS becomes a single segment when', ['AB ∥ CD', 'AC ∥ BD', 'AC = BD'], 1, 'The sides of PQRS are parallel to AC and BD.'),
    ),
    ['Use the Varignon lab in Section 12.3.2.'],
  ],
  [parts(yesNo('Must P, Q, R and S be midpoints?', false, 'Take a square and mark a point 1 cm from each corner, going round.'), choice('In a square of side 4 with AP = BQ = CR = DS = 1, the sides of PQRS are', ['all equal', 'not equal', 'parallel to the diagonals'], 0, 'The four corner triangles are congruent.')), ['Try a square first.']],
  [parts(choice('(i) We extend PQ to S so that', ['QS = PQ', 'QS = BC', 'PS = AC'], 0, 'We want ∆APQ ≅ ∆CSQ.'), choice('Then ∆APQ ≅ ∆CSQ by', ['SAS', 'SSS', 'RHS'], 0, 'AQ = CQ, PQ = SQ, and the angles at Q are vertically opposite.'), choice('(ii) For the converse we extend PQ to S so that', ['PS = BC', 'PS = AB', 'QS = AQ'], 0, 'We want PBCS to be a parallelogram at once.')), ['Which equal sides do you already have?']],
  [
    parts(
      choice('If the diagonals are perpendicular, it is a rhombus.', TF, 1, 'Think of a kite.'),
      choice('If the diagonals are equal, it is a rectangle.', TF, 1, 'Think of an isosceles trapezium.'),
      choice('If all angles are equal, it is a rectangle.', TF, 0, 'Each angle is 360° ÷ 4.'),
      choice('If all sides are equal, it is a square.', TF, 1, 'Think of a rhombus.'),
      choice('If the diagonals are equal, perpendicular and bisect each other, it is a square.', TF, 0, 'It is a rectangle and also a rhombus.'),
    ),
    ['For each statement, search for a shape that has the property but is not the named shape.'],
  ],
  [parts(choice('When we fold along AC, the angles at B and D', ['become smaller', 'become larger', 'do not change'], 2, 'They are angles of the two rigid triangles.'), choice('The angles of the quadrilateral at A and C', ['become smaller', 'become larger', 'do not change'], 0, 'B and D come closer to each other.'), yesNo('Is a sum of 2° possible?', true, 'Take two very thin triangles and fold them almost together.')), ['Cut a paper quadrilateral and fold it along a diagonal.']],
  [parts(choice('(i) EE′S′S is a parallelogram, because', ['ES and E′S′ are equal and parallel', 'its diagonals are equal', 'EO = SM'], 0, 'Use the equal parallel sides test.'), choice('So every vertex of SOME moves', ['towards O', 'by the same distance in the same direction', 'along its own side'], 1, 'SS′, OO′ and MM′ are all equal and parallel to EE′.')), ['Compare the angles SEO and S′E′O′.']],
  [parts(yesNo('(ii) Can the fourth side be 100?', false, '100 must be less than 2 + 5 + 11.'), yesNo('Can it be 10?', true, 'Check that each side is shorter than the other three together.'), yesNo('Can it be 1?', false, '11 must be less than 2 + 5 + 1.'), text('Give another possible length, different from 10:', fourthSide), choice('(iii) The rule is:', ['The largest is less than the sum of the other three', 'The two largest are equal', 'The sum of two sides equals the sum of the other two'], 0, 'The straight way is shorter than the way round.')), ['Each side must be shorter than the other three together.']],
  [parts(text('Diagonals of a 5-gon:', num(5)), text('Diagonals of a 6-gon:', num(9)), text('Diagonals of an 8-gon:', num(20)), choice('(ii) The formula for an n-gon is', ['$n(n-3)$', '$\\frac{n(n-3)}{2}$', '$\\frac{n(n-1)}{2}$'], 1, 'Each diagonal has two ends.')), ['How many diagonals start at one vertex?']],
  [parts(text('Sum of the angles of a 5-gon, in degrees:', num(540)), text('Sum for a 6-gon:', num(720)), text('Sum for a 10-gon:', num(1440)), choice('The formula is', ['$n \\times 180^\\circ$', '$(n-2) \\times 180^\\circ$', '$(n-1) \\times 180^\\circ$'], 1, 'Into how many triangles do the diagonals from one vertex cut the n-gon?')), ['Cut the polygon into triangles.']],
  [
    parts(
      yesNo('(i) Do (PRLL) and (HALF) together imply that P and Q are midpoints?', true, 'Extend PQ to S with PS = BC.'),
      choice('(ii) Theorem 7 says:', ['(P MID) and (PRLL) imply (Q MID)', '(P MID) and (Q MID) imply (PRLL)', '(P MID) and (HALF) imply (Q MID)'], 0, 'It starts with a midpoint and a parallel line.'),
      yesNo('(iii) Do (P MID) and (HALF) together imply (Q MID)?', false, 'A circle with centre P can meet AC in two points.'),
    ),
    ['Write down what is given and what is concluded.'],
  ],
  [
    parts(
      choice('What does “no gaps and no overlaps” mean?', ['Every point lies in at least one copy, and no inner point lies in two', 'All copies have the same area', 'The angles at each corner are equal'], 0, 'Think about one point of the plane. In how many copies may it lie?'),
      choice('We cut SOME along the diagonal EO, which lies inside it. Slid copies of ∆ESO and their half turns fill', ['the whole plane', 'the strip between line EO and the parallel line through S', 'a single parallelogram'], 1, 'A triangle and its half turn make a parallelogram with one side on line EO.'),
      choice('Which slide moves the line through S onto the line through M?', ['The slide EO', 'The slide SM', 'No slide does'], 1, 'Where must S go?'),
      yesNo('Does this proof also work for a non-convex 4-gon?', true, 'We need only one diagonal that lies inside. Look at the diagonal from the dent.'),
    ),
    ['Draw three parallel lines: through S, through EO and through M.'],
  ],
  [parts(text('Which fraction of the square is shaded?', num(1 / 5), 'like 1/3')), ['Compare the area of the corner triangle ABW with the shaded square.']],
])

function r(x: TemplateStringsArray) {
  return String.raw(x)
}
