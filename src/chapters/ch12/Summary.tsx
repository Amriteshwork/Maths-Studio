import { Callout } from '../../components/ui'
import { CentroidFigure, MidpointFigure, VarignonFigure } from './figures'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <Callout kind="key" title="Quadrilateral">
        Four points in a plane, no three on one line, joined by AB, BC, CD and DA, so that the sides meet only at the vertices. It is <b>convex</b> if all its angles are less than 180°, or if its diagonals cross.
      </Callout>
      <div className="grid2">
        <div className="card" style={{ margin: 0 }}>
          <h3 style={{ marginTop: 0 }}>Properties of a parallelogram</h3>
          <ul style={{ margin: 0 }}>
            <li>Opposite sides are equal and parallel.</li>
            <li>Opposite angles are equal.</li>
            <li>Adjacent angles add up to 180°.</li>
            <li>The diagonals bisect each other.</li>
          </ul>
        </div>
        <div className="card" style={{ margin: 0 }}>
          <h3 style={{ marginTop: 0 }}>Tests for a parallelogram (one is enough)</h3>
          <ul style={{ margin: 0 }}>
            <li>Both pairs of opposite sides are equal.</li>
            <li>Both pairs of opposite angles are equal.</li>
            <li>The diagonals bisect each other.</li>
            <li>One pair of opposite sides is equal and parallel.</li>
          </ul>
        </div>
      </div>
      <h2>Theorems about midpoints</h2>
      <div className="grid2">
        <div>
          <b>Midpoint Theorem:</b> PQ ∥ BC and PQ is half of BC. <b>Converse:</b> a line through P parallel to BC bisects AC.
          <MidpointFigure stage={0} />
        </div>
        <div>
          <b>Centroid Theorem:</b> the medians meet in one point, which divides each of them in the ratio 2 : 1.
          <CentroidFigure />
        </div>
        <div>
          <b>Varignon’s theorem:</b> the midpoints of the sides of any quadrilateral form a parallelogram.
          <VarignonFigure diagonals={false} />
        </div>
        <div>
          <b>Also useful</b>
          <ul>
            <li>In a trapezium, the segment joining the midpoints of the slanting sides is half the sum of the parallel sides.</li>
            <li>The angles of an n-gon add up to (n − 2) × 180°.</li>
            <li>An n-gon has n(n − 3) ÷ 2 diagonals.</li>
            <li>Every quadrilateral tiles the plane.</li>
          </ul>
        </div>
      </div>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print this summary
        </button>
      </p>
    </article>
  )
}
