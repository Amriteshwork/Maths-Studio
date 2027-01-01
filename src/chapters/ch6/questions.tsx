import { build, choice, parts, text, yesNo } from '../../components/parts'
import { ratIs } from '../ch3/checks'
import { about } from './checks'
import { ROMAN } from './figures'
import { ids } from './ids'
import * as S from './solutionData'

const r = String.raw
const num = (label: string, v: number, tol?: number) => text(label, about(v, tol))
const PI = 22 / 7
const SHAPE = [160 + 60 * PI, 10 * PI + 4, 20 * PI, 18 * PI, 176, 88, 12 * PI, 12 * PI, 20 * PI]

export const ex61 = build(S.ex61, ids.ex61, [
  [parts(num('Radius in cm:', 7)), ['C = 2πr. Put in C = 44 and π = 22/7.']],
  [parts(num('(i) radius 7 cm. Circumference in cm:', 44), num('(ii) radius 10 cm. Circumference in cm:', 62.86), num('(iii) radius 12 cm. Circumference in cm:', 75.43)), ['Multiply the radius by 44/7.']],
  [parts(num('(i) radius 3.5 cm, 60°. Length in cm:', 11 / 3), num('(ii) radius 6.3 m, 120°. Length in m:', 13.2)), ['60° is 1/6 of the circle, and 120° is 1/3.']],
  [parts(num('Length of the arc in cm:', 55 / 3), num('Perimeter of the sector in cm:', 28 + 55 / 3)), ['The perimeter is the arc and two radii.']],
  [parts(...SHAPE.map((v, i) => num(`(${ROMAN[i]}) Perimeter in ${i ? 'cm' : 'm'}:`, v))), ['A half circle with the diameter d has the length πd ÷ 2.', 'In (ii), there are also two short straight pieces.', 'In (vii), find the third side first: 6, 8, 10.']],
  [parts(num('(i) One revolution, in cm:', 176), num('(ii) Number of revolutions for 10 km:', 5681.8)), ['10 km = 1,000,000 cm']],
  [parts(num('(i) Flower in the square, in cm:', 88), num('(ii) Flower in the hexagon, in cm:', 528)), ['(i) There are four half circles with the radius 7 cm.', '(ii) There are six arcs of 120° with the radius 42 cm.']],
  [parts(choice('Ratio of the radii:', ['5 : 4', '4 : 5', '25 : 16'], 0, 'The factor 2π is the same for both circles.')), ['Write both perimeters as 2πr.']],
])

export const ex62 = build(S.ex62, ids.ex62, [
  [parts(num('Area in cm²:', 40)), ['Base AD = 8 cm. What is the distance from E to AD?']],
  [parts(num('Height in cm:', 24), num('Area in cm²:', 720)), ['(40 − 20) ÷ 2 = 10. Then use 26² − 10².']],
  [parts(num('Third side in cm:', 13), num('Area in cm²:', Math.sqrt(1920))), ['s = 16', 'You may type 8√30.']],
  [parts(num('Longest side in m:', 140), num('Area in m²:', Math.sqrt(6750000))), ['There are 15 parts. One part is 20 m.']],
  [parts(num('Shorter diagonal in cm:', Math.sqrt(128))), ['½ × d × 2d = 128', 'You may type 8√2.']],
  [parts(choice('The ratio is', ['1 : 1', '1 : 2', 'It depends on P and Q.'], 0, 'Same base CD, same height.')), ['AB is parallel to CD.']],
  [parts(choice('Which base do both triangles have?', ['PO', 'PS', 'PQ'], 0, 'Look for a side that belongs to both triangles.'), choice('Their heights are equal because', ['S and Q have the same distance from PR', 'PS = PQ', 'O is the midpoint'], 0, '∆PQR and ∆RSP are congruent, with the common base PR.')), ['Look at ∆PQR and ∆RSP first.']],
  [parts(choice('The corner ∆APS is which part of ∆ABD?', ['a half', 'a third', 'a quarter'], 2, 'Half of the base and half of the height'), choice('All four corners together are which part of the 4-gon?', ['a quarter', 'a half', 'three quarters'], 1, 'The corners at A and C make a quarter, and the corners at B and D too.')), ['Draw the diagonal BD.']],
  [parts(choice('AD is a median of ∆ABC. So', ['area(∆ABD) = area(∆ACD)', 'AB = AC', 'AD ⊥ BC'], 0, 'This is the theorem about medians.'), choice('In ∆PBC, the segment PD is', ['a height', 'a median', 'an angle bisector'], 1, 'D is the midpoint of BC.')), ['Subtract ∆PBD and ∆PCD.']],
  [parts(choice('red : green =', ['1 : 1', '2 : 1', 'It depends on P.'], 0, 'Add the two heights of the red triangles.')), ['The heights of ∆PAB and ∆PCD together are one side of the square.']],
  [parts(choice('Which triangle has the same area as ∆DPQ?', ['∆DPC', '∆ADQ', '∆BPD'], 0, 'CQ ∥ PD: same base DP, same height.'), choice('So ∆BPQ has the same area as', ['∆ADC', '∆BCD', '∆BPD'], 1, 'Add ∆BPD to both.')), ['Draw DC.']],
])

