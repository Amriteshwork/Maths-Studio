import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw
const BP = 'Baudhāyana–Pythagoras theorem'
const TRI = 'Area of a triangle'
const MED = 'A median cuts a triangle into two equal areas'

/* ---------- circles and π ---------- */
export const piBounds: Proof[] = [
  {
    given: 'A circle with radius 1 and centre O, a regular hexagon inside it, and a regular hexagon around it.',
    prove: r`$3 < \pi < 2\sqrt{3}$`,
    rows: [
      ['The inner hexagon consists of 6 triangles with two sides of length 1 and the angle 360° ÷ 6 = 60° at O', 'Equal sides have equal angles at the centre'],
      ['So these triangles are equilateral, and the perimeter is 6 × 1 = 6', 'All three angles are 60°'],
      ['The circle is longer than the inner hexagon: 2π > 6, so π > 3', 'Each arc is longer than its chord. The circumference is 2π × 1'],
      [r`The outer hexagon has equilateral triangles with the height 1. Let a be their side. Then $a^2 - \frac{a^2}{4} = 1$, so $a = \frac{2}{\sqrt{3}}$`, BP],
      [r`Its perimeter is $6a = \frac{12}{\sqrt{3}} = 4\sqrt{3}$`, '12 ÷ √3 = 4 × 3 ÷ √3'],
      [r`The circle is shorter: $2\pi < 4\sqrt{3}$, so $\pi < 2\sqrt{3} \approx 3.46$`, 'The outer hexagon goes around the circle with detours'],
    ],
  },
]
export const arcLength: Proof[] = [
  {
    given: 'A circle with radius r. An arc subtends θ° at the centre, and θ is a whole number.',
    prove: r`The arc has the length $2\pi r \times \frac{\theta}{360}$, and its sector has the area $\pi r^2 \times \frac{\theta}{360}$.`,
    rows: [
      ['Draw radii that cut the full angle into 360 angles of 1°', 'Construction'],
      ['All 360 small arcs are equal, and all 360 small sectors are equal', 'A rotation around O by 1° moves each of them to the next one'],
      [r`So a small arc is $\frac{2\pi r}{360}$ long, and a small sector has the area $\frac{\pi r^2}{360}$`, 'Together they make the whole circle'],
      ['The arc of θ° consists of θ small arcs, and its sector of θ small sectors', 'Angles add up'],
      [r`So the length is $\theta \times \frac{2\pi r}{360}$ and the area is $\theta \times \frac{\pi r^2}{360}$`, 'For parts of a degree, cut each degree into smaller equal parts in the same way'],
    ],
  },
]
export const twoPaths: Proof[] = [
  {
    given: 'The segment PQ is cut into pieces with the lengths d₁, d₂, …, dₙ. There is a half circle on each piece, and one on PQ.',
    prove: 'All the small half circles together are as long as the large one.',
    rows: [
      [r`A half circle with the diameter d has the length $\frac{\pi d}{2}$`, 'Half of the circumference πd'],
      [r`The small ones together: $\frac{\pi d_1}{2} + \frac{\pi d_2}{2} + \dots + \frac{\pi d_n}{2} = \frac{\pi}{2}(d_1 + d_2 + \dots + d_n)$`, 'Distributive property'],
      [r`$d_1 + d_2 + \dots + d_n = PQ$, so the sum is $\frac{\pi \times PQ}{2}$`, 'The pieces make up PQ'],
      ['This is the length of the large half circle', 'Its diameter is PQ'],
    ],
  },
]

