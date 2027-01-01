import { build, choice, parts, text, yesNo } from '../../components/parts'
import { numIs } from '../../lib/checkers'
import type { Eq } from '../../lib/linear'
import { parseNum } from '../../lib/math'
import { eqIs, eqRelated, pairIs, solves } from './checks'
import { ids } from './ids'
import * as S from './solutionData'

const TF = ['True', 'False']
const LINES = ['They intersect at a point', 'They are parallel', 'They are coincident']
const EQ = 'an equation'
const PAIR = 'like (3, 0)'
const num = (v: number) => numIs(v, 5e-3)
const clock = (raw: string) => (/^\s*0?3\s*[:.]\s*0?9\s*(pm|am)?\s*$/i.test(raw) ? { ok: true } : { ok: false, msg: 'Write the time like 3:25. Count both times in minutes after two o’clock.' })
const frac = (n: number, d: number) => (raw: string) => {
  const m = raw.match(/^\s*(-?\d+)\s*\/\s*(-?\d+)\s*$/)
  if (!m) return { ok: false, msg: 'Type a fraction like 2/5.' }
  return Number(m[1]) === n && Number(m[2]) === d ? { ok: true } : { ok: false, msg: isNaN(parseNum(raw)) ? 'Type a fraction.' : 'Put your fraction into both conditions, and check them.' }
}
const G: Eq = [2, 3, 8]

export const ex131 = build(S.ex131, ids.ex131, [
  [parts(text('Your equation:', eqIs([3, 0, 1 / 5]), 'like 3x + 0y - 1/5 = 0')), ['Put a, b and c into ax + by + c = 0.']],
  [
    parts(
      choice('$y - 15 = \\sqrt{2}x$ in standard form:', ['$\\sqrt{2}x - y + 15 = 0$', '$\\sqrt{2}x + y - 15 = 0$', '$\\sqrt{2}x - y - 15 = 0$'], 0, 'Move y − 15 to the other side. Both signs change.'),
      text('For $-2x + 3y = 0$, the constant term is', num(0)),
      text('For $5x = 3y$ written as $5x + by + c = 0$, $b$ =', num(-3)),
      text('For $x = 8$ written as $x + by + c = 0$, $b$ =', num(0)),
      text('and $c$ =', num(-8)),
      text('For $3y = 1$ written as $ax + 3y + c = 0$, $a$ =', num(0)),
    ),
    ['A missing variable has the coefficient 0.'],
  ],
  [parts(choice('(i) Who is correct?', ['Charlie: $t = 2p$', 'Meera: $p = 2t$'], 0, 'Let a pen cost ₹10. What does a notebook cost? Test both equations.'), yesNo('(ii) Is $x + y = 176$ correct?', true, '“Together” means the sum of the two scores.')), ['Test with simple numbers.']],
])

