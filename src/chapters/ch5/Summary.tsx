import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout } from '../../components/ui'
import { ChordTriangle, CyclicFigure, SameArc } from './figures'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <Callout kind="key" title="Circle">All points of the plane with the same distance (radius) from one point (centre). You can turn it by any angle, and each diameter is a mirror line.</Callout>
      <h2>Chords</h2>
      <div className="grid2">
        <ChordTriangle r="r" d="d" x="h" />
        <div>
          <M block tex="r^2 = d^2 + h^2" />
          <M block tex="\text{chord} = 2\sqrt{r^2 - d^2}" />
          <p>h is half of the chord, and d is its distance from the centre.</p>
        </div>
      </div>
      <Table
        head={['If …', 'then …', 'Why']}
        rows={[
          ['chords are equal', 'the angles at O are equal (2)', 'SSS'],
          ['angles at O are equal', 'the chords are equal (3)', 'SAS'],
          ['M is the midpoint', 'OM ⊥ chord (4)', 'SAS'],
          ['OM ⊥ chord', 'M is the midpoint (5)', 'RHS'],
          ['chords are equal', 'the distances are equal (6)', 'RHS'],
          ['distances are equal', 'the chords are equal (7)', 'RHS'],
          ['a chord is longer', 'it is closer to O (8)', 'd² + h² = r²'],
        ]}
      />
      <p className="muted small">The numbers in brackets are the numbers of the theorems in the book.</p>
      <h2>Circles through points</h2>
      <ul>
        <li><b>Two points:</b> infinitely many circles. The centres form the perpendicular bisector.</li>
        <li><b>Three points, not on a line:</b> exactly one circle (1). The centre is where the perpendicular bisectors meet.</li>
        <li><b>Three points on a line:</b> no circle.</li>
        <li><b>Circumcentre:</b> inside an acute-angled triangle, at the midpoint of the hypotenuse, or outside an obtuse-angled triangle.</li>
      </ul>
      <h2>Angles</h2>
      <div className="grid2">
        <SameArc />
        <CyclicFigure />
      </div>
      <div className="grid2">
        <Callout kind="key" title="Arcs">
          <ul style={{ margin: 0 }}>
            <li>Angle at the centre = 2 × angle on the circle (9)</li>
            <li>Angles of the same arc are equal.</li>
            <li>The angle on a diameter is 90°.</li>
            <li>On the other side of the chord: 180° minus the angle.</li>
          </ul>
        </Callout>
        <Callout kind="key" title="Four points">
          <ul style={{ margin: 0 }}>
            <li>Equal angles on the same side of AB: the points are concyclic (10).</li>
            <li>Cyclic quadrilateral: opposite angles make 180° (11).</li>
            <li>Opposite angles make 180°: the quadrilateral is cyclic (12).</li>
            <li>Exterior angle = interior opposite angle.</li>
          </ul>
        </Callout>
      </div>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print this summary
        </button>
      </p>
    </article>
  )
}
