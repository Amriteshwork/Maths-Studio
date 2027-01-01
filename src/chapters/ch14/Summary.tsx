import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout } from '../../components/ui'
import { CuboidFig, HemisphereFig, RoundFig, SphereFig } from './figures'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <Table
        head={['Solid', 'Curved surface', 'Total surface', 'Volume']}
        rows={[
          ['Cuboid', '–', <M key="a" tex="2(lw + wh + hl)" />, <M key="b" tex="lwh" />],
          ['Cube', '–', <M key="a" tex="6a^2" />, <M key="b" tex="a^3" />],
          ['Cylinder', <M key="c" tex="2\pi rh" />, <M key="a" tex="2\pi r(h + r)" />, <M key="b" tex="\pi r^2h" />],
          ['Cylinder, open at one end', <M key="c" tex="2\pi rh" />, <M key="a" tex="\pi r(2h + r)" />, <M key="b" tex="\pi r^2h" />],
          ['Cone', <M key="c" tex="\pi rl" />, <M key="a" tex="\pi r(l + r)" />, <M key="b" tex="\frac{1}{3}\pi r^2h" />],
          ['Pyramid', '–', 'add up the faces', <M key="b" tex="\frac{1}{3} \times \text{base} \times h" />],
          ['Sphere', <M key="c" tex="4\pi r^2" />, <M key="a" tex="4\pi r^2" />, <M key="b" tex="\frac{4}{3}\pi r^3" />],
          ['Hemisphere', <M key="c" tex="2\pi r^2" />, <M key="a" tex="3\pi r^2" />, <M key="b" tex="\frac{2}{3}\pi r^3" />],
        ]}
      />
      <div className="grid2">
        <CuboidFig l={5} w={3} h={2.6} size={220} />
        <RoundFig kind="cylinder" r={2} h={3.4} size={200} />
        <RoundFig kind="cone" r={3} h={4} lt="l" size={200} />
        <div>
          <SphereFig size={150} />
          <HemisphereFig size={180} />
        </div>
      </div>
      <div className="grid2">
        <Callout kind="key" title="Connections">
          <ul style={{ margin: 0 }}>
            <li>
              Slant height of a cone: <M tex="l^2 = h^2 + r^2" />.
            </li>
            <li>A cone is one third of the cylinder around it.</li>
            <li>A sphere is two thirds of the cylinder around it.</li>
            <li>Sphere and cylinder (height 2r): equal curved surfaces.</li>
            <li>Same volume: the cube has the least surface of all cuboids.</li>
          </ul>
        </Callout>
        <Callout kind="key" title="Scaling and units">
          <ul style={{ margin: 0 }}>
            <li>
              All lengths × k: areas × <M>k^2</M>, volumes × <M>k^3</M>.
            </li>
            <li>1 m² = 10,000 cm² and 1 m³ = 10,00,000 cm³.</li>
            <li>1000 cm³ = 1 litre, and 1 m³ = 1000 litres.</li>
            <li>Melting and recasting: the volume stays the same.</li>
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
