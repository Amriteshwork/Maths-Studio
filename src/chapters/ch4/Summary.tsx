import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout } from '../../components/ui'
import { CubeParts, SumSquare } from './figures'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <Callout kind="key" title="Identity">An equation that is true for <b>all</b> values of its letters. One pair of numbers that fails shows that it is not an identity. To show that it is one, we need a proof.</Callout>
      <div className="grid2">
        <SumSquare />
        <CubeParts gap={1} />
      </div>
      <h2>The identities</h2>
      <Table
        head={['Name', 'Identity']}
        rows={[
          ['Square of a sum', <M key="a" tex="(a + b)^2 = a^2 + 2ab + b^2" />],
          ['Square of a difference', <M key="b" tex="(a - b)^2 = a^2 - 2ab + b^2" />],
          ['Difference of squares', <M key="c" tex="a^2 - b^2 = (a + b)(a - b)" />],
          ['Three terms', <M key="d" tex="(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca" />],
          ['Two brackets', <M key="e" tex="(x + a)(x + b) = x^2 + (a + b)x + ab" />],
          ['Two general brackets', <M key="f" tex="(px + a)(qx + b) = pqx^2 + (pb + aq)x + ab" />],
          ['Cube of a sum', <M key="g" tex="(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3" />],
          ['Cube of a difference', <M key="h" tex="(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3" />],
          ['Sum of cubes', <M key="i" tex="x^3 + y^3 = (x + y)(x^2 - xy + y^2)" />],
          ['Difference of cubes', <M key="j" tex="x^3 - y^3 = (x - y)(x^2 + xy + y^2)" />],
        ]}
      />
      <Callout kind="key" title="Three cubes">
        <M block tex="x^3 + y^3 + z^3 - 3xyz" />
        <M block tex="= (x + y + z)(x^2 + y^2 + z^2 - xy - yz - zx)" />
        If <M tex="x + y + z = 0" />, then <M tex="x^3 + y^3 + z^3 = 3xyz" />.
      </Callout>
      <div className="grid2">
        <Callout kind="key" title="Splitting the middle term">
          <ul style={{ margin: 0 }}>
            <li><M tex="x^2 + Sx + P" />: two numbers with the sum S and the product P.</li>
            <li>With a number before <M tex="x^2" />: the product is first × last.</li>
            <li>Product positive: same signs. Product negative: different signs.</li>
          </ul>
        </Callout>
        <Callout kind="key" title="Rational expressions">
          <ul style={{ margin: 0 }}>
            <li>First factorise, then cancel.</li>
            <li>Cancel only factors, never terms.</li>
            <li>The first denominator must not be 0.</li>
            <li>If a product is 0, then one of its factors is 0.</li>
          </ul>
        </Callout>
      </div>
      <Callout kind="key" title="Fast calculation">
        <ul style={{ margin: 0 }}>
          <li>43² = (40 + 3)² and 29² = (30 − 1)²</li>
          <li>23 × 17 = 20² − 3²</li>
          <li>55² = 60 × 50 + 5² (Śhrīdharāchārya)</li>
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
