import { build, choice, parts, text, yesNo } from '../../components/parts'
import { isosceles, num, placed, pointIs, pointsAre, rightWith, rootIs } from './checks'
import { ids } from './ids'
import { BATHROOM, DINING, type Box } from './room'
import * as S from './solutionData'

const PT = 'like (3, -4)'
const TWO = 'like (3, 0), (0, 3)'
const FOUR = 'four points: (0, 0), (2, 0), ...'
const SHOWER_BOX: [Box, string] = [[-6, 6, -2, 9], 'This space is in the showering area.']

export const ex11 = build(S.ex11, ids.ex11, [
  [parts(text('Distance from the left wall, in ft:', num(8)), text('Distance from the x-axis, in ft:', num(0))), ['Where does the door begin on the x-axis?']],
  [parts(text('D₁ =', pointIs(8, 0), PT)), ['x comes first. On the x-axis, y is 0.']],
  [parts(text('Width of the door, in ft:', num(3.5)), yesNo('Is it comfortable?', true, 'Most room doors are about 3 ft wide.'), yesNo('Can a person in a wheelchair enter easily?', true, 'A wheelchair is about 65 to 70 cm wide. The door is about 107 cm wide.')), ['Subtract the x-coordinates.']],
  [parts(text('Width of the bathroom door, in ft:', num(2.5)), choice('Compared with the room door it is', ['narrower', 'wider', 'equally wide'], 0, 'Compare the two widths.')), ['Both ends lie on the y-axis. Subtract the y-coordinates.']],
])

export const ex12 = build(S.ex12, ids.ex12, [
  [
    parts(
      text('(i) The fourth foot:', pointIs(8, 7), PT),
      yesNo('(ii) Is it a good spot?', true, 'Does the table touch the bed, a wall or a door? Try it in the picture above.'),
      text('(iii) Width, in ft:', num(2)),
      text('Length, in ft:', num(3)),
      yesNo('Can we find the height?', false, 'The plan shows only the floor.'),
    ),
    ['In the rectangle, each x-coordinate and each y-coordinate appears twice.'],
  ],
  [
    parts(text('How far does the door reach from its hinge, in ft?', num(2.5)), text('How far is the wardrobe from the y-axis, in ft?', num(3)), yesNo('Will the door hit the wardrobe?', false, 'Compare the two numbers.'), text('The widest door that does not hit, in ft:', num(3))),
    ['The free end of the door moves on a circle around B₁.'],
  ],
  [
    parts(
      text('(i) F =', pointIs(0, 9), PT),
      text('R =', pointIs(-6, 9), PT),
      text('P =', pointIs(-6, 0), PT),
      choice('(ii) The showering area is a', ['rectangle', 'parallelogram', 'trapezium', 'triangle'], 2, 'Which sides are parallel? Are they equally long?'),
      text('S =', pointIs(-6, 6), PT),
      text('H =', pointIs(-3, 6), PT),
      text('W =', pointIs(-2, 9), PT),
      text('(iii) Corners of your washbasin space:', placed(3, 2, BATHROOM, [SHOWER_BOX]), FOUR),
      text('Corners of your toilet space:', placed(2, 3, BATHROOM, [SHOWER_BOX]), FOUR),
    ),
    ['To the left of the y-axis, x is negative.', 'For (iii), choose one corner. Then go 3 ft in one direction and 2 ft in the other. Check yourself that the two spaces do not overlap.'],
  ],
  [
    parts(text('(i) The two corners that are not P and A:', pointsAre([[12, -15], [-6, -15]]), TWO), text('The centre of the dining room:', pointIs(3, -7.5), PT), text('(ii) The four feet of the table:', placed(5, 3, DINING, [], [3, -7.5]), FOUR)),
    ['The dining room lies below the x-axis.', 'From the centre go 2.5 ft and 1.5 ft in both directions.'],
  ],
])