/* ---------- parallelograms and triangles ---------- */
export const paraArea: Proof[] = [
  {
    given: 'ABCD is a parallelogram with BC = b, and its height is h. E and F are the feet of the perpendiculars from B and C to the line AD. Let D be on the right of A, and A not on the left of E. (Otherwise use the mirror image.)',
    prove: 'area(ABCD) = bh, for thin parallelograms too',
    rows: [
      ['EBCF is a rectangle with the sides b and h', 'EF ∥ BC, and the angles at B, C, E and F are 90°'],
      ['AB = DC, BE = CF, ∠AEB = ∠DFC = 90°', 'Opposite sides of a parallelogram and of a rectangle'],
      ['∆AEB ≅ ∆DFC', 'RHS'],
      ['The large shape EBCD consists of ABCD and ∆AEB', 'A is between E and D'],
      ['EBCD also consists of EBCF and ∆DFC', 'EF = BC = AD, and AD ≤ ED. So F is between E and D, always'],
      ['area(ABCD) = area(EBCD) − area(∆AEB) = area(EBCD) − area(∆DFC) = area(EBCF) = bh', 'We take away equal areas from the same shape'],
    ],
  },
]
export const triArea: Proof[] = [
  {
    given: '∆ABC with the base BC = b and the height h.',
    prove: r`area(∆ABC) = $\frac{1}{2}bh$`,
    construction: 'Draw the line through A parallel to BC, and the line through C parallel to AB. They meet at D.',
    rows: [
      ['ABCD is a parallelogram', 'Opposite sides are parallel'],
      ['AB = DC, BC = AD, AC = AC', 'Opposite sides of a parallelogram; common side'],
      ['∆ABC ≅ ∆CDA', 'SSS'],
      [r`area(∆ABC) = $\frac{1}{2}$ area(ABCD) = $\frac{1}{2}bh$`, 'The parallelogram has the base b and the height h'],
    ],
  },
]
export const triObtuse: Proof[] = [
  {
    given: 'In ∆EFG the angle at F is obtuse. J is the foot of the perpendicular from E to the line FG. EJ = h and FG = b.',
    prove: r`area(∆EFG) = $\frac{1}{2}bh$`,
    rows: [
      ['J lies outside FG, and F is between J and G', 'The angle at F is obtuse'],
      [r`area(∆EJG) = $\frac{1}{2} \times JG \times h$ and area(∆EJF) = $\frac{1}{2} \times JF \times h$`, 'Right-angled triangles are half rectangles'],
      [r`area(∆EFG) = $\frac{1}{2}(JG - JF)h$`, '∆EFG is ∆EJG without ∆EJF'],
      [r`JG − JF = FG = b, so the area is $\frac{1}{2}bh$`, 'F is between J and G'],
    ],
  },
]
export const median: Proof[] = [
  {
    given: 'D is the midpoint of the side BC of ∆ABC.',
    prove: 'area(∆ABD) = area(∆ACD)',
    rows: [
      ['BD = DC', 'D is the midpoint'],
      ['Both triangles have the same height h from A to the line BC', 'B, D and C are on one line'],
      [r`area(∆ABD) = $\frac{1}{2} \times BD \times h = \frac{1}{2} \times DC \times h$ = area(∆ACD)`, TRI],
    ],
  },
]
export const rect40: Proof[] = [
  {
    given: 'A rectangle has the perimeter 40. One side is a = 10 + t. So the other side is 10 − t, with −10 < t < 10.',
    prove: 'Its area is at most 100, and only the square has the area 100. There is no smallest area.',
    rows: [
      ['Area = (10 + t)(10 − t) = 100 − t²', 'The identity (x + y)(x − y) = x² − y²'],
      ['t² ≥ 0, so the area is at most 100', 'A square is never negative'],
      ['The area is 100 only for t = 0, that is a = b = 10', 't² = 0 only for t = 0'],
      ['For each such rectangle with a small side s, the rectangle with the sides s/2 and 20 − s/2 has a smaller area', 'It is farther from the square: t² is greater'],
      ['So there is no smallest area. The area comes as close to 0 as you like', 'But it is never 0'],
    ],
  },
]

