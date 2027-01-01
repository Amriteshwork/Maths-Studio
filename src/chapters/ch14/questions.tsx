import { build, choice, parts, text, yesNo } from '../../components/parts'
import { polyEquals } from '../../lib/checkers'
import { cuboidIn, estimate, piIs, ratioIs, valueIs } from './checks'
import { ids } from './ids'
import * as S from './solutionData'

const PI = 'number or kπ'
const RATIO = 'like 2:3'
const EST = 'your estimate'

export const ex141 = build(S.ex141, ids.ex141, [
  [parts(text('Side of the cube, in cm:', valueIs(4)), text('Total surface area, in cm²:', valueIs(96))), ['Which number multiplied by itself three times gives 64?']],
  [parts(text('Small cubes along one edge:', valueIs(10)), text('Small cubes in the box:', valueIs(1000))), ['2 m = 200 cm']],
  [parts(text('Number of boxes:', valueIs(4000))), ['How many boxes fit along the length, the width and the height?']],
  [parts(text('Surface area, in cm²:', valueIs(250))), ['Each cube has the side 5 cm.', 'The cuboid measures 10 cm × 5 cm × 5 cm.']],
  [parts(text('Number of small cubes:', valueIs(64)), text('Surface areas, original : all small cubes =', ratioIs(1, 4), RATIO)), ['Each small cube has the surface area 6 cm².']],
  [parts(text('Volume, in cm³:', valueIs(30))), ['The areas are lw, wh and hl. What is their product?', 'The product is V².']],
  [parts(text('(i) Three faces painted:', valueIs(8)), text('(ii) Two faces painted:', valueIs(36)), text('(iii) One face painted:', valueIs(54)), text('(iv) No face painted:', valueIs(27))), ['Use the painted cube above.', 'All four numbers together must give 125.']],
  [
    parts(
      text('One such cuboid:', cuboidIn([[1, 2, 16], [2, 4, 7]], 'Its surface area is not 100 cm². Check lw + wh + lh = 50.'), 'three edges'),
      text('How many such cuboids are there?', valueIs(2)),
      text('The one whose smallest edge is 2:', cuboidIn([[2, 4, 7]], 'Try l = 2: (w + 2)(h + 2) = 54.'), 'three edges'),
    ),
    ['lw + wh + lh = 50', 'Let l be the smallest edge. Why can l not be 5 or more?', '(w + l)(h + l) = 50 + l²'],
  ],
])

export const ex142 = build(S.ex142, ids.ex142, [
  [parts(text('Curved surface areas, A : B =', ratioIs(1, 1), RATIO), text('Volumes, A : B =', ratioIs(1, 2), RATIO)), ['Let A have the radius r and the height h.', 'B has the radius 2r and the height h/2.']],
  [parts(text('(a) Volumes:', ratioIs(2, 3), RATIO), text('(b) Curved surface areas:', ratioIs(1, 1), RATIO)), ['Radii 2x and 3x, heights 3y and 2y.']],
  [parts(choice('The volume is', ['$\\pi r^3$', '$\\frac{\\pi r^3}{2}$', '$\\frac{\\pi r^3}{4}$', '$\\frac{4}{3}\\pi r^3$'], 2, 'Here r is the edge of the cube. What is the radius of the cylinder?')), ['The diameter of the cylinder is r.']],
  [parts(text('$x$ = (two decimals)', valueIs(2100 / 121, 0.0065))), ['The base area is multiplied by 1.1 × 1.1 = 1.21.', 'The height must be multiplied by 1 ÷ 1.21.']],
  [parts(text('(i) Volume of the cube, in cm³:', valueIs(1728)), text('(ii) Volume of one rod, in cm³:', piIs(48), PI), text('(iii) Complete rods:', valueIs(11))), ['Divide the volumes. Should you round up or down?']],
])