export const exEnd = build(S.exEnd, ids.end, [
  [parts(text('x-coordinate:', num(0)), text('y-coordinate:', num(0))), ['This point has a name: the origin.']],
  [
    parts(text('The x-coordinate of H:', num(-5)), choice('The y-coordinate of H', ['is also −5', 'can be any number', 'is 0'], 1, 'The line goes up and down without end.'), choice('H can lie', ['in Quadrants I and IV', 'in Quadrants II and III, or on the x-axis', 'only in Quadrant II'], 1, 'x is negative. What can the sign of y be?')),
    ['All points on a line parallel to the y-axis are equally far from the y-axis.'],
  ],
  [
    parts(choice('(i) Perpendicular sides:', ['RA and AM', 'AM and MP', 'MP and PR'], 1, 'Look for equal x-coordinates and equal y-coordinates.'), choice('(ii) Parallel to the x-axis is', ['RA', 'AM', 'PR'], 1, 'Which two points have the same y-coordinate?'), choice('(iii) Mirror images are', ['M and P, in the x-axis', 'M and P, in the y-axis', 'A and R, in the x-axis'], 0, 'Which coordinate changes its sign?')),
    ['Write the four points below each other, and compare.'],
  ],
  [parts(text('Your points I and N:', rightWith([5, -6]), 'like (1, 2), (3, 4)')), ['Keep x = 5 for one point, and y = −6 for the other.']],
  [parts(choice('Without negative numbers we would have only', ['Quadrant I with its edges', 'Quadrants I and II', 'the two axes'], 0, 'Which signs are left?'), yesNo('Could we locate all points of the plane?', false, 'What about a point to the left of O?')), ['Where are the negative numbers on the axes?']],
  [parts(text('MA =', num(5)), text('AG =', num(10)), text('MG =', num(15)), yesNo('Do the points lie on one line?', true, 'Compare MA + AG with MG.')), ['Use the distance formula three times.']],
  [parts(text('RB =', num(5)), text('BC =', rootIs(85), 'like √29 or 5.39'), text('RC =', rootIs(202), 'like √29 or 5.39'), yesNo('Do the points lie on one line?', false, 'Use four decimals: 5 + 9.2195 and 14.2127.')), ['Do not round too early!']],
  [parts(text('(i) The two other corners:', isosceles('right'), TWO), text('(ii) The corners in Quadrants III and IV:', isosceles('III and IV'), 'like (-1, -2), (3, -4)')), ['Use the axes for the right angle.', 'Use a mirror image for two equal sides.']],
  [
    parts(
      yesNo('1. S (−3, 0), M (0, 0), T (3, 0)', true, 'In row 1, compare SM and MT.'),
      yesNo('2. S (2, 3), M (3, 4), T (4, 5)', true, 'In row 2, find SM, MT and ST.'),
      yesNo('3. S (0, 0), M (0, 5), T (0, −10)', false, 'In row 3, is M between S and T?'),
      yesNo('4. S (−8, 7), M (0, −2), T (6, −3)', false, 'In row 4, find SM² and MT².'),
      choice('The connection: each coordinate of the midpoint is', ['the sum of the two ends', 'the average of the two ends', 'the difference of the two ends'], 1, 'Test it with row 2.'),
    ),
    ['M must lie on the segment, and SM = MT.'],
  ],
  [parts(text('B =', pointIs(-17, 6), PT)), ['How do you get from A to M? Do the same step again.']],
  [parts(text('P =', pointIs(8, 4), PT), text('Q =', pointIs(12, 1), PT)), ['P is the midpoint of AQ, and Q is the midpoint of PB.', 'Or divide the way from A to B into three equal steps.']],
  [parts(text('(i) Radius of K:', rootIs(65), 'like √29 or 5.39'), choice('(ii) D lies', ['within the circle', 'on the circle', 'outside the circle'], 0, 'Compare OD² with 65.'), choice('E lies', ['within the circle', 'on the circle', 'outside the circle'], 2, 'Compare OE² with 65.')), ['Find OA², OB² and OC².']],
  [parts(text('The three corners, in any order:', pointsAre([[1, 7], [-1, -1], [11, 3]]), 'like (1, 2), (3, 4), (5, 6)')), ['Twice a midpoint is the sum of the two ends.', 'Add the three equations for x. Then do the same for y.']],
  [parts(text('(a) Number of crossings called (4, 3):', num(1)), text('(b) Number of crossings called (3, 4):', num(1)), yesNo('Are (4, 3) and (3, 4) the same crossing?', false, 'The first number is the N–S street.')), ['In how many points do two perpendicular lines meet?']],
  [parts(yesNo('(i) Does any part of a circle lie outside the screen?', false, 'Find the smallest and the largest x and y of each circle.'), text('(ii) Distance AB, in pixels:', num(170)), text('Sum of the radii:', num(180)), yesNo('Do the circles intersect?', true, 'The distance lies between the difference and the sum of the radii.')), ['Add and subtract the radius from the coordinates of the centre.']],
  [parts(text('Length of each side:', rootIs(10), 'like √29 or 5.39'), text('Length of each diagonal:', rootIs(20), 'like √29 or 5.39'), yesNo('Is ABCD a square?', true, 'Are the sides equal? Is 10 + 10 = 20?'), text('Area, in square units:', num(10))), ['Four equal sides alone are not enough.']],
])
