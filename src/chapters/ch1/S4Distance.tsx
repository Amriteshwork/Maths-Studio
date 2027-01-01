import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { DistanceExplorer, ReflectTriangle, ScreenCircles } from './Widgets'

export default function S4Distance() {
  return (
    <article>
      <span className="pill">Section 1.4</span>
      <h1>Distance between two points</h1>
      <p className="lead">We can find a length without a ruler: the coordinates know it already.</p>
      <Objectives items={['find the distance between any two points', 'explain the formula with a right-angled triangle', 'describe what a reflection changes and what it keeps', 'decide whether a point lies in, on or outside a circle']} />

      <h2>From slanted to straight</h2>
      <Callout kind="first" title="From first principles: two steps and Baudhāyana">
        <ol style={{ margin: 0 }}>
          <li>We can already measure along the axes. So we go from A to D in two steps: one vertical and one horizontal.</li>
          <li>The two steps meet at a right angle. So they are the short sides of a right-angled triangle, and AD is the hypotenuse.</li>
          <li>The Baudhāyana–Pythagoras theorem gives AD² = (first step)² + (second step)².</li>
        </ol>
      </Callout>
      <DistanceExplorer />
      <Callout kind="key" title="Distance formula">
        The distance between <M tex="(x_1, y_1)" /> and <M tex="(x_2, y_2)" /> is
        <M block tex="\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}" />
      </Callout>
      <p>The formula does not care about signs or order: 3² and (−3)² are both 9. It is even true when the segment is parallel to an axis and there is no triangle. You find the proof for all cases under “Gaps filled” in the solutions.</p>
      <h3>Triangle ADM from the book</h3>
      <p>For A (3, 4), D (7, 1) and M (9, 6):</p>
      <M block tex="AD = \sqrt{4^2 + 3^2} = 5" />
      <M block tex="DM = \sqrt{2^2 + 5^2} = \sqrt{29} \approx 5.39" />
      <M block tex="MA = \sqrt{6^2 + 2^2} = \sqrt{40} \approx 6.32" />
      <Callout kind="think">
        The book says that this triangle is acute-angled. How can we know this from the lengths?
        <Reveal>The longest side is MA, and MA² = 40. In a right-angled triangle it would be 25 + 29 = 54. But 40 is less than 54, so the largest angle is smaller than 90°.</Reveal>
      </Callout>
      <Callout kind="warn">
        <ul style={{ margin: 0 }}>
          <li>Take care with double minus: from −3 to 6 it is 6 − (−3) = 9, and not 3.</li>
          <li><M tex="\sqrt{3^2 + 4^2}" /> is 5, and not 3 + 4. First square, then add, and take the root at the end.</li>
        </ul>
      </Callout>

      <h2>Reflection in an axis</h2>
      <ReflectTriangle />
      <Callout kind="key" title="Mirror images">
        In the y-axis: (x, y) → (−x, y). In the x-axis: (x, y) → (x, −y). Lengths and angles stay the same.
      </Callout>

      <h2>Circles</h2>
      <p>A circle contains all points with the same distance r from its centre. So the distance formula also tells us where a point lies:</p>
      <ul>
        <li>distance from the centre less than r: inside the circle</li>
        <li>distance equal to r: on the circle</li>
        <li>distance greater than r: outside the circle</li>
      </ul>
      <p>
        For the centre O it is very easy: (x, y) has the distance <M tex="\sqrt{x^2 + y^2}" />.
      </p>
      <ScreenCircles />
      <Callout kind="key" title="When do two circles cut each other?">
        Their distance must be <b>less than the sum</b> and <b>greater than the difference</b> of the radii.
      </Callout>
      <Callout kind="life">Computer games use this test many times in each second. Two round objects collide when the distance of their centres becomes as small as the sum of their radii.</Callout>
    </article>
  )
}