/* ---------- Heron and friends ---------- */
export const heron: Proof[] = [
  {
    given: r`∆ABC with BC = a, CA = b, AB = c, and $s = \frac{1}{2}(a + b + c)$. Let BC be the longest side.`,
    prove: r`area = $\sqrt{s(s - a)(s - b)(s - c)}$`,
    construction: 'Draw the height AD = h, with D on BC. Let BD = x. Then DC = a − x.',
    rows: [
      [r`$h^2 = c^2 - x^2$ and $h^2 = b^2 - (a - x)^2$`, `${BP} in ∆ABD and ∆ACD`],
      [r`$c^2 - x^2 = b^2 - a^2 + 2ax - x^2$, so $2ax = a^2 + c^2 - b^2$`, 'Both are h²'],
      [r`$16 \times \text{area}^2 = 4a^2h^2 = 4a^2c^2 - (2ax)^2$`, r`area = $\frac{1}{2}ah$, and $h^2 = c^2 - x^2$`],
      [r`$= (2ac)^2 - (a^2 + c^2 - b^2)^2$`, 'Put in 2ax'],
      [r`$= [2ac + a^2 + c^2 - b^2][2ac - a^2 - c^2 + b^2]$`, 'Difference of two squares'],
      [r`$= [(a + c)^2 - b^2][b^2 - (a - c)^2]$`, 'Squares of a sum and of a difference'],
      [r`$= (a + c + b)(a + c - b)(b + a - c)(b - a + c)$`, 'Difference of two squares, two times'],
      [r`$= 2s \times 2(s - b) \times 2(s - c) \times 2(s - a)$`, 'For example a + c − b = 2s − 2b'],
      [r`So area² = $s(s - a)(s - b)(s - c)$. Take the square root`, 'Divide by 16'],
    ],
  },
]
export const circumFormula: Proof[] = [
  {
    given: '∆ABC with the sides a, b, c. The circumcircle has the centre O and the radius R.',
    prove: r`area = $\frac{abc}{4R}$`,
    construction: 'Draw the height AD = h from A to the line BC, and the diameter AE.',
    rows: [
      ['If the angle at B or C is 90°, then AC or AB is a diameter, 2R. The area is half the product of the other two sides, and the formula is true', 'Angle on a diameter'],
      ['Otherwise: ∠ABE = 90°', 'AE is a diameter (Chapter 5)'],
      ['∠AEB and ∠ACD are equal', 'E and C see the chord AB from the same side, or they are on different sides. Then ∠AEB = 180° − ∠ACB = ∠ACD'],
      ['∆ABE and ∆ADC have the same angles', '∠ABE = ∠ADC = 90°, and the last row'],
      [r`So $\frac{AB}{AE} = \frac{AD}{AC}$, that is $\frac{c}{2R} = \frac{h}{b}$`, 'Triangles with the same angles have the same shape: matching sides have the same ratio (you prove this in Class 10)'],
      [r`$h = \frac{bc}{2R}$, so area = $\frac{1}{2}ah = \frac{abc}{4R}$`, TRI],
    ],
  },
]
export const inFormula: Proof[] = [
  {
    given: '∆ABC with the sides a, b, c. I is the centre of the incircle, and r is its radius.',
    prove: r`area = $\frac{r(a + b + c)}{2}$`,
    rows: [
      ['The circle touches BC, CA and AB. The radii to these points are perpendicular to the sides', 'A tangent is perpendicular to the radius (you prove this in Class 10)'],
      ['So I has the distance r from each side', 'The distance is measured along the perpendicular'],
      [r`area(∆IBC) = $\frac{1}{2}ar$, area(∆ICA) = $\frac{1}{2}br$, area(∆IAB) = $\frac{1}{2}cr$`, TRI],
      [r`Add them: area(∆ABC) = $\frac{1}{2}r(a + b + c)$`, 'I lies inside the triangle. So the three triangles fill it'],
    ],
  },
]
export const brahmagupta: Proof[] = [
  {
    given: r`ABCD is a cyclic 4-gon with AB = a, BC = b, CD = c, DA = d, and $s = \frac{1}{2}(a + b + c + d)$.`,
    prove: r`area = $\sqrt{(s - a)(s - b)(s - c)(s - d)}$`,
    construction: 'Name the corners so that ∠B ≤ 90°. Draw the diagonal AC = x. Draw the perpendiculars from A to the line BC and to the line CD. Their lengths are h and k.',
    rows: [
      ['∠B + ∠D = 180°', 'ABCD is cyclic (Chapter 5)'],
      ['The right-angled triangle at B with the hypotenuse a, and the one at D with the hypotenuse d, have the same angles', 'The second one has the angle 180° − ∠D = ∠B outside the 4-gon'],
      [r`So there are numbers m and n with $h = ma$, $k = md$, and the other sides are $na$ and $nd$. Also $m^2 + n^2 = 1$`, `Same shape: the same ratios. Then ${BP}`],
      [r`area = $\frac{1}{2}bh + \frac{1}{2}ck = \frac{1}{2}m(ab + cd)$`, 'Two triangles ABC and ACD'],
      [r`$x^2 = (ma)^2 + (b - na)^2 = a^2 + b^2 - 2nab$`, `${BP} at B, and m² + n² = 1`],
      [r`$x^2 = (md)^2 + (c + nd)^2 = c^2 + d^2 + 2ncd$`, 'At D the foot of the perpendicular lies outside CD'],
      [r`$2n(ab + cd) = a^2 + b^2 - c^2 - d^2$`, 'Both are x²'],
      [r`$16 \times \text{area}^2 = 4m^2(ab + cd)^2 = 4(ab + cd)^2 - 4n^2(ab + cd)^2$`, 'm² = 1 − n²'],
      [r`$= (2ab + 2cd)^2 - (a^2 + b^2 - c^2 - d^2)^2$`, 'Put in the row before'],
      [r`$= [(a + b)^2 - (c - d)^2][(c + d)^2 - (a - b)^2]$`, 'Difference of two squares'],
      [r`$= (a + b + c - d)(a + b - c + d)(c + d + a - b)(c + d - a + b)$`, 'Difference of two squares, two times'],
      [r`$= 16(s - d)(s - c)(s - b)(s - a)$`, 'For example a + b + c − d = 2(s − d)'],
      ['Divide by 16 and take the square root', 'This is the formula'],
    ],
  },
]
export const squaring: Proof[] = [
  {
    given: 'ABCD is a rectangle with AD = a, AB = b and a > b. E, F, G, H, K and P are constructed as in the book.',
    prove: 'The square on HP has the area ab.',
    rows: [
      [r`$AF = b + \frac{a - b}{2} = \frac{a + b}{2}$`, 'AE = b, and F is the midpoint of ED'],
      [r`$HK = HA = \frac{a + b}{2}$`, 'AFGH is a square. HK and HA are radii of the arc'],
      [r`$HB = HA - AB = \frac{a + b}{2} - b = \frac{a - b}{2}$`, 'B is between A and H, because (a + b)/2 > b'],
      ['HBKP is a rectangle. So PK = HB and ∠HPK = 90°', 'KP ∥ AH, BK ∥ HG, and the angles at H and B are 90°'],
      [r`$HP^2 = HK^2 - PK^2 = \left(\frac{a + b}{2}\right)^2 - \left(\frac{a - b}{2}\right)^2$`, `${BP} in ∆HPK`],
      [r`$= \frac{4ab}{4} = ab$`, '(a + b)² − (a − b)² = 4ab'],
    ],
  },
]

