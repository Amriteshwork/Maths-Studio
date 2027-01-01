import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { AxesFig, Fig13 } from './figures'
import { ex11 } from './questions'
import { PointExplorer } from './Widgets'

export default function S2Axes() {
  return (
    <article>
      <span className="pill">Section 1.3</span>
      <h1>The coordinate plane</h1>
      <p className="lead">One number line names the points of a line. Two number lines name all the points of a plane.</p>
      <Objectives items={['name the axes and the origin', 'read and write coordinates (x, y)', 'recognise points on the axes', 'find lengths along the axes']} />

      <h2>Two number lines</h2>
      <Callout kind="key" title="The words you need">
        <ul style={{ margin: 0 }}>
          <li>The <b>x-axis</b> is the horizontal number line. Right is positive, left is negative.</li>
          <li>The <b>y-axis</b> is the vertical number line. Up is positive, down is negative.</li>
          <li>They meet at a right angle at the <b>origin</b> O (0, 0).</li>
          <li>Both axes use the same unit.</li>
        </ul>
      </Callout>
      <PointExplorer />
      <Callout kind="key" title="Coordinates">
        The point <M>P = (x, y)</M> has the <b>x-coordinate</b> <M>x</M> and the <b>y-coordinate</b> <M>y</M>. We also write <M>P(x, y)</M>. The order is important: x always comes first.
      </Callout>

      <h2>Points on the axes</h2>
      <AxesFig />
      <ul>
        <li>On the x-axis you do not go up or down. So the points are <M>(x, 0)</M>.</li>
        <li>On the y-axis you do not go right or left. So the points are <M>(0, y)</M>.</li>
      </ul>
      <Callout kind="think">
        What is the x-coordinate of a point on the y-axis? And what is the y-coordinate of a point on the x-axis?
        <Reveal>Both are 0. This is easy to mix up: on the y-axis, it is x that is 0.</Reveal>
      </Callout>
      <Callout kind="warn">
        <ul style={{ margin: 0 }}>
          <li>(0, 4) lies on the y-axis, not on the x-axis.</li>
          <li>A coordinate is not the same as a distance. The point (−5, 3) is 5 units away from the y-axis, but its x-coordinate is −5. The sign tells us the side.</li>
        </ul>
      </Callout>

      <h2>Lengths along the axes</h2>
      <p>
        If two points lie on a line parallel to the x-axis, we subtract the x-coordinates. The distance is <M tex="|x_2 - x_1|" />: the difference without its sign. For a line parallel to the y-axis we use y in the same way.
      </p>
      <p>
        Example: from (−6, 0) to (12, 0) it is <M tex="12 - (-6) = 18" /> units.
      </p>

      <h2>Exercise Set 1.1</h2>
      <p>This is Reiaan’s room. One unit is 1 foot.</p>
      <Fig13 />
      <Callout kind="think" title="Think and Reflect: doors">
        What are usual widths of doors? Are the doors in your school suitable for people in wheelchairs?
        <Reveal>Room doors are often about 90 cm (3 ft) wide, and bathroom doors about 75 cm (2.5 ft). A wheelchair is 65 to 70 cm wide, and a clear opening of about 90 cm is recommended. Measure the doors of your school!</Reveal>
      </Callout>
      <QuestionList qs={ex11.map((q) => ({ ...q, visual: undefined }))} />
    </article>
  )
}
