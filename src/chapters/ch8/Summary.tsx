import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout } from '../../components/ui'
import { ap, gp } from '../../lib/sequence'
import { Plot, points, RED, Stairs } from './figures'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <Callout kind="key" title="Sequence">A list of numbers in a fixed order. tₙ is the term at the place n.</Callout>
      <div className="grid2">
        <Callout kind="key" title="Explicit rule">It gives tₙ directly from n: tₙ = 2n − 1.</Callout>
        <Callout kind="key" title="Recursive rule">It has a start and a step: t₁ = 1, tₙ = tₙ₋₁ + 2.</Callout>
      </div>
      <h2>AP and GP</h2>
      <Table
        head={['', 'AP', 'GP']}
        rows={[
          ['each step', 'add d', 'multiply by r'],
          ['find it', 'later term − earlier term', 'later term ÷ earlier term'],
          ['nth term', <M key="a" tex="a + (n - 1)d" />, <M key="b" tex="ar^{n-1}" />],
          ['sum of n terms', <M key="c" tex="\dfrac{n(a + l)}{2}" />, <M key="d" tex="\dfrac{a(1 - r^n)}{1 - r},\ r \ne 1" />],
          ['points', 'on a straight line', 'not on a line (if r ≠ 1)'],
        ]}
      />
      <Plot title="The AP 2, 5, 8, 11, 14 and the GP 1, 2, 4, 8, 16" sets={[{ pts: points(ap(2, 3, 6)), line: true }, { pts: points(gp(1, 2, 6)), line: true, color: RED }]} labels={false} />
      <p>Blue: the AP 2, 5, 8, 11, 14, 17. Red: the GP 1, 2, 4, 8, 16, 32.</p>
      <h2>Sums to know</h2>
      <Stairs n={6} />
      <M block tex="1 + 2 + 3 + \dots + n = \frac{n(n + 1)}{2}" />
      <M block tex="1 + 3 + 5 + \dots + (2n - 1) = n^2" />
      <Callout kind="key" title="Good to know">
        <ul style={{ margin: 0 }}>
          <li>From the 1st to the nth term there are <b>n − 1</b> steps.</li>
          <li>Is a number a term? Solve for n. It must be a natural number.</li>
          <li>Virahānka–Fibonacci: 1, 2, 3, 5, 8, 13, … Each term is the sum of the two before.</li>
          <li>Sierpiński triangle: <M tex="3^n" /> triangles, with the area <M tex="\left(\frac{3}{4}\right)^n" />.</li>
          <li>A few terms never prove a rule.</li>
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
