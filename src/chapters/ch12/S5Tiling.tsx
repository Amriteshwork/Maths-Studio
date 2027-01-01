import { Callout, Objectives, Reveal } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { ex124 } from './questions'
import { RegularTiles, TilingLab } from './Widgets'

export default function S5Tiling() {
  return (
    <article>
      <span className="pill">Section 12.4</span>
      <h1>Tiling the plane with any quadrilateral</h1>
      <p className="lead">Now we can answer the question from the beginning. The answer is yes, for every quadrilateral!</p>
      <Objectives items={['explain why the angles of a quadrilateral fit around a point', 'tile the plane with half turns', 'decide which regular polygons can tile the plane']} />

      <Callout kind="first" title="From first principles: what must happen at a corner?">
        <p>Around a point there are 360°. So where tiles meet at a corner, their angles must add up to exactly 360°.</p>
        <p style={{ marginBottom: 0 }}>The four angles of <b>any</b> quadrilateral add up to 360°. So four copies, each with a different corner at the point, fill it exactly.</p>
      </Callout>

      <h2>Method 1: half turns</h2>
      <ol>
        <li>Start with one copy of the quadrilateral SOME.</li>
        <li>Turn a copy by 180° about the midpoint of the side OM. It fits exactly along OM.</li>
        <li>Do the same at every side of every copy.</li>
      </ol>
      <p>Increase the number of copies slowly, and watch how they fit. Then drag the corners to change the shape.</p>
      <TilingLab />
      <Callout kind="think">
        Find a point where four tiles meet. Which corners of SOME are there?
        <Reveal>S, O, M and E: each corner once. Their angles make 360°.</Reveal>
      </Callout>

      <h2>Method 2: the hidden grid</h2>
      <p>
        Tick “Show the Varignon parallelograms”. The midpoints of the sides form a grid of equal parallelograms, like the grid of sticks at the start of the chapter! So we can also begin with this grid, and place a copy of SOME around every second parallelogram, as on a chessboard. The gaps are copies of SOME too.
      </p>
      <h2>Method 3: slides</h2>
      <p>Look only at the green copies. Each is another one moved along a diagonal, EO or SM, without turning. This is end-of-chapter Question 18.</p>

      <h2>What about regular polygons?</h2>
      <RegularTiles />
      <Callout kind="key">
        Only three regular polygons can tile the plane on their own: the equilateral triangle, the square and the regular hexagon.
      </Callout>
      <Callout kind="life" title="From bees to a Nobel Prize">
        <p>Bees build their honeycombs from regular hexagons. Artists such as M. C. Escher made beautiful tilings with birds and fish.</p>
        <p style={{ marginBottom: 0 }}>
          Some tilings never repeat. They are called <b>aperiodic</b>, and they helped to describe quasicrystals, for which Dan Shechtman won the Nobel Prize in Chemistry in 2011. In 2023 four mathematicians found a single shape, the “hat”, that tiles the plane but never with a repeating pattern.
        </p>
      </Callout>
      <Callout kind="warn">A tiling needs more than angles that add up to 360°. Equal sides must also lie along each other. Half turns about the midpoints take care of this.</Callout>
      <Callout kind="teacher">
        Each group cuts 15 copies of its own quadrilateral from card, with the corners numbered 1 to 4. The rule “each number once at every meeting point” is enough for most students to find the tiling on their own.
      </Callout>

      <h2>Exercise Set 12.4</h2>
      <QuestionList qs={ex124} />
    </article>
  )
}
