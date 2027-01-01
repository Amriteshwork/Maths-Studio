import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout } from '../../components/ui'
import { Sector } from './figures'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <Callout kind="key" title="π">For all circles, circumference ÷ diameter is the same number: π = 3.14159…. It is irrational. Good approximations are 22/7, 3.14 and 355/113. Mādhava’s exact formula: <M tex="\pi = 4\left(1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots\right)" /></Callout>
      <h2>Circles</h2>
      <Table
        head={['', 'whole circle', 'part with the angle θ°']}
        rows={[
          ['length', <M key="a" tex="2\pi r" />, <M key="b" tex="2\pi r \times \dfrac{\theta}{360}" />],
          ['area', <M key="c" tex="\pi r^2" />, <M key="d" tex="\pi r^2 \times \dfrac{\theta}{360}" />],
        ]}
      />
      <div className="grid2">
        <Sector t={70} r="r" text="θ°" seg />
        <ul>
          <li>Sector: the slice between two radii</li>
          <li>Segment (red): sector − triangle</li>
          <li>Perimeter of a sector: arc + 2r</li>
          <li>One round in the next lane is longer by 2π × width of the lane.</li>
        </ul>
      </div>
      <h2>Polygons</h2>
      <Table
        head={['shape', 'area']}
        rows={[
          ['rectangle', <M key="1" tex="ab" />],
          ['parallelogram', <M key="2" tex="\text{base} \times \text{height}" />],
          ['triangle', <M key="3" tex="\tfrac{1}{2} \times \text{base} \times \text{height}" />],
          ['trapezium', <M key="4" tex="\tfrac{1}{2}(a + b)h" />],
          ['kite, rhombus', <M key="5" tex="\tfrac{1}{2} \times \text{diagonal} \times \text{diagonal}" />],
          ['equilateral triangle', <M key="6" tex="\dfrac{\sqrt{3}}{4}a^2" />],
          ['triangle with three sides (Heron)', <M key="7" tex="\sqrt{s(s-a)(s-b)(s-c)}" />],
          ['cyclic 4-gon (Brahmagupta)', <M key="8" tex="\sqrt{(s-a)(s-b)(s-c)(s-d)}" />],
        ]}
      />
      <p className="muted small">In the last two rows, s is half of the perimeter.</p>
      <div className="grid2">
        <Callout kind="key" title="Same area">
          <ul style={{ margin: 0 }}>
            <li>A median cuts a triangle into two equal areas.</li>
            <li>Same base and same height: same area.</li>
            <li>The midpoints of a 4-gon give a parallelogram with half the area.</li>
          </ul>
        </Callout>
        <Callout kind="key" title="Good to know">
          <ul style={{ margin: 0 }}>
            <li>Lengths k times as long: areas k² times as large.</li>
            <li>For a fixed perimeter, the square is the largest rectangle.</li>
            <li>Every rectangle can be squared with ruler and compass.</li>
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
