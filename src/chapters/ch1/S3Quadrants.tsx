import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { Fig15, QuadrantFig } from './figures'
import { ex12 } from './questions'
import { DoorSwing, PlaceTable, SwapPoint, TreasureHunt } from './Widgets'

export default function S3Quadrants() {
  return (
    <article>
      <span className="pill">Section 1.3</span>
      <h1>The four quadrants</h1>
      <p className="lead">The axes cut the plane into four parts. Two signs are enough to know in which part a point lies.</p>
      <Objectives items={['name the quadrant of a point from its signs', 'plot any point, also with negative coordinates', 'explain why the order of the coordinates matters', 'plan a room with coordinates']} />

      <h2>Four parts, four pairs of signs</h2>
      <QuadrantFig marks={[{ at: [-5, 3], t: 'Q (−5, 3)', d: 'n' }, { at: [3, -5], t: 'S (3, −5)' }]} />
      <Callout kind="first" title="From first principles: where do the signs come from?">
        Right of the y-axis, x is positive. Left of it, x is negative. Above the x-axis, y is positive. Below it, y is negative. Two choices for x and two choices for y make four parts. We count them anticlockwise, and start at the top right.
      </Callout>
      <Callout kind="warn">Points on the axes lie in <b>no</b> quadrant. One of their coordinates is 0, and 0 has no sign.</Callout>
      <TreasureHunt />

      <h2>Does the order matter?</h2>
      <SwapPoint />
      <Callout kind="key" title="(x, y) and (y, x)">
        If <M tex="x \neq y" />, then (x, y) and (y, x) are two different points. They coincide only if x = y. The proof is under “Gaps filled” in the solutions.
      </Callout>
      <Callout kind="think">
        The book uses it without a reason: every point has exactly one pair of coordinates. Why can a point not have two different pairs?
        <Reveal>Through the point there is only one parallel to the y-axis. It meets the x-axis at only one number. So there is only one possible x. The same is true for y.</Reveal>
      </Callout>

      <h2>Planning the house</h2>
      <Fig15 />
      <PlaceTable />
      <DoorSwing />
      <Callout kind="teacher">
        Let groups measure the classroom and draw a plan: scale 1 cm = 1 foot, origin in one corner. Each group gives the coordinates of three hidden “things”, and another group finds them in the real room.
      </Callout>

      <h2>Exercise Set 1.2</h2>
      <p>Draw the axes on graph paper: x from −7 to 13, and y from −15 to 12. Use 1 cm for one unit. All questions refer to the plan above.</p>
      <QuestionList qs={ex12.map((q) => ({ ...q, visual: undefined }))} />
    </article>
  )
}