export const ex132 = build(S.ex132, ids.ex132, [
  [parts(text('What is $5x - 6y$ for $(4, 3)$?', num(2)), yesNo('So is $(4, 3)$ a solution?', true, 'Compare your result with the right side.')), ['x = 4 and y = 3.']],
  [parts(text('(i) A solution of $7x - 3y = 21$:', solves([7, -3, 21]), PAIR), text('(ii) A solution of $2x + 3y = 5$:', solves([2, 3, 5]), PAIR), text('Another solution of $2x + 3y = 5$:', solves([2, 3, 5]), PAIR)), ['Choose x = 0 or y = 0, or another easy number.']],
  [parts(text('$m$ =', num(2.5)), text('$n$ =', num(18))), ['Put x = 2 and y = −1 into the first equation. Only m is left.']],
  [
    parts(
      text('(i) $5x + 3y = 7$, a solution in quadrant II:', solves([5, 3, 7], 2), PAIR),
      text('(i) and one in quadrant IV:', solves([5, 3, 7], 4), PAIR),
      text('(ii) $5x - 3y = 7$, a solution in quadrant III:', solves([5, -3, 7], 3), PAIR),
      text('(iii) $-5x + 3y = 7$, a solution in quadrant I:', solves([-5, 3, 7], 1), PAIR),
      text('(iv) $-5x - 3y = 7$, a solution in quadrant II:', solves([-5, -3, 7], 2), PAIR),
    ),
    ['Quadrant II: x negative, y positive. Quadrant III: both negative. Quadrant IV: x positive, y negative.', 'Choose x, and solve for y. Fractions are allowed.'],
  ],
  [parts(yesNo('Does C $(2, 3)$ lie on the line?', false, 'Look at the picture.'), text('What is $3x - 7y$ for C?', num(-15)), yesNo('Can a point that is not on the line satisfy the equation?', false, 'For each x there is only one y that satisfies the equation.')), ['Substitute x = 2 and y = 3.']],
  [parts(choice('(i)', TF, 1, 'In (i), find two solutions of x + y = 2.'), choice('(ii)', TF, 1, 'In (ii), test (0, 0) in x + y = 2.'), choice('(iii)', TF, 1, 'In (iii), is (1, 1) a solution of x + y = 2?'), choice('(iv)', TF, 0, 'In (iv), write it as x + 0y − 3 = 0.'), choice('(v)', TF, 0, 'In (v), choose any x. Can you find y?'), choice('(vi)', TF, 1, 'In (vi), work out 2 × 1 + 3 × 2.')), ['Look for a counterexample.']],
  [
    parts(
      choice('(i) How do we get $6x + 8y = 14$ from $3x + 4y = 7$?', ['Add 3 to both sides', 'Multiply both sides by 2', 'Square both sides'], 1, 'Compare the coefficients.'),
      choice('Why do we also have to go back, from the second equation to the first?', ['To show that every solution of the second is a solution of the first', 'To find the value of x', 'It is not necessary'], 0, '“The same set” needs both directions.'),
      choice('(ii) Where is $k \\neq 0$ needed?', ['When we multiply by $k$', 'When we divide by $k$', 'Nowhere'], 1, 'Which operation is not allowed with 0?'),
    ),
    ['Write the full proof in your notebook. The solution shows it line by line.'],
  ],
])

export const ex133 = build(S.ex133, ids.ex133, [
  [parts(text('Slope of hill A (two decimals):', num(6 / 7)), text('Slope of hill B:', num(6 / 11)), text('Slope of hill C:', num(0.8)), choice('From least to greatest steepness:', ['A, B, C', 'B, A, C', 'B, C, A', 'C, B, A'], 2, 'Compare the three slopes.')), ['Slope = rise ÷ run.']],
  [parts(text('Slope of the ramp:', num(0.625))), ['Rise 2.5 m, run 4 m.']],
  [parts(text('(i) Slope:', num(0)), text('(ii) Slope:', num(-1)), text('(iii) Slope:', num(2 / 3), 'a fraction'), choice('(iv) The slope is', ['0', '1', 'undefined'], 2, 'What is the run between two points of a vertical line?')), ['Does the line go up or down from left to right?']],
  [parts(text('Horizontal length, in cm:', num(216))), ['1 cm of height needs 12 cm of length.']],
])

export const ex134 = build(S.ex134, ids.ex134, [
  [parts(text('First day:', eqIs([2, 3, 850]), EQ), text('Second day:', eqIs([4, 1, 1100]), EQ)), ['2 tickets cost 2x rupees.']],
  [parts(text('Sahil:', eqIs([1, 6, 122]), EQ), text('Meena:', eqIs([1, 8, 160]), EQ)), ['The fixed charge x is paid once in each trip.']],
  [parts(text('An equation for the number of people:', eqIs([1, 1, 200]), EQ), text('An equation for the money:', eqIs([150, 100, 25000]), EQ)), ['x adult tickets cost 150x rupees.']],
])

