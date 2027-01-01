import type { Proof } from '../../components/WorkedSolutions'

const r = String.raw

export const fractionSides: Proof[] = [
  {
    given: 'A cuboid whose edges l, w, h are fractions.',
    prove: 'Its volume is l × w × h.',
    construction: r`Write the edges with a common denominator n: $l = \frac{a}{n}$, $w = \frac{b}{n}$, $h = \frac{c}{n}$. Cut a unit cube, and also the cuboid, into small cubes of side $\frac{1}{n}$.`,
    rows: [
      ['The unit cube contains n × n × n = n³ small cubes', 'n along each edge'],
      [r`So each small cube has the volume $\frac{1}{n^3}$`, 'They are equal, and together they have the volume 1'],
      ['The cuboid contains a × b × c small cubes', 'a, b and c of them fit along the edges'],
      [r`Its volume is $\frac{abc}{n^3} = \frac{a}{n} \times \frac{b}{n} \times \frac{c}{n} = l \times w \times h$`, 'Number of cubes × volume of one cube'],
    ],
  },
]

export const cubeLeast: Proof[] = [
  {
    given: 'A cuboid with edges l, w, h and a cube with side a. Both have the same volume: lwh = a³.',
    prove: 'The surface area of the cuboid is at least 6a², and it is equal to 6a² only for the cube.',
    construction: 'Let x, y, z be the positive numbers with x³ = lw, y³ = wh and z³ = hl.',
    rows: [
      ['x³y³z³ = (lwh)² = (a³)² = (a²)³, so xyz = a²', 'Multiply, and take the cube root'],
      [r`$x^3 + y^3 + z^3 - 3xyz = \frac{1}{2}(x + y + z)[(x - y)^2 + (y - z)^2 + (z - x)^2]$`, 'A known identity; multiply out to check'],
      ['The right side is not negative', 'x + y + z > 0, and squares are never negative'],
      ['x³ + y³ + z³ ≥ 3xyz, so lw + wh + hl ≥ 3a²', 'Put in the values'],
      ['Surface area = 2(lw + wh + hl) ≥ 6a²', 'Multiply by 2'],
      ['We have “=” only if x = y = z, so lw = wh = hl, and l = w = h', 'All three squares must be 0'],
    ],
  },
]

export const cuboid100: Proof[] = [
  {
    given: 'Whole numbers l ≤ w ≤ h with 2(lw + wh + lh) = 100.',
    prove: 'The only solutions are 1, 2, 16 and 2, 4, 7.',
    rows: [
      ['lw + wh + lh = 50', 'Divide by 2'],
      ['3l² ≤ 50, so l is 1, 2, 3 or 4', 'Each of the three products is at least l × l'],
      ['(w + l)(h + l) = wh + lw + lh + l² = 50 + l²', 'Multiply out, and use the first line'],
      ['l = 1: (w + 1)(h + 1) = 51 = 3 × 17. So w = 2 and h = 16', 'The other product 1 × 51 would give w = 0'],
      ['l = 2: (w + 2)(h + 2) = 54 with w + 2 ≥ 4. Only 6 × 9 is possible. So w = 4 and h = 7', 'The pairs are 1 × 54, 2 × 27, 3 × 18, 6 × 9; w ≥ l = 2'],
      ['l = 3: (w + 3)(h + 3) = 59. This is impossible', '59 is prime, and both factors are at least 6'],
      ['l = 4: (w + 4)(h + 4) = 66 with w + 4 ≥ 8. This is impossible', 'The smaller factor of 66 is 1, 2, 3 or 6'],
      ['There are exactly two cuboids', 'We have checked every possible l'],
    ],
  },
]

