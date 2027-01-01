/** Propositions of the form "If x, then y", with the truth of the statement and of its converse. */
export interface Prop {
  x: string
  y: string
  /** The same two parts worded for the converse "If cx, then cy" (the noun comes first again). */
  cx?: string
  cy?: string
  p: boolean
  c: boolean
  whyP: string
  whyC: string
}

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
export const ifThen = (x: string, y: string) => `If ${x}, then ${y}.`
/** The converse, in natural wording. */
export const converseOf = (p: Prop): [string, string] => [p.cx ?? p.y, p.cy ?? p.x]

export const BANK: Prop[] = [
  { x: 'it rains', y: 'the road is wet', p: true, c: false, whyP: 'Rain falls on the road and wets it.', whyC: 'A tanker may have spilled water on the road.' },
  { x: 'two sides of a triangle are equal', y: 'the angles opposite those sides are equal', cx: 'two angles of a triangle are equal', cy: 'the sides opposite those angles are equal', p: true, c: true, whyP: 'This was proved in an earlier grade.', whyC: 'The altitude from the third vertex makes two congruent triangles.' },
  { x: 'a number is a multiple of 10', y: 'its last digit is 0', cx: 'the last digit of a number is 0', cy: 'the number is a multiple of 10', p: true, c: true, whyP: 'Multiplying by 10 puts a 0 at the end.', whyC: 'A number ending in 0 is 10 times the number without that 0.' },
  { x: 'two triangles are congruent', y: 'they have the same area', cx: 'two triangles have the same area', cy: 'they are congruent', p: true, c: false, whyP: 'Congruent triangles fit exactly on top of each other.', whyC: 'Triangles of base 6, height 4 can have many different shapes, all with area 12.' },
  { x: 'a number is a multiple of 4', y: 'it is even', cx: 'a number is even', cy: 'it is a multiple of 4', p: true, c: false, whyP: '4k = 2 × 2k.', whyC: '6 is even but is not a multiple of 4.' },
  { x: 'a number is prime', y: 'it is odd', cx: 'a number is odd', cy: 'it is prime', p: false, c: false, whyP: '2 is prime but even.', whyC: '9 is odd but not prime.' },
  { x: 'a quadrilateral is a rectangle', y: 'it is a square', cx: 'a quadrilateral is a square', cy: 'it is a rectangle', p: false, c: true, whyP: 'A 2 cm by 5 cm rectangle is not a square.', whyC: 'A square has four right angles, so it is a rectangle.' },
  { x: 'a number is greater than 5', y: 'it is greater than 10', cx: 'a number is greater than 10', cy: 'it is greater than 5', p: false, c: true, whyP: '7 is greater than 5 but not greater than 10.', whyC: 'Anything greater than 10 is also greater than 5.' },
  { x: 'all sides of a triangle are equal', y: 'all its angles are equal', cx: 'all angles of a triangle are equal', cy: 'all its sides are equal', p: true, c: true, whyP: 'Equal sides have equal opposite angles.', whyC: 'Equal angles have equal opposite sides.' },
  { x: 'a quadrilateral is a rhombus', y: 'its diagonals are perpendicular', cx: 'the diagonals of a quadrilateral are perpendicular', cy: 'it is a rhombus', p: true, c: false, whyP: 'The diagonals cut a rhombus into 4 congruent triangles, so the angles at the centre are all 90°.', whyC: 'A kite with unequal sides also has perpendicular diagonals.' },
  { x: 'a number ends in 5', y: 'it is a multiple of 5', cx: 'a number is a multiple of 5', cy: 'it ends in 5', p: true, c: false, whyP: 'It is a multiple of 10 plus 5.', whyC: '20 is a multiple of 5 but ends in 0.' },
  { x: 'two angles are vertically opposite', y: 'they are equal', cx: 'two angles are equal', cy: 'they are vertically opposite', p: true, c: false, whyP: 'Both make a straight line with the same angle.', whyC: 'Two angles of an equilateral triangle are equal but not vertically opposite.' },
  { x: 'the product of two whole numbers is odd', y: 'both numbers are odd', cx: 'two whole numbers are both odd', cy: 'their product is odd', p: true, c: true, whyP: 'If either number were even, the product would be even.', whyC: 'odd × odd is always odd.' },
  { x: 'the sum of two whole numbers is even', y: 'both numbers are even', cx: 'two whole numbers are both even', cy: 'their sum is even', p: false, c: true, whyP: '3 + 5 = 8 is even, but 3 and 5 are odd.', whyC: 'even + even is always even.' },
  { x: 'you are in Jaipur', y: 'you are in Rajasthan', p: true, c: false, whyP: 'Jaipur is a city in Rajasthan.', whyC: 'You could be in Udaipur.' },
  { x: 'a number is divisible by 2', y: 'it is divisible by 3', cx: 'a number is divisible by 3', cy: 'it is divisible by 2', p: false, c: false, whyP: '4 is divisible by 2 but not by 3.', whyC: '9 is divisible by 3 but not by 2.' },
]