const TRI3 = [r`$\frac{\sqrt{3}}{4}r^2$`, r`$\frac{3\sqrt{3}}{4}r^2$`, r`$\frac{3\sqrt{3}}{2}r^2$`, r`$2r^2$`]
export const ex63 = build(S.ex63, ids.ex63, [
  [parts(num('Area in cm²:', 77 / 3)), ['The whole circle has the area 154 cm².']],
  [parts(num('Radius in cm:', 7), num('Area of the quadrant in cm²:', 38.5)), ['2πr = 44']],
  [parts(num('Angle in degrees:', 60), num('Area in cm²:', 77 / 3)), ['60 minutes are 360°.']],
  [parts(num('(i) minor sector, in cm²:', 78.5), num('(ii) major sector, in cm²:', 235.5)), ['The circle has the area 314 cm².']],
  [parts(num('Minor segment in cm²:', 20.44), num('Major segment in cm²:', 686.06)), ['The sector is 117.75 cm².', 'The triangle is equilateral with the side 15 cm.']],
  [parts(num('Total area in cm²:', 4928 / 3)), ['Each wiper cleans a third of a circle.']],
  [parts(choice('The triangle has the area', TRI3, 0, 'It is equilateral with the side r.'), choice('The segment is', ['sector + triangle', 'sector − triangle', 'triangle − sector'], 1, 'Look at the figure of Question 5.')), ['Do the same as in Question 5, with letters.']],
  [parts(choice('The inscribed triangle has the area', TRI3, 1, 'Three triangles with the base √3 r and the height r/2')), ['Join the centre to the corners. Each angle at the centre is 120°.']],
  [parts(choice('The inscribed square has the area', TRI3, 3, 'Four triangles with two sides r and a right angle')), ['Draw both diagonals.']],
  [parts(choice('The inscribed hexagon has the area', TRI3, 2, 'Six equilateral triangles with the side r'), yesNo('Is it exactly two times the triangle in Question 8?', true, 'Compare the two areas.')), ['Each angle at the centre is 60°.']],
])