export const ex143 = build(S.ex143, ids.ex143, [
  [parts(text('Total surface area, in m²:', piIs(396), PI)), ['The radius is 12 m, not 24 m.']],
  [parts(text('Curved surface area, in cm²:', piIs(70), PI)), ['πrl']],
  [parts(text('Slant height, in cm:', valueIs(20)), text('Curved surface area, in cm²:', piIs(240), PI), text('Total surface area, in cm²:', piIs(384), PI)), ['l² = h² + r²']],
  [parts(text('Radius, in cm:', valueIs(10, 0.01))), ['Take π ≈ 3.14.']],
  [parts(text('(i) Radius, in cm:', valueIs(7, 0.01)), text('(ii) Total surface area, in cm²:', valueIs(462, 0.6))), ['Take π ≈ 22/7.', 'For (ii), add the area of the base.']],
  [parts(text('Area for 10 caps, in cm²:', piIs(1750), PI)), ['Find the slant height first.', 'A cap has no base.']],
  [parts(text('Length of the tarpaulin, in m:', valueIs(63, 0.07))), ['Find the slant height, and then the curved surface area.', 'Length × 3 m = area. Then add 0.2 m.']],
  [parts(text('Volume, in cm³:', piIs(96), PI), text('Curved surface area, in cm²:', piIs(60), PI)), ['Which side is the height? Which is the slant height?']],
  [parts(text('Fraction of the cup:', valueIs(1 / 8), 'a fraction')), ['If the depth is half, the radius of the water is also half.']],
])

export const ex144 = build(S.ex144, ids.ex144, [
  [parts(text('Surface area, in cm²:', piIs(1.96), PI)), ['4πr²']],
  [parts(text('The larger volume is how many times the smaller one?', valueIs(8)), text('Radius of the larger sphere, in cm:', valueIs(5))), ['Which number has the cube 8?', 'The smaller radius is 2.5 cm.']],
  [parts(text('Surface areas, moon : earth =', ratioIs(1, 16), RATIO)), ['The radius is 4 times as large. What happens to the area?']],
  [parts(text('(i) Curved surface area, in cm²:', piIs(882), PI), text('(ii) Total surface area, in cm²:', piIs(1323), PI)), ['Half a sphere, and then add the circle.']],
  [parts(text('Volume of the liquid, in cm³:', valueIs(488))), ['Box minus 16 spheres.', 'The box has 1024 cm³.']],
  [parts(text('By which number is the volume multiplied?', valueIs(1.331)), choice('Why does this show the result?', ['1.331 = 1 + 0.331, so 33.1% is added', '1.331 is more than 10%', '3 × 10% + 3.1% is a rule for all solids'], 0, 'Compare the new volume with the old volume.')), ['1.1 × 1.1 × 1.1']],
  [parts(text('$x$ =', valueIs(20))), ['The volume is multiplied by 1.728.', '12 × 12 × 12 = 1728']],
  [parts(text('Radius of the dome, in m:', valueIs(5.6, 0.01)), text('Cost, in ₹:', valueIs(197120, 420))), ['2πr = 35.2', '1 m² = 10,000 cm², so 1 m² costs ₹1000.']],
])