export const ex135 = build(S.ex135, ids.ex135, [
  [
    parts(
      text('(i) The smaller number:', num(-8)),
      text('(ii) The larger number:', num(39)),
      text('(iii) Cost of a bat, in ₹:', num(1200)),
      text('and of a ball, in ₹:', num(80)),
      text('(iv) Cost for 25 km, in ₹:', num(350)),
      text('(v) The fraction:', frac(7, 9), 'like 2/5'),
      text('(vi) The fraction:', frac(3, 5), 'like 2/5'),
      text('(vii) Nuri’s age now:', num(50)),
      text('and Sonu’s age now:', num(20)),
      text('(viii) The two-digit number:', num(18)),
      text('(ix) Number of ₹100 notes:', num(15)),
      text('(x) The charge for each extra day, in ₹:', num(3)),
    ),
    ['For each part, write “Let x be …” and “Let y be …” first.', '(iv) Find the fixed charge and the charge per km first.', '(viii) The number is 10x + y, and the reversed number is 10y + x.', '(x) Seven days have 4 extra days.'],
  ],
  [parts(text('An equation for the total:', eqIs([1, 1, 10]), 'x boys, y girls'), text('An equation for the difference:', eqIs([-1, 1, 4]), 'x boys, y girls'), text('The lines cross at', pairIs(3, 7), '(boys, girls)')), ['There are 4 more girls than boys: which number is larger?']],
  [parts(choice('(i)', LINES, 0, 'In (i), compare 5/7 with −4/6.'), choice('(ii)', LINES, 2, 'In (ii), compare 9/18, 3/6 and 12/24.'), choice('(iii)', LINES, 1, 'In (iii), compare 6/2, −3/−1 and 10/9.')), ['First compare a₁/a₂ with b₁/b₂.']],
  [parts(choice('(i) Number of solutions:', ['none', 'one', 'infinitely many'], 2, 'In (i), multiply the first equation by 2.'), choice('(ii) Number of solutions:', ['none', 'one', 'infinitely many'], 0, 'In (ii), multiply the first equation by 3.'), text('(iii) The solution:', pairIs(2, 2), PAIR), choice('(iv) Number of solutions:', ['none', 'one', 'infinitely many'], 0, 'In (iv), multiply the first equation by 2.')), ['Is one equation a multiple of the other?']],
  [parts(text('Length, in m:', num(20)), text('Width, in m:', num(16))), ['Half the perimeter = length + width.']],
  [parts(text('(i) A line that crosses $2x + 3y = 8$:', eqRelated(G, 'cross'), EQ), text('(ii) A parallel line:', eqRelated(G, 'parallel'), EQ), text('(iii) A coincident line, written differently:', (raw: string) => (raw.replace(/\s/g, '') === '2x+3y-8=0' || raw.replace(/\s/g, '') === '2x+3y=8' ? { ok: false, msg: 'That is the given equation itself. Multiply it by a number.' } : eqRelated(G, 'same')(raw)), EQ)), ['Parallel: change only the constant. Coincident: multiply everything.']],
  [parts(text('$x + y$ =', num(13)), text('$x - y$ =', num(3)), text('Price of a citron:', num(8)), text('Price of a wood-apple:', num(5))), ['Add the two equations, and divide by 16.']],
  [parts(text('Cost of a pencil, in ₹:', num(3)), text('Cost of a pen, in ₹:', num(5))), ['Use the trick of Question 7.']],
  [parts(text('Height of the stool, in cm:', num(55))), ['Stool + cat = 85 and stool − cat = 25.']],
])