/* ---------- Exercise Set 6.2 ---------- */
export const sameBase: Proof[] = [
  {
    given: 'ABCD is a parallelogram. P and Q are on AB.',
    prove: 'area(∆PCD) : area(∆QCD) = 1 : 1',
    rows: [
      ['AB ∥ CD, so P and Q have the same distance h from the line CD', 'The distance between parallel lines is the same everywhere'],
      [r`area(∆PCD) = $\frac{1}{2} \times CD \times h$ = area(∆QCD)`, `${TRI}; the same base CD`],
    ],
  },
]
export const onDiagonal: Proof[] = [
  {
    given: 'PQRS is a parallelogram, and O is on the diagonal PR.',
    prove: 'area(∆PSO) = area(∆PQO)',
    rows: [
      ['PQ = RS, QR = SP, PR = PR. So ∆PQR ≅ ∆RSP', 'Opposite sides; common side; SSS'],
      ['So both triangles have the same area', 'Congruent triangles'],
      ['They have the common base PR. So Q and S have the same distance h from the line PR', `${TRI}: equal areas and equal bases give equal heights`],
      [r`area(∆PSO) = $\frac{1}{2} \times PO \times h$ = area(∆PQO)`, 'O is on PR. So both triangles have the base PO on this line, and the height h'],
    ],
  },
]
export const varignon: Proof[] = [
  {
    given: 'P, Q, R and S are the midpoints of AB, BC, CD and DA. ABCD has no dent.',
    prove: r`area(PQRS) = $\frac{1}{2}$ area(ABCD)`,
    rows: [
      [r`area(∆APS) = $\frac{1}{2}$ area(∆ABS) = $\frac{1}{2} \times \frac{1}{2}$ area(∆ABD)`, `SP is a median of ∆ABS, and BS is a median of ∆ABD. ${MED}`],
      [r`area(∆CRQ) = $\frac{1}{4}$ area(∆CDB)`, 'In the same way'],
      [r`Together: $\frac{1}{4}$ area(ABCD)`, 'The diagonal BD cuts ABCD into ∆ABD and ∆CDB'],
      [r`area(∆BQP) + area(∆DSR) = $\frac{1}{4}$ area(ABCD)`, 'The same with the diagonal AC'],
      [r`area(PQRS) = area(ABCD) − $\frac{1}{4}$ area(ABCD) − $\frac{1}{4}$ area(ABCD) = $\frac{1}{2}$ area(ABCD)`, 'PQRS is what is left without the four corners'],
    ],
  },
  {
    given: 'The same, but ABCD has a dent at C. So C lies inside ∆ABD.',
    prove: r`area(PQRS) = $\frac{1}{2}$ area(ABCD)`,
    rows: [
      ['area(ABCD) = area(∆ABD) − area(∆CBD)', 'The dent is missing'],
      ['area(PQRS) = area(ABCD) − area(∆APS) − area(∆BQP) − area(∆DSR) + area(∆CRQ)', '∆CRQ lies outside ABCD, but inside PQRS'],
      [r`area(∆APS) − area(∆CRQ) = $\frac{1}{4}$[area(∆ABD) − area(∆CBD)] = $\frac{1}{4}$ area(ABCD)`, 'Corner triangles as before'],
      [r`area(∆BQP) + area(∆DSR) = $\frac{1}{4}$ area(ABCD)`, 'The diagonal AC lies inside'],
      [r`So area(PQRS) = $\frac{1}{2}$ area(ABCD)`, 'Subtract both quarters'],
    ],
  },
]
export const onMedian: Proof[] = [
  {
    given: 'AD is a median of ∆ABC, and P is on AD.',
    prove: 'area(∆ABP) = area(∆ACP)',
    rows: [
      ['area(∆ABD) = area(∆ACD)', MED],
      ['area(∆PBD) = area(∆PCD)', `PD is a median of ∆PBC. ${MED}`],
      ['area(∆ABP) = area(∆ABD) − area(∆PBD) = area(∆ACD) − area(∆PCD) = area(∆ACP)', 'Equal areas minus equal areas'],
    ],
  },
]
export const inSquare: Proof[] = [
  {
    given: 'P is a point inside the square ABCD with the side a.',
    prove: 'area(∆PAB) + area(∆PCD) = area(∆PBC) + area(∆PDA)',
    rows: [
      ['Let h and k be the distances of P from AB and CD. Then h + k = a', 'AB ∥ CD, and P is between them'],
      [r`area(∆PAB) + area(∆PCD) = $\frac{1}{2}ah + \frac{1}{2}ak = \frac{1}{2}a(h + k) = \frac{1}{2}a^2$`, TRI],
      [r`So the red region is half of the square, and the green region is the other half`, 'The area of the square is a²'],
    ],
  },
]
export const halfTriangle: Proof[] = [
  {
    given: 'D is the midpoint of AB. P is on BC, Q is on AB, and CQ ∥ PD.',
    prove: r`area(∆BPQ) = $\frac{1}{2}$ area(∆ABC)`,
    construction: 'Draw DC.',
    rows: [
      ['area(∆DPQ) = area(∆DPC)', 'Common base DP. C and Q have the same distance from the line DP, because CQ ∥ PD'],
      ['area(∆BPQ) = area(∆BPD) + area(∆DPQ)', 'D is between B and Q'],
      ['= area(∆BPD) + area(∆DPC) = area(∆BCD)', 'P is between B and C'],
      [r`area(∆BCD) = $\frac{1}{2}$ area(∆ABC)`, `CD is a median. ${MED}`],
    ],
  },
]
export const halfTrianglePlace: Proof[] = [
  {
    given: 'D is the midpoint of AB, and P is on BC. The line through C parallel to PD meets the line AB at Q.',
    prove: r`Q is on the segment AB only if $BP \geq \frac{1}{2}BC$.`,
    rows: [
      ['∆BPD and ∆BCQ have the same angles', 'PD ∥ CQ'],
      [r`So $\frac{BQ}{BD} = \frac{BC}{BP}$`, 'Same shape, same ratios'],
      [r`Q is on AB exactly when $BQ \leq AB = 2BD$, that is $\frac{BC}{BP} \leq 2$`, 'D is the midpoint'],
      [r`This means $BP \geq \frac{1}{2}BC$`, 'If BP is exactly half of BC, then Q = A'],
    ],
  },
]

