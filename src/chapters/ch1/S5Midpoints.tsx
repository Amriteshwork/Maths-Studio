import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { CityGrid, LineTest, MidpointLab, MidTriangle } from './Widgets'

export default function S5Midpoints() {
  return (
    <article>
      <span className="pill">Extra lesson</span>
      <h1>Midpoints and straight lines</h1>
      <p className="lead">The exercises at the end of the chapter need these ideas, but the book only hints at them. Here they are, with reasons.</p>
      <Objectives items={['find the midpoint of a segment', 'divide a segment into three or four equal parts', 'test whether three points lie on one line', 'find a triangle from the midpoints of its sides']} />

      <h2>The midpoint</h2>
      <Callout kind="first" title="From first principles: halfway">
        To go from S to T, x changes by some amount, and y changes by some amount. Halfway means: half of the change in x, and half of the change in y. Half of the way from 2 to 8 is 5, and this is the average of 2 and 8.
      </Callout>
      <MidpointLab />
      <Callout kind="key" title="Midpoint formula">
        The midpoint of <M tex="(x_1, y_1)" /> and <M tex="(x_2, y_2)" /> is
        <M block tex="M = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)" />
      </Callout>
      <Callout kind="think">
        M (−7, 1) is the midpoint of AB, and A is (3, −4). How do you find B without an equation?
        <Reveal>From A to M: 10 to the left and 5 up. Do the same step again from M. You arrive at B (−17, 6).</Reveal>
      </Callout>
      <Callout kind="warn">For the distance we <b>subtract</b> coordinates. For the midpoint we <b>add</b> them, and divide by 2.</Callout>
      <h3>Three equal parts</h3>
      <p>
        P and Q divide AB into three equal parts. Then each step is one third of the way. From A (4, 7) to B (16, −2), x changes by 12 and y by −9. One third is 4 to the right and 3 down: <M tex="(4, 7) \to (8, 4) \to (12, 1) \to (16, -2)" />.
      </p>

      <h2>Three points on one line</h2>
      <p>If you visit a friend, and the shop lies exactly on the way, then going to the shop is not a detour. If it does not lie on the way, your walk becomes longer.</p>
      <LineTest />
      <Callout kind="key" title="Line test">
        Three points lie on one line exactly when the two shorter distances add up to the longest one.
      </Callout>
      <Callout kind="warn">Do not trust the drawing, and do not round too early. In Question 7 the two values are 14.2195 and 14.2127. The points look as if they were on one line, but they are not.</Callout>

      <h2>From the midpoints to the triangle</h2>
      <MidTriangle />

      <h2>A city with numbers</h2>
      <CityGrid />
      <Callout kind="teacher">
        Question 14 is a good moment to look back. Let the class count streets from the centre without signs. Soon two students stand at different crossings with the same name. This shows why the plane needs negative numbers, and why everyone must agree on the origin.
      </Callout>
      <p>Now you are ready for the exercises at the end of the chapter.</p>
    </article>
  )
}
