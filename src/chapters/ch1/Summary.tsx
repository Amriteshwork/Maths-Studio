import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout } from '../../components/ui'
import { QuadrantFig } from './figures'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <div className="grid2">
        <QuadrantFig />
        <Callout kind="key" title="The coordinate plane">
          <ul style={{ margin: 0 }}>
            <li>The x-axis and the y-axis are perpendicular. They meet at the origin O (0, 0).</li>
            <li>A point is a pair (x, y). x comes first.</li>
            <li>On the x-axis: (x, 0). On the y-axis: (0, y). These points lie in no quadrant.</li>
            <li>The distance from the y-axis is |x|, and from the x-axis it is |y|.</li>
            <li>(x, y) = (y, x) only if x = y.</li>
          </ul>
        </Callout>
      </div>
      <h2>Formulas</h2>
      <p>
        For A <M tex="(x_1, y_1)" /> and B <M tex="(x_2, y_2)" />:
      </p>
      <Table
        head={['What', 'How']}
        rows={[
          ['AB parallel to the x-axis', <M key="a" tex="AB = |x_2 - x_1|" />],
          ['AB parallel to the y-axis', <M key="b" tex="AB = |y_2 - y_1|" />],
          ['Distance, always', <M key="c" tex="AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}" />],
          ['Distance from O', <M key="d" tex="OA = \sqrt{x_1^2 + y_1^2}" />],
          ['Midpoint', <M key="e" tex="\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)" />],
          ['Mirror image in the y-axis', <M key="f" tex="(x, y) \to (-x, y)" />],
          ['Mirror image in the x-axis', <M key="g" tex="(x, y) \to (x, -y)" />],
        ]}
      />
      <Callout kind="key" title="Tests">
        <ul style={{ margin: 0 }}>
          <li><b>One line:</b> the two shorter distances add up to the longest one.</li>
          <li><b>Right angle:</b> the squares of the two shorter sides add up to the square of the longest side.</li>
          <li><b>Square:</b> four equal sides, and also one right angle or equal diagonals.</li>
          <li><b>Circle:</b> compare the distance from the centre with the radius.</li>
          <li><b>Two circles cut each other:</b> their distance lies between the difference and the sum of the radii.</li>
        </ul>
      </Callout>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print this summary
        </button>
      </p>
    </article>
  )
}
