import { Callout, Objectives, Reveal } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { ex121 } from './questions'
import { RegionExplorer, ShapeSorter, StickGrid } from './Widgets'

export default function S1What() {
  return (
    <article>
      <span className="pill">Section 12.1</span>
      <h1>What exactly is a quadrilateral?</h1>
      <p className="lead">“A figure with four sides” sounds clear. But a good definition must say exactly what we allow.</p>
      <Objectives items={['define a quadrilateral precisely', 'name its sides, diagonals and angles', 'tell convex, non-convex and self-intersecting figures apart']} />

      <h2>A question to start with</h2>
      <p>Floors are often tiled with squares. Can we cover a floor with copies of <b>any</b> quadrilateral, without gaps or overlaps? A grid of sticks gives a first idea.</p>
      <StickGrid />
      <p>So every parallelogram tiles the plane. We will answer the full question in Section 12.4.</p>

      <h2>Which of these are quadrilaterals?</h2>
      <p>A quadrilateral is also called a <b>4-gon</b>. Decide for each figure.</p>
      <ShapeSorter />
      <p>There is a seventh figure in the book, BENT. Its four points do not lie in one plane, like a folded sheet of paper.</p>

      <Callout kind="key" title="Definition">
        Take four points A, B, C, D in a plane, <b>no three of them on one line</b>. The segments AB, BC, CD and DA form the <b>quadrilateral ABCD</b> if every point on them, other than A, B, C and D, lies on <b>exactly one</b> of the four segments.
      </Callout>
      <Callout kind="warn" title="A gap in the textbook, filled">
        Definition 1 on page 53 forgets the words “no three of them on one line”. Without them, NOPE would count as a quadrilateral. The definition above is complete. Each condition has its own job:
        <ul style={{ margin: 0 }}>
          <li><b>In a plane</b> excludes BENT.</li>
          <li><b>No three on one line</b> excludes NOPE.</li>
          <li><b>Exactly one segment</b> excludes CUTS and SILY.</li>
        </ul>
      </Callout>
      <Callout kind="first" title="From first principles: the names">
        <ul style={{ margin: 0 }}>
          <li><b>Vertices:</b> A, B, C, D. <b>Sides:</b> AB, BC, CD, DA. <b>Diagonals:</b> AC and BD.</li>
          <li><b>Adjacent</b> sides share an endpoint, like AB and BC. <b>Opposite</b> sides do not, like AB and CD.</li>
          <li>The name follows the sides around: BCDA and DCBA are the same quadrilateral as ABCD, but ACBD is not.</li>
        </ul>
      </Callout>

      <h2>Convex or not?</h2>
      <p>DART looks as if someone has taken a bite out of a triangle. At D the internal angle is more than 180°.</p>
      <Callout kind="key" title="Convex">
        A quadrilateral is <b>convex</b> if all its internal angles are less than 180°. Another test: its two diagonals cross each other.
      </Callout>
      <RegionExplorer />
      <Callout kind="think">
        Do we really need to care about strange figures such as self-intersecting 4-gons?
        <Reveal>Yes. Four bars joined with pins, called a 4-bar linkage, are used in many machines. While such a linkage moves, it can become non-convex and even self-intersecting.</Reveal>
      </Callout>
      <Callout kind="teacher">
        Join four strips of card with paper fasteners. Let students move the linkage through convex, non-convex and crossed positions, and name each one. The word “dent” helps weaker students to remember non-convex.
      </Callout>

      <h2>Exercise Set 12.1</h2>
      <QuestionList qs={ex121} />
    </article>
  )
}