export const coneSurface: Proof[] = [
  {
    given: 'A right circular cone with base radius r and slant height l.',
    prove: 'Its curved surface area is πrl.',
    construction: 'Cut the cone along a slant edge, and unroll it. This gives a sector with radius l.',
    rows: [
      ['The arc of the sector is 2πr', 'It was the edge of the base'],
      ['The full circle with radius l has the circumference 2πl and the area πl²', 'Formulas for the circle'],
      [r`So the sector is the part $\frac{2\pi r}{2\pi l} = \frac{r}{l}$ of the full circle`, 'The arc and the area of a sector are the same part of the circle'],
      [r`Its area is $\frac{r}{l} \times \pi l^2 = \pi rl$`, 'Cancel l'],
    ],
  },
]

export const sumOfSquares: Proof = {
  given: 'A whole number n ≥ 1.',
  prove: r`$1^2 + 2^2 + \ldots + n^2 = \frac{n(n + 1)(2n + 1)}{6}$`,
  rows: [
    ['(k + 1)³ − k³ = 3k² + 3k + 1', 'Multiply out (this is end-of-chapter Question 2)'],
    ['Write this line for k = 1, 2, …, n, and add all the lines', 'Then the left side can be simplified'],
    ['Left side: (n + 1)³ − 1', 'All the other cubes cancel: 2³ − 1³ + 3³ − 2³ + …'],
    [r`Right side: $3S + 3 \times \frac{n(n + 1)}{2} + n$, where S is the sum of the squares`, r`$1 + 2 + \ldots + n = \frac{n(n + 1)}{2}$`],
    [r`$3S = (n + 1)^3 - (n + 1) - \frac{3n(n + 1)}{2}$`, 'Solve for 3S; −1 − n = −(n + 1)'],
    [r`$3S = \frac{(n + 1)[2(n + 1)^2 - 2 - 3n]}{2} = \frac{(n + 1)(2n^2 + n)}{2}$`, 'Take out n + 1'],
    [r`$S = \frac{n(n + 1)(2n + 1)}{6}$`, 'Take out n, and divide by 3'],
  ],
}

export const coneThird: Proof[] = [
  sumOfSquares,
  {
    given: 'A cone with base radius r, height h and volume V. Let C = πr²h be the volume of the cylinder around it.',
    prove: r`$V = \frac{1}{3}C$`,
    construction: 'Cut the height into n equal parts. Number the cuts from the apex: 1, 2, …, n.',
    rows: [
      [r`At cut k the cone has the radius $\frac{k}{n} \times r$`, 'Similar triangles'],
      [r`The part between cuts k − 1 and k lies inside a flat cylinder of volume $\pi\left(\frac{kr}{n}\right)^2 \times \frac{h}{n} = \frac{k^2}{n^3}C$`, 'Its largest radius is the one at cut k'],
      [r`It contains a flat cylinder of volume $\frac{(k - 1)^2}{n^3}C$`, 'Its smallest radius is the one at cut k − 1'],
      [r`$V < \frac{1^2 + 2^2 + \ldots + n^2}{n^3}C = \frac{(n + 1)(2n + 1)}{6n^2}C$`, 'Add all the outer cylinders, and use the sum of squares'],
      [r`$V > \frac{(n - 1)(2n - 1)}{6n^2}C$`, 'The same for the inner cylinders, with n − 1 in place of n'],
      [r`$\frac{1}{3}C$ also lies between these two numbers`, '(n − 1)(2n − 1) < 2n² < (n + 1)(2n + 1)'],
      [r`The two numbers differ by $\frac{6n}{6n^2}C = \frac{C}{n}$. So V and $\frac{1}{3}C$ differ by less than $\frac{C}{n}$, for every n`, 'Both lie in the same gap'],
      [r`So $V = \frac{1}{3}C$`, r`If they were different, we could choose n so large that $\frac{C}{n}$ is smaller than their difference`],
    ],
  },
]

export const pyramidThird: Proof[] = [
  {
    given: 'A solid with any flat base of area B, whose points are all joined to an apex at the height h above the base.',
    prove: r`$V = \frac{1}{3}Bh$`,
    construction: 'Cut the height into n equal parts, and number the cuts from the apex, as for the cone.',
    rows: [
      [r`The slice at cut k is a smaller copy of the base. All its lengths are multiplied by $\frac{k}{n}$`, 'Similar triangles with the corner at the apex'],
      [r`Its area is $\frac{k^2}{n^2}B$`, 'Areas change with the square of the lengths'],
      [r`The slices have the same areas as the slices of a cone with base area B and height h`, 'The area depends only on B, k and n'],
      ['So both solids have the same volume', 'Cavalieri’s principle: equal height, and equal areas at every height'],
      [r`$V = \frac{1}{3}Bh$`, 'Volume of the cone'],
    ],
  },
]