/* ---------- Exercise Set 6.3 ---------- */
export const circleArea: Proof[] = [
  {
    given: 'A circle with the radius r, and a regular polygon with n sides around it. Each side touches the circle.',
    prove: r`area of the polygon = $\frac{1}{2}$ × perimeter × r, and area of the circle = $\pi r^2$`,
    rows: [
      ['Join the centre O to the corners. We get n triangles with the height r', 'The radius to the point of contact is perpendicular to the side'],
      [r`If a side has the length t, each triangle has the area $\frac{1}{2}tr$. So the polygon has the area $\frac{1}{2}(nt)r$`, TRI],
      ['nt is the perimeter', 'n equal sides'],
      ['If n becomes larger and larger, the polygon fits the circle better and better. Its area comes as close as you like to the area of the circle, and its perimeter to 2πr', 'This is Archimedes’ idea. In higher classes you learn to write this step exactly'],
      [r`So the area of the circle is $\frac{1}{2} \times 2\pi r \times r = \pi r^2$`, 'Put in the perimeter 2πr'],
    ],
  },
]
export const segment60: Proof[] = [
  {
    given: 'A chord AB of a circle with centre O and radius r. ∠AOB = 60°.',
    prove: r`area of the minor segment = $r^2\left(\frac{\pi}{6} - \frac{\sqrt{3}}{4}\right)$`,
    rows: [
      [r`The sector OAB has the area $\pi r^2 \times \frac{60}{360} = \frac{\pi r^2}{6}$`, 'Area of a sector'],
      ['∆OAB is equilateral with the side r', 'OA = OB = r and ∠AOB = 60°'],
      [r`area(∆OAB) = $\frac{\sqrt{3}}{4}r^2$`, 'Area of an equilateral triangle'],
      [r`segment = sector − triangle = $r^2\left(\frac{\pi}{6} - \frac{\sqrt{3}}{4}\right)$`, 'The segment lies between the chord and the arc'],
    ],
  },
]
export const triRatio: Proof[] = [
  {
    given: 'An equilateral triangle ABC is inscribed in a circle with centre O and radius r.',
    prove: r`area(∆ABC) : area(circle) = $\frac{3\sqrt{3}}{4\pi}$`,
    rows: [
      ['OA, OB and OC cut ∆ABC into three congruent triangles', 'SSS: radii and equal sides'],
      ['Each has the angle 120° at O. Let M be the midpoint of BC. Then ∠BOM = 60° and ∠OMB = 90°', '360° ÷ 3; OM bisects the isosceles triangle OBC'],
      [r`So $OM = \frac{r}{2}$ and $BM = \frac{\sqrt{3}}{2}r$`, '∆OMB is half of an equilateral triangle with the side r'],
      [r`area(∆OBC) = $\frac{1}{2} \times \sqrt{3}r \times \frac{r}{2} = \frac{\sqrt{3}}{4}r^2$`, TRI],
      [r`area(∆ABC) = $\frac{3\sqrt{3}}{4}r^2$. Divide by $\pi r^2$: $\frac{3\sqrt{3}}{4\pi} \approx 0.413$`, 'Three equal triangles'],
    ],
  },
]
export const squareRatio: Proof[] = [
  {
    given: 'A square ABCD is inscribed in a circle with centre O and radius r.',
    prove: r`area(ABCD) : area(circle) = $\frac{2}{\pi}$`,
    rows: [
      ['AC and BD are diameters. They meet at O at right angles', 'Angles on a diameter; diagonals of a square'],
      [r`Each of the four triangles has the area $\frac{1}{2} \times r \times r$`, 'Two sides r with a right angle'],
      [r`area(ABCD) = $2r^2$, and $\frac{2r^2}{\pi r^2} = \frac{2}{\pi} \approx 0.637$`, 'Four triangles'],
    ],
  },
]
export const hexRatio: Proof[] = [
  {
    given: 'A regular hexagon is inscribed in a circle with centre O and radius r.',
    prove: r`area(hexagon) : area(circle) = $\frac{3\sqrt{3}}{2\pi}$. This is twice the answer for the triangle.`,
    rows: [
      ['The radii cut the hexagon into 6 equilateral triangles with the side r', '360° ÷ 6 = 60° at O, and two sides r'],
      [r`area(hexagon) = $6 \times \frac{\sqrt{3}}{4}r^2 = \frac{3\sqrt{3}}{2}r^2$`, 'Area of an equilateral triangle'],
      [r`Divide by $\pi r^2$: $\frac{3\sqrt{3}}{2\pi} \approx 0.827$`, 'Area of the circle'],
      ['Let ACE be the triangle from every second corner of ABCDEF. ∆ABC ≅ ∆AOC', 'SSS: all the sides AB, BC, OA, OC are r, and AC is common'],
      ['So the three corner triangles outside ∆ACE are as large as the three triangles inside it. The hexagon is twice ∆ACE', 'The same for ∆CDE and ∆EFA'],
    ],
  },
]