export const exEnd = build(S.exEnd, ids.end, [
  [parts(text('Volume of the container, in cm³:', valueIs(3000)), text('Number of scoops, about:', estimate(15, 110), EST)), ['What is the radius of a scoop?']],
  [parts(text('Unit cubes to be added:', polyEquals({ 2: 3, 1: 3, 0: 1 }, 'a'), 'an expression in a')), ['(a + 1)³ − a³']],
  [parts(text('(i) Water in a lifetime, in m³, about:', estimate(25, 150), EST), yesNo('Is this enough to fill a classroom of 144 m³, at 2.5 litres a day for 70 years?', false, 'Compare 64 m³ with 144 m³.'), text('(ii) Number of bricks, about:', estimate(2500, 30000), EST)), ['1 m³ = 1000 litres', 'How thick are the walls? How large is one brick with its mortar?']],
  [parts(choice('More chocolate:', ['Option (A)', 'Option (B)'], 0, 'Work out both volumes in mm³.')), ['50 × 50 × 50 and 100 × 10 × 10 × 10']],
  [parts(text('Area, in km², about:', estimate(700, 9000), EST)), ['About 8.2 billion people, and about 4 people on each square metre.', '1 km² = 10,00,000 m²']],
  [parts(text('Milk, in litres:', valueIs(739.2, 0.95))), ['The radius is 3.5 cm.', 'One glass holds 462 cm³.']],
  [parts(text('Height of the cone, in cm:', valueIs(3)), text('Volume of the cone, in cm³:', piIs(16), PI)), ['4π × 5² = 5 × π × 4 × l']],
  [parts(text('(i) Jupiter : Earth, about ___ : 1', valueIs(1321.3, 12)), text('(ii) Sun : Earth, about ___ : 1', valueIs(1302710, 14000))), ['Cube the ratio of the radii.']],
  [parts(text('Radius r. Height of the smallest cylinder = ___ × r', valueIs(2)), choice('Its volume is', ['$\\pi r^3$', '$2\\pi r^3$', '$4\\pi r^3$'], 1, 'πr² × height'), text('Sphere ÷ cylinder =', valueIs(2 / 3, 0.004), 'a fraction')), ['The sphere must fit from bottom to top.']],
  [parts(text('Height of the string above the Earth, in cm:', valueIs(15.915, 0.1)), choice('For the Moon, Jupiter and a volleyball the height is', ['smaller for small balls', 'the same', 'larger for small balls'], 1, 'Does the radius appear in your result?')), ['2π(R + x) = 2πR + 1']],
  [parts(choice('Area of the square base:', ['$r^2$', '$2r^2$', '$4r^2$'], 1, 'The diagonal of the square is 2r.'), choice('Pyramid : cylinder =', ['$2 : 3\\pi$', '$1 : 3$', '$1 : \\pi$', '$2 : \\pi$'], 0, 'Do not forget the factor 1/3.')), ['a² + a² = (2r)²']],
  [
    parts(
      choice('(i)', ['1', '$lwh + 1$', '$wh$', '$lw$', '$lh$'], 2, 'In (i): which face gets a new layer?'),
      choice('(ii)', ['1', '$\\pi r^2h$', '$\\pi r^2$', '$2\\pi rh + 2\\pi h$', '$2\\pi rh + \\pi h$'], 4, 'In (ii): expand (r + 1)².'),
      choice('(iii) The volume decreases by', ['$\\frac{4}{3}\\pi$', '$\\frac{4}{3}\\pi(3r^2 - 3r + 1)$', '$\\frac{4}{3}\\pi(3r^2 + 3r + 1)$'], 1, 'In (iii): expand (r − 1)³, and watch the signs.'),
    ),
    ['Change = new volume − old volume.'],
  ],
  [parts(choice('$S$ =', ['$6V^2$', '$6\\left(\\sqrt[3]{V}\\right)^2$', '$6\\sqrt[3]{V}$', '$\\left(\\sqrt[3]{6V}\\right)^2$'], 1, 'Test your formula with V = 64 and S = 96.')), ['What is the side of the cube?']],
  [parts(choice('$V$ =', ['$\\left(\\frac{S}{6}\\right)^3$', '$\\sqrt{\\frac{S}{6}}$', '$\\left(\\sqrt{\\frac{S}{6}}\\right)^3$', '$\\frac{S^3}{6}$'], 2, 'Test your formula with S = 96 and V = 64.')), ['S = 6a²']],
  [parts(text('Number of marbles:', valueIs(48))), ['The water must rise by 4 cm.', 'Volume of a marble: 4π/3 cm³.']],
  [parts(text('Volume of ink, in cm³, about:', estimate(0.1, 3), EST)), ['The refill is a thin cylinder. Measure its length and its width.']],
  [parts(text('(i) Number of chapatis, about:', estimate(12, 50), EST), text('(ii) Edible part, in cm³, about:', estimate(100, 2500), EST)), ['How large is the ball of dough for one chapati?', 'Large sphere minus small sphere.']],
  [parts(text('(i) Area of all the sheets, in m², about:', estimate(2, 9), EST), yesNo('Do they cover the classroom floor?', false, 'A classroom has 40 m² or more.'), text('(ii) Number of books, about:', estimate(400000, 1700000), EST)), ['Two pages are one sheet.', '1 ft³ ≈ 28,317 cm³']],
  [parts(text('Side of the cube, in m, about:', estimate(700, 2600), EST)), ['How much space does one person need?', 'Take the cube root of the total volume.']],
  [parts(choice('(i) With the radius $R$ and the volume $W$ of the water, the thickness is', ['$\\sqrt[3]{R^3 + \\frac{3W}{4\\pi}} - R$', '$\\sqrt[3]{\\frac{3W}{4\\pi}}$', '$\\frac{W}{\\pi R^2}$'], 0, 'Water = large sphere − Earth.'), text('(ii) Thickness, in km:', valueIs(2.7044, 0.055))), ['Let t be the thickness. The large sphere has the radius R + t.']],
  [parts(text('Start with 9 × 10 × 12. Find a cuboid with half the volume and twice the surface area:', cuboidIn([[1, 6, 90]], 'We need the volume 540 and the surface area 1272.'), 'three edges')), ['Volume 540, surface area 1272. Try 1 as the smallest edge.', 'Then w × h = 540 and w + h = 96.']],
  [{ kind: 'self' }, ['Draw a floor plan first.', 'Rooms are cuboids. What solid is the roof?']],
])