export const halfCup: Proof[] = [
  {
    given: 'A cone-shaped cup with radius R and depth H. The water has the depth H/2.',
    prove: 'The water fills 1/8 of the cup.',
    construction: 'Cut the cup down the middle. We get a right triangle with the sides H and R, and inside it a smaller one for the water.',
    rows: [
      ['The two triangles are similar', 'Both have a right angle, and they share the angle at the tip'],
      [r`$\frac{\text{radius of the water}}{R} = \frac{H/2}{H} = \frac{1}{2}$`, 'Sides of similar triangles'],
      [r`Water $= \frac{1}{3}\pi\left(\frac{R}{2}\right)^2 \times \frac{H}{2}$`, 'Volume of a cone'],
      [r`$= \frac{1}{8} \times \frac{1}{3}\pi R^2H$`, r`$\frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{8}$`],
      ['This is 1/8 of the cup', 'The cup holds one third of πR²H'],
    ],
  },
]

export const sphereVolume: Proof[] = [
  {
    given: 'A hemisphere with radius r. Beside it stands a cylinder with radius r and height r. A cone with its tip at the centre of the cylinder’s base and its opening at the top is cut out of it.',
    prove: r`The hemisphere has the volume $\frac{2}{3}\pi r^3$, and the sphere $\frac{4}{3}\pi r^3$.`,
    construction: 'Cut both solids at the same height y above the base.',
    rows: [
      ['The slice of the hemisphere is a disc with radius s, where s² = r² − y²', 'Baudhāyana–Pythagoras theorem; the radius r is the hypotenuse'],
      ['Its area is π(r² − y²)', 'Area of a circle'],
      ['The slice of the other solid is a ring. Its outer radius is r, and its inner radius is y', 'The cone has equal height and radius, so its radius at height y is y'],
      ['The ring has the area πr² − πy² = π(r² − y²)', 'Large disc minus small disc'],
      ['So the two solids have equal volumes', 'Cavalieri’s principle: equal areas at every height'],
      [r`Hemisphere $= \pi r^2 \times r - \frac{1}{3}\pi r^2 \times r = \frac{2}{3}\pi r^3$`, 'Cylinder minus cone'],
      [r`Sphere $= 2 \times \frac{2}{3}\pi r^3 = \frac{4}{3}\pi r^3$`, 'Two hemispheres'],
    ],
  },
]

export const sphereSurface: Proof[] = [
  {
    given: 'A sphere with radius r, volume V and surface area A.',
    prove: 'A = 4πr²',
    construction: 'Divide the surface into very many tiny regions, and join each region to the centre.',
    rows: [
      ['The sphere is filled by thin pyramids. They all have the height r', 'The tiny regions are almost flat, and the finer we divide, the better this becomes'],
      [r`$V = \frac{1}{3}r \times$ (sum of all the bases) $= \frac{1}{3}rA$`, 'Volume of a pyramid'],
      [r`$\frac{1}{3}rA = \frac{4}{3}\pi r^3$`, 'We already know V from the slices'],
      ['A = 4πr²', r`Multiply by 3, and divide by r`],
    ],
  },
]

export const grow33: Proof[] = [
  {
    given: 'A sphere with radius r. The radius is increased by 10 percent.',
    prove: 'The volume increases by 33.1 percent.',
    rows: [
      ['The new radius is 1.1r', '10 percent of r is 0.1r'],
      [r`New volume $= \frac{4}{3}\pi(1.1r)^3 = 1.1^3 \times \frac{4}{3}\pi r^3$`, 'Power of a product'],
      ['1.1³ = 1.331', '1.1 × 1.1 = 1.21 and 1.21 × 1.1 = 1.331'],
      ['New volume = 1.331 × old volume', 'Substitute'],
      ['The increase is 0.331 × old volume, which is 33.1 percent', 'Subtract the old volume'],
    ],
  },
]