/* ---------- end of chapter ---------- */
export const sameRectangles: Proof[] = [
  {
    given: 'Two rectangles with the sides a, b and c, d have the same perimeter and the same area.',
    prove: 'They are congruent.',
    rows: [
      ['a + b = c + d and ab = cd', 'Half of the perimeters; areas'],
      ['(a − c)(a − d) = a² − a(c + d) + cd', 'Multiply out'],
      ['= a² − a(a + b) + ab = 0', 'Put in the first row'],
      ['So a = c or a = d', 'A product is 0 only if one factor is 0'],
      ['If a = c, then b = d. If a = d, then b = c', 'a + b = c + d'],
      ['So the two rectangles have the same two sides', 'They are congruent'],
    ],
  },
]
export const trapPara: Proof[] = [
  {
    given: 'A trapezium with the parallel sides a and b, with b > a, and the height h.',
    prove: r`area = $\frac{1}{2}(a + b)h$`,
    construction: 'From one end of the side a, draw the line parallel to the opposite slanting side.',
    rows: [
      ['This cuts off a parallelogram with the base a and the height h. Its area is ah', 'Both pairs of sides are parallel'],
      [r`The rest is a triangle with the base b − a and the height h. Its area is $\frac{1}{2}(b - a)h$`, 'Opposite sides of the parallelogram are equal'],
      [r`Sum: $ah + \frac{1}{2}bh - \frac{1}{2}ah = \frac{1}{2}(a + b)h$`, 'Add'],
    ],
  },
]
export const trapDiagonal: Proof[] = [
  {
    given: 'A trapezium with the parallel sides a and b and the height h.',
    prove: r`area = $\frac{1}{2}(a + b)h$`,
    construction: 'Draw a diagonal.',
    rows: [
      [r`One triangle has the base a and the height h: $\frac{1}{2}ah$`, 'Its third corner is on the other parallel line'],
      [r`The other one has the base b and the height h: $\frac{1}{2}bh$`, 'The distance between parallel lines is the same everywhere'],
      [r`Sum: $\frac{1}{2}ah + \frac{1}{2}bh = \frac{1}{2}(a + b)h$`, 'Add'],
    ],
  },
]
export const trapCopies: Proof[] = [
  {
    given: 'A trapezium with the parallel sides a and b and the height h. A copy of it is turned by 180° around the midpoint of a slanting side.',
    prove: r`Both together are a parallelogram, and the area of the trapezium is $\frac{1}{2}(a + b)h$.`,
    rows: [
      ['The slanting side falls on itself', 'We turn by 180° around its midpoint'],
      ['The side a of the copy continues the side b in a straight line, and the other way round', 'The two angles at a slanting side add up to 180°, because the sides a and b are parallel'],
      ['The new shape has two opposite sides of the length a + b. They are parallel. So it is a parallelogram', 'One pair of sides is equal and parallel'],
      [r`Two trapeziums have the area (a + b)h. So one has $\frac{1}{2}(a + b)h$`, 'Base × height'],
    ],
  },
]
export const kite: Proof[] = [
  {
    given: 'ABCD is a kite with AB = AD and CB = CD. The line AC meets BD at M.',
    prove: r`area(ABCD) = $\frac{1}{2} \times AC \times BD$`,
    rows: [
      ['AC is the perpendicular bisector of BD', 'A and C both have equal distances from B and D'],
      [r`area(∆ABC) = $\frac{1}{2} \times AC \times BM$ and area(∆ADC) = $\frac{1}{2} \times AC \times DM$`, 'BM and DM are the heights on AC'],
      [r`Sum: $\frac{1}{2} \times AC \times (BM + DM) = \frac{1}{2} \times AC \times BD$`, 'M is between B and D. This also works for a kite with a dent'],
    ],
  },
  {
    given: 'The same kite, without a dent. Draw the lines through B and D parallel to AC, and the lines through A and C parallel to BD.',
    prove: 'The kite is half of a rectangle with the sides AC and BD.',
    rows: [
      ['The four lines form a rectangle with the sides AC and BD', 'AC ⊥ BD'],
      ['AC and BD cut it into four small rectangles', 'They are parallel to its sides'],
      ['Each side of the kite is a diagonal of one small rectangle. So half of each small rectangle belongs to the kite', 'A diagonal cuts a rectangle into two congruent triangles'],
      [r`So area(kite) = $\frac{1}{2} \times AC \times BD$`, 'Add the four halves'],
    ],
  },
]
export const scaled: Proof[] = [
  {
    given: '∆ABC has the sides a, b, c, and ∆PQR has the sides ka, kb, kc.',
    prove: 'area(∆PQR) = k² × area(∆ABC)',
    rows: [
      [r`The semi-perimeter of ∆PQR is $\frac{1}{2}(ka + kb + kc) = ks$`, 's is the semi-perimeter of ∆ABC'],
      [r`area(∆PQR) = $\sqrt{ks(ks - ka)(ks - kb)(ks - kc)}$`, 'Heron’s formula'],
      [r`$= \sqrt{k^4 \, s(s - a)(s - b)(s - c)} = k^2 \times$ area(∆ABC)`, 'Take out k four times'],
    ],
  },
]
export const fitting: Proof[] = [
  {
    given: '∆PQR has sides n times as long as ∆ABC, with n = 2 or n = 3.',
    prove: 'n² copies of ∆ABC fill ∆PQR.',
    rows: [
      ['Cut each side of ∆PQR into n equal parts. Join matching points with lines parallel to the sides', 'Construction'],
      ['For n = 2 these are the midlines. Each small side is half of a side of ∆PQR', 'Midpoint Theorem'],
      ['For n = 3, the lines cut each side into thirds too, and form small parallelograms. So each small side is a third of a side of ∆PQR', 'Opposite sides of a parallelogram are equal'],
      ['So each small triangle has the sides a, b, c', 'SSS: congruent to ∆ABC'],
      ['n = 2: 1 + 3 = 4 triangles. n = 3: 1 + 3 + 5 = 9 triangles', 'Count them row by row'],
    ],
  },
]
export const fig643: Proof[] = [
  {
    given: 'In ∆PQR, M is the midpoint of PQ. X and Y cut QR into three equal parts, with X next to Q.',
    prove: r`area(PMXY) = $\frac{1}{2}$ area(∆PQR)`,
    construction: 'Draw PX. Let T be the area of ∆PQR.',
    rows: [
      [r`area(∆PQX) = area(∆PXY) = area(∆PYR) = $\frac{1}{3}T$`, 'Equal bases on QR, and the same height from P'],
      [r`area(∆PMX) = $\frac{1}{2}$ area(∆PQX) = $\frac{1}{6}T$`, `XM is a median of ∆PQX. ${MED}`],
      [r`area(PMXY) = $\frac{1}{6}T + \frac{1}{3}T = \frac{1}{2}T$`, 'PX cuts it into ∆PMX and ∆PXY'],
    ],
  },
]
export const fig644: Proof[] = [
  {
    given: 'In a square with the side 1, each corner is joined to a midpoint as in the figure.',
    prove: r`The shaded part is a square with the area $\frac{1}{5}$.`,
    rows: [
      [r`Each of the four lines has the length $\sqrt{1^2 + \left(\frac{1}{2}\right)^2} = \frac{\sqrt{5}}{2}$`, BP],
      ['The lines of one pair are parallel, and perpendicular to the lines of the other pair', r`A turn of the figure by 90° around the centre of the square maps one pair to the other. In each pair, a side 1 and the half side $\frac{1}{2}$ are parallel and equal parts of a parallelogram`],
      [r`One pair forms a parallelogram with the base $\frac{1}{2}$ and the height 1. Its area is $\frac{1}{2}$`, 'The base lies on a side of the square'],
      [r`With the slanting line as the base, the height is the distance e between the lines: $\frac{\sqrt{5}}{2} \times e = \frac{1}{2}$, so $e = \frac{1}{\sqrt{5}}$`, 'The same area, another base'],
      [r`The shaded part is a square with the side $\frac{1}{\sqrt{5}}$. Its area is $\frac{1}{5}$`, 'Both pairs have the same distance e, and they are perpendicular'],
    ],
  },
]
export const nCircles: Proof[] = [
  {
    given: 'n circles with the radius r stand in a row. The rectangle touches all of them.',
    prove: r`The circles cover the fraction $\frac{\pi}{4}$ of the rectangle, for every n.`,
    rows: [
      ['The rectangle has the sides 2r and n × 2r', 'n diameters in a row'],
      ['Its area is 4nr²', '2r × 2nr'],
      ['The circles have the area n × πr²', 'n equal circles'],
      [r`$\frac{n\pi r^2}{4nr^2} = \frac{\pi}{4} \approx 0.785$`, 'n and r² cancel'],
    ],
  },
]
export const trisect: Proof[] = [
  {
    given: 'X and Y cut the side BC of ∆ABC into three equal parts.',
    prove: 'area(∆ABX) = area(∆AYC)',
    rows: [
      ['BX = YC', 'X and Y cut BC into three equal parts'],
      ['Both triangles have the height h from A to the line BC', 'Same corner A, bases on the same line'],
      [r`area(∆ABX) = $\frac{1}{2} \times BX \times h = \frac{1}{2} \times YC \times h$ = area(∆AYC)`, TRI],
    ],
  },
]
export const leafs: Proof[] = [
  {
    given: 'A square with the side a, a quarter circle with the radius a, and two half circles with the diameter a.',
    prove: 'area(A) = area(B)',
    rows: [
      [r`The quarter circle has the area $\frac{1}{4}\pi a^2$`, 'Radius a'],
      [r`Both half circles together have the area $2 \times \frac{1}{2}\pi\left(\frac{a}{2}\right)^2 = \frac{1}{4}\pi a^2$`, 'Radius a/2'],
      ['quarter circle = half circle + half circle − area(A) + area(B)', 'Both half circles lie in the quarter circle. In their sum, A is counted two times, and B is missing'],
      ['So 0 = −area(A) + area(B)', 'The first two rows are equal'],
    ],
  },
]
export const ringArea: Proof[] = [
  {
    given: 'Two circles with the centre O and the radii R > r. The chord BC = l of the large circle touches the small one at A.',
    prove: r`area between the circles = $\frac{1}{4}\pi l^2$`,
    rows: [
      ['OA ⊥ BC', 'A is the point of the chord that is closest to O: all its other points lie outside the small circle'],
      [r`$AB = \frac{l}{2}$`, 'The perpendicular from the centre bisects the chord (Chapter 5)'],
      [r`$R^2 - r^2 = \left(\frac{l}{2}\right)^2$`, `${BP} in ∆OAB`],
      [r`area = $\pi R^2 - \pi r^2 = \pi(R^2 - r^2) = \frac{1}{4}\pi l^2$`, 'Large circle without the small one'],
    ],
  },
]
export const lunes: Proof[] = [
  {
    given: 'A right-angled triangle with the legs p, q and the hypotenuse h. There are half circles on all sides. The one on the hypotenuse is on the side of the triangle.',
    prove: 'area(A) + area(B) = area(C)',
    rows: [
      ['The half circle on the hypotenuse goes through the corner with the right angle', 'Angle on a diameter, the converse (Chapter 5)'],
      [r`The half circles have the areas $\frac{\pi p^2}{8}$, $\frac{\pi q^2}{8}$ and $\frac{\pi h^2}{8}$`, r`$\frac{1}{2}\pi\left(\frac{p}{2}\right)^2$, and so on`],
      [r`$\frac{\pi p^2}{8} + \frac{\pi q^2}{8} = \frac{\pi h^2}{8}$`, `p² + q² = h². ${BP}`],
      ['The whole figure is the triangle C with the two small half circles. It is also the large half circle with the two moons A and B', 'Look at the figure in two ways'],
      ['area(C) + small half circles = large half circle + area(A) + area(B)', 'The same figure'],
      ['So area(C) = area(A) + area(B)', 'The half circles cancel'],
    ],
  },
]
export const lensArea: Proof[] = [
  {
    given: 'Two circles with the radius r and the centres A and B. Each goes through the centre of the other. They meet at C and D.',
    prove: r`The common part has the area $r^2\left(\frac{2\pi}{3} - \frac{\sqrt{3}}{2}\right)$.`,
    rows: [
      ['∆ABC and ∆ABD are equilateral. So ∠CAD = 60° + 60° = 120°', 'AB = AC = BC = AD = BD = r'],
      [r`The sector CAD has the area $\frac{1}{3}\pi r^2$. The sector CBD too`, '120° is a third of 360°'],
      ['Both sectors together cover the common part. The rhombus ACBD is covered two times', 'Each sector contains the rhombus'],
      [r`The rhombus has the area $2 \times \frac{\sqrt{3}}{4}r^2 = \frac{\sqrt{3}}{2}r^2$`, 'Two equilateral triangles'],
      [r`area = $\frac{2}{3}\pi r^2 - \frac{\sqrt{3}}{2}r^2$`, 'Add the sectors, and subtract the rhombus once'],
    ],
  },
]
export const fig654: Proof[] = [
  {
    given: 'The rectangle has the width w and the height k. The three triangles meet at M. MT = p is vertical, and MR = q is horizontal. T is on the upper side, and R is on the right side.',
    prove: r`wk = $\frac{2(A + C)(B + C)}{C}$`,
    rows: [
      [r`$C = \frac{1}{2}pq$`, 'Right angle at M'],
      [r`$A = \frac{1}{2}p(w - q)$`, 'Base MT. The height is the distance of P from the line MT: the width without q'],
      [r`$B = \frac{1}{2}q(k - p)$`, 'Base MR. The height is the distance of P from the line MR'],
      [r`$A + C = \frac{1}{2}pw$ and $B + C = \frac{1}{2}qk$`, 'Add'],
      [r`$\frac{2(A + C)(B + C)}{C} = \frac{2 \times \frac{1}{4}pwqk}{\frac{1}{2}pq} = wk$`, 'p and q cancel'],
    ],
  },
]
export const fig655: Proof[] = [
  {
    given: 'The half circle ABC has the centre O and the radius r. OB ⊥ AC. AEB is the half circle with the diameter AB.',
    prove: 'The moon between the arcs AEB and AFB is as large as ∆AOB.',
    rows: [
      [r`$AB^2 = r^2 + r^2 = 2r^2$`, BP],
      [r`The half circle AEB has the area $\frac{1}{2}\pi\left(\frac{AB}{2}\right)^2 = \frac{\pi \times 2r^2}{8} = \frac{\pi r^2}{4}$`, 'Its radius is AB/2'],
      [r`The quarter circle OAFB has the area $\frac{\pi r^2}{4}$ too`, '∠AOB = 90°'],
      ['moon = half circle AEB − segment AFB', 'The segment lies between the chord AB and the arc AFB'],
      ['∆AOB = quarter circle − segment AFB', 'The same segment'],
      ['So the moon and ∆AOB have the same area', 'Equal areas minus the same area'],
    ],
  },
]