export const exEnd = build(S.exEnd, ids.end, [
  [parts(text('(i) Slope:', num(3)), text('(ii) y-intercept:', num(0)), text('(iii)(a) Height after 5 minutes, in cm:', num(15)), text('(b) Minutes to reach 21 cm:', num(7)), yesNo('(iv) Is $(4, 10)$ on the line?', false, 'In (iv): what is y for x = 4?'), text('(v) Intersection with $x = 3$:', pairIs(3, 9), PAIR)), ['The line is y = 3x.']],
  [parts(text('(ii) 30 °C in °F:', num(86)), text('(iii) 95 °F in °C:', num(35)), text('(iv) 0 °C in °F:', num(32)), text('0 °F in °C (one decimal):', num(-160 / 9)), text('(v) The temperature with the same number in both:', num(-40))), ['For (v), put F = C.']],
  [parts(text('The lines cross at', pairIs(2, 2), PAIR)), ['Find two points on each line, and draw them.']],
  [parts(text('Try the method: one line passes through $(0, 1)$ and $(1, 3)$, the other through $(0, 7)$ and $(1, 6)$. They cross at', pairIs(2, 5), PAIR)), ['Find the slope and the y-intercept of each line.', 'y = 2x + 1 and y = −x + 7']],
  [parts(choice('The x-intercept of $y = mx + c$ is', ['$\\frac{c}{m}$', '$-\\frac{c}{m}$', '$-\\frac{m}{c}$', '$c$'], 1, 'Put y = 0 and solve for x.'), choice('The formula does not work if', ['$c = 0$', '$m = 0$', '$m < 0$'], 1, 'We cannot divide by 0.')), ['On the x-axis, y = 0.']],
  [parts(text('Both plans cost the same at how many minutes?', num(200)), choice('For 100 minutes, the cheaper plan is', ['Plan A', 'Plan B'], 1, 'Work out 50 + 0.2 × 100 and 30 + 0.3 × 100.'), choice('For 300 minutes, the cheaper plan is', ['Plan A', 'Plan B'], 0, 'Work out 50 + 0.2 × 300 and 30 + 0.3 × 300.')), ['50 + 0.2x = 30 + 0.3x']],
  [parts(choice('(i) Lines with a given slope:', ['one', 'two', 'infinitely many'], 2, 'In y = mx + d, how many values can d have?'), choice('(ii) Lines with a given slope through a given point:', ['one', 'two', 'infinitely many'], 0, 'The point fixes the value of d.')), ['Think of parallel lines.']],
  [parts(text('There is a unique solution for all $p$ except $p$ =', num(4))), ['4/2 must be different from p/2.']],
  [parts(text('$a$ =', num(5)), text('$b$ =', num(1))), ['All three ratios must be equal.', '(a + b)/3 = 2b gives a = 5b.']],
  [parts(text('$k$ =', num(3))), ['(k − 1)/1 = (k + 1)/2. Then check the third ratio.']],
  [
    parts(
      text('(i) Equation of the line through the stopping points of Robot 1:', eqIs([4, -3, 0]), EQ),
      text('and of Robot 2:', eqIs([2, -1, 20]), EQ),
      text('Both robots stop at the point', pairIs(30, 40), PAIR),
      text('(ii) The lines through the stopping points cross at x =', num(4.5)),
      yesNo('Does Robot 2 ever come to this x?', false, 'Where does Robot 2 start, and in which direction does it move?'),
    ),
    ['Robot 1 in (i): up 4 for every 3 to the right.', 'Robot 2 in (i) starts at (10, 0), so y = 2(x − 10).'],
  ],
  [parts(text('The time of the second look:', clock, 'like 3:25')), ['The second time is 60 + b minutes after two o’clock.']],
  [parts(text('The number:', num(78))), ['10y + x − (10x + y) = 9']],
  [parts(text('∠A, in degrees:', num(37)), text('∠B, in degrees:', num(48)), text('∠C, in degrees:', num(143)), text('∠D, in degrees:', num(132))), ['∠A + ∠C = 180° and ∠B + ∠D = 180°.']],
  [parts(text('Speed, in km/h:', num(24)), text('Distance, in km:', num(720))), ['Let the speed be x and the time y. Then (x + 6)(y − 6) = xy.', 'Open the brackets: xy cancels.']],
  [parts(text('Age of the father:', num(40))), ['After 20 years, the sum of the four children’s ages is 80 more.']],
])