export const twoThirds: Proof[] = [
  {
    given: 'A sphere with radius r inside a cylinder.',
    prove: 'The smallest such cylinder has radius r and height 2r, and the sphere fills 2/3 of it.',
    rows: [
      ['The radius of the cylinder is at least r', 'Seen from above, the sphere is a disc with radius r, and it must fit into the base'],
      ['The height of the cylinder is at least 2r', 'From its lowest to its highest point, the sphere measures 2r'],
      ['The cylinder with radius r and height 2r is large enough', 'The sphere touches the base, the top and the curved surface'],
      ['So the smallest cylinder has the volume πr² × 2r = 2πr³', 'V = πr²h'],
      [r`$\frac{\text{sphere}}{\text{cylinder}} = \frac{\frac{4}{3}\pi r^3}{2\pi r^3} = \frac{2}{3}$`, 'Cancel πr³'],
    ],
  },
]

export const stringGap: Proof[] = [
  {
    given: 'A ball with radius R (in metres). One string fits tightly around its equator. A second string is 1 m longer, and forms a circle at the height x above the ground.',
    prove: r`$x = \frac{1}{2\pi}$, whatever R is.`,
    rows: [
      ['The first string has the length 2πR', 'Circumference of a circle'],
      ['The second string has the length 2π(R + x)', 'Its radius is R + x'],
      ['2π(R + x) = 2πR + 1', 'It is 1 m longer'],
      ['2πx = 1', 'Open the bracket; 2πR cancels'],
      [r`$x = \frac{1}{2\pi} \approx 0.159$ m. R does not appear in the result`, 'Divide by 2π'],
    ],
  },
]

export const pyramidRatio: Proof[] = [
  {
    given: 'A cylinder with radius r and height h. A square pyramid has its base corners on the edge of the cylinder’s base, and its apex on the top of the cylinder.',
    prove: 'Volume of the pyramid : volume of the cylinder = 2 : 3π',
    construction: 'Draw a diagonal of the square base.',
    rows: [
      ['The diagonal is a diameter of the circle, so its length is 2r', 'The angle of the square at the circle is 90°, and only a diameter is seen under a right angle'],
      ['If a is the side of the square, then a² + a² = (2r)²', 'Baudhāyana–Pythagoras theorem'],
      ['a² = 2r²', 'Divide 4r² by 2'],
      ['The height of the pyramid is h', 'Its apex lies on the top of the cylinder'],
      [r`Pyramid $= \frac{1}{3} \times 2r^2 \times h$`, 'V = one third of base × height'],
      [r`$\frac{\text{pyramid}}{\text{cylinder}} = \frac{\frac{2}{3}r^2h}{\pi r^2h} = \frac{2}{3\pi}$`, 'Cancel r²h'],
    ],
  },
]

export const alwaysPossible: Proof[] = [
  {
    given: 'A cuboid with volume V and surface area S.',
    prove: 'There is a cuboid with volume V/2 and surface area 2S.',
    construction: r`Take a cuboid with a square base of side x and the height $\frac{V}{2x^2}$.`,
    rows: [
      [r`Its volume is $x^2 \times \frac{V}{2x^2} = \frac{V}{2}$, for every x`, 'Base × height'],
      [r`Its surface area is $2x^2 + 4x \times \frac{V}{2x^2} = 2x^2 + \frac{2V}{x}$`, 'Two squares and four rectangles'],
      ['If it is a cube, its surface area is less than S', 'The cube with volume V/2 has less surface than the cube with volume V, and that cube has at most S'],
      ['If x is very large, its surface area is more than 2S', '2x² becomes as large as we like'],
      ['While x grows, the surface area changes without jumps. So for some x it is exactly 2S', 'It starts below 2S and ends above 2S'],
    ],
  },
]