export const exEnd = build(S.exEnd, ids.end, [
  [parts(choice('The square with the side a + b + c has how many parts?', ['3', '6', '9'], 2, '3 columns and 3 rows'), choice('The part ab appears', ['once', 'two times', 'three times'], 1, 'Column a with row b, and column b with row a')), ['Draw the figures on squared paper.']],
  [parts(num('Base in cm:', 10), num('Area in cm²:', Math.sqrt(5000))), ['Height: √(15² − 5²)', 'You may type 50√2.']],
  [parts(num('Height in cm:', 12), num('Each equal side in cm:', 13)), ['½ × 10 × h = 60']],
  [parts(num('The other leg in cm:', 9), num('Perimeter in cm:', 36)), ['½ × 12 × x = 54']],
  [parts(num('Longest side in cm:', 20), num('Area in cm²:', 72.62)), ['There are 9 parts of 5 cm.', 's = 22.5']],
  [parts(yesNo('Is the triangle right-angled?', true, 'Compare 7² + 24² with 25².'), num('Area in cm²:', 84)), ['First way: ½ × leg × leg. Second way: Heron with s = 28']],
  [parts(num('Distance in m:', 188.57)), ['One rotation: 22/7 × 60 cm', 'Divide by 100 to get metres.']],
  [parts(num('Radius in cm:', 10.5), num('Area of the quadrant in cm²:', 86.625)), ['2πr = 66']],
  [parts(num('One turn in cm:', 176), num('Number of turns for 1 km:', 568.2)), ['1 km = 100,000 cm']],
  [parts(yesNo('Are they congruent?', true, 'Show that (a − c)(a − d) = 0.'), num('Example: perimeter 20, area 24. The longer side is', 6)), ['a + b = c + d and ab = cd. Look at (a − c)(a − d).']],
  [parts(choice('The triangle has the base', ['b', 'b − a', 'a + b'], 1, 'The parallelogram takes the part a of the base b.')), ['Add the areas of both parts.']],
  [parts(choice('The heights of the two triangles are', ['both h', 'h and ½h', 'different in general'], 0, 'The parallel sides have the distance h everywhere.')), ['The bases are a and b.']],
  [parts(choice('The parallelogram has the base', ['a', '2b', 'a + b'], 2, 'The side a of the copy continues the side b.')), ['Turn the copy by 180°.']],
  [parts(num('Example: diagonals 6 cm and 10 cm. Area in cm²:', 30), choice('In the rectangle around the kite, the kite covers', ['a third', 'a half', 'two thirds'], 1, 'Each small rectangle is cut in half by a side of the kite.')), ['The diagonals are perpendicular.']],
  [parts(yesNo('(i) Do 4 rectangles fit?', true, '2 rows with 2 copies'), yesNo('(ii) Do 4 triangles fit?', true, 'Join the midpoints of the sides.'), yesNo('(iii) Do 9 triangles fit?', true, '1 + 3 + 5')), ['Use Heron’s formula with 2a, 2b, 2c.']],
  [parts(text('Shaded part of the triangle, as a fraction:', ratIs(1, 2), 'like 2/3'), text('Shaded part of the square, as a fraction:', ratIs(1, 5), 'like 2/3')), ['Join the lower left corner to the upper point on the right side.', 'Square: how wide is the strip between two parallel lines?']],
  [parts(choice('3 circles cover', [r`$\frac{\pi}{4}$`, r`$\frac{\pi}{3}$`, r`$\frac{3}{4}$`], 0, 'The rectangle has the area 6r × 2r.'), choice('4 circles cover', ['more', 'less', 'the same fraction'], 2, 'Calculate 4πr² ÷ (8r × 2r).')), ['Let the radius be r.']],
  [parts(choice('50 circles cover', [r`$\frac{\pi}{50}$`, r`$\frac{\pi}{4}$`, r`$\frac{50}{\pi}$`], 1, 'Each circle sits in its own square.'), num('This is how many percent?', 78.54, 0.008)), ['Cut the rectangle into squares.']],
  [parts(choice('The long side l and the short side b:', ['4l = 5b', '5l = 4b', 'l = 2b'], 0, 'The upper row has 4 long sides, and the lower row has 5 short sides.'), num('Area of one small rectangle in cm²:', 8), num('Perimeter of one small rectangle in cm:', 11.384)), ['72 ÷ 9 = 8', 'l = 5b/4, so 5b²/4 = 8']],
  [parts(choice('The areas are equal because', ['the triangles are congruent', 'base and height are equal', 'both are isosceles'], 1, 'BX = YC, and both have the corner A.')), ['What are the base and the height of each triangle?']],
  [parts(choice('The two half circles together are', ['smaller than the quarter circle', 'as large as the quarter circle', 'larger than the quarter circle'], 1, '2 × ½ × π(a/2)² = ¼πa²'), choice('In the two half circles together, the region A is counted', ['once', 'two times', 'never'], 1, 'A lies in both of them.')), ['Let the side of the square be a.']],
  [parts(num('Perimeter in units:', 4 * Math.PI), num('Area in square units:', 2 * Math.PI - 4)), ['Four half circles with the radius 1', 'The half circles cover the square, and the petals two times.', 'You may type 4π for the perimeter.']],
  [parts(choice('R² − r² is', [r`$l^2$`, r`$\frac{l^2}{4}$`, r`$\frac{l^2}{2}$`], 1, 'AB is half of l.'), num('Example: l = 14 cm. Area of the ring in cm² (π = 22/7):', 154)), ['∆OAB has a right angle at A.']],
  [parts(choice('The half circle on the hypotenuse is', ['as large as the two others together', 'smaller than the two others together', 'two times as large as the others together'], 0, 'p² + q² = h²'), num('Example: legs 6 and 8. Area(A) + Area(B) =', 24)), ['Look at the whole figure in two ways.']],
  [parts(num('Each sector has the angle, in degrees:', 120), choice('The area is', [r`$\left(\frac{2\pi}{3} - \frac{\sqrt{3}}{2}\right)r^2$`, r`$\left(\frac{\pi}{3} - \frac{\sqrt{3}}{4}\right)r^2$`, r`$\frac{2\pi}{3}r^2$`], 0, 'Two sectors, and the rhombus only once')), ['Two equilateral triangles meet at A.']],
  [parts(choice('With MT = p and MR = q, the area C is', ['pq', '½pq', '2pq'], 1, 'There is a right angle at M.'), num('Example: A = 5, B = 4, C = 3. Area of the rectangle:', 112 / 3)), ['Extend MT and MR to the sides of the rectangle.']],
  [parts(choice('The half circle on AB is', ['as large as the quarter circle OAB', 'half as large as the quarter circle', 'as large as the half circle ABC'], 0, 'AB² = 2r²'), choice('From both we take away', ['the triangle', 'the segment between AB and the arc AFB', 'the moon'], 1, 'Which part belongs to both?')), ['Calculate AB² first.']],
])
