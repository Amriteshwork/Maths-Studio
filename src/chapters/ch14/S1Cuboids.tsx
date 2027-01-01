import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { CuboidFig } from './figures'
import { ex141 } from './questions'
import { CubeFiller, NetFolder, PaintedCube, SameVolume } from './Widgets'

export default function S1Cuboids() {
  return (
    <article>
      <span className="pill">Section 14.1</span>
      <h1>Cuboids and cubes</h1>
      <p className="lead">How much paper do we need to wrap a box? And how much fits inside? These are two different questions.</p>
      <Objectives items={['tell surface area and volume apart', 'explain both formulas for a cuboid', 'compare boxes with the same volume', 'solve problems with cubes that are cut or joined']} />

      <Callout kind="first" title="From first principles: covering and filling">
        <ul style={{ margin: 0 }}>
          <li>
            <b>Surface area</b> is how much paper covers the outside. We count <b>squares</b>: cm², m².
          </li>
          <li>
            <b>Volume</b> is how much space there is inside. We count <b>cubes</b>: cm³, m³.
          </li>
        </ul>
      </Callout>
      <div className="grid2">
        <CuboidFig l={5} w={3} h={2.6} />
        <p>
          A cuboid has six faces, and all of them are rectangles. Opposite faces are equal. Three numbers describe it: length <M>l</M>, width <M>w</M> and height <M>h</M>. If all three are equal, it is a <b>cube</b>.
        </p>
      </div>

      <h2>Surface area: unfold the box</h2>
      <NetFolder />
      <Callout kind="key" title="Total surface area">
        Cuboid: <M tex="2(lw + wh + hl)" />. Cube with side <M>a</M>: <M tex="6a^2" />.
      </Callout>

      <h2>Volume: fill the box</h2>
      <CubeFiller />
      <Callout kind="key" title="Volume">
        Cuboid: <M tex="V = l \times w \times h" /> = area of base × height. Cube: <M tex="V = a^3" />.
      </Callout>
      <Callout kind="think">
        A pack of playing cards is a cuboid made of thin rectangles. Why does it explain “volume = area of base × height”?
        <Reveal>
          Each card has the same area <M>lw</M>. If each card is <M>t</M> thick, its volume is <M tex="lw \times t" />. With <M>n</M> cards we get <M tex="lw \times nt" />, and <M>nt</M> is the height of the pack.
        </Reveal>
      </Callout>
      <Callout kind="warn">
        1 m = 100 cm, but 1 m² = 100 × 100 = 10,000 cm², and 1 m³ = 100 × 100 × 100 = 10,00,000 cm³. Change the units of the <b>lengths</b> first. Then you cannot go wrong.
      </Callout>

      <h2>Same volume, different surface</h2>
      <SameVolume />
      <Callout kind="life" title="Why elephants have large ears">
        Small pieces have a large surface for their volume. That is why crushed ice cools a drink faster than one large block, and why a mouse loses its heat faster than an elephant. An elephant needs large ears to get rid of its heat.
      </Callout>

      <h2>The painted cube</h2>
      <p>A cube is painted red on the outside, and then cut into small cubes. How many faces of each small cube are painted?</p>
      <PaintedCube />
      <Callout kind="think" title="Think and Reflect: a school swimming pool">
        (A) 8 ft deep, 50 ft × 20 ft, or (B) 6 ft deep, 100 ft × 15 ft? Which pool would you choose for your school?
        <Reveal>
          A holds 8000 ft³, about 2,26,400 litres. B holds 9000 ft³, about 2,54,700 litres. B is less deep and has more space for swimming. A needs less water and fewer tiles. For safety, we would choose B. But both are too deep for many children, so the pool also needs a shallow part.
        </Reveal>
      </Callout>
      <Callout kind="teacher">
        Bring empty boxes. Each group cuts one open along the edges, measures the six rectangles, and adds the areas. Then ask: “Which edges did you have to cut, and how many?” It is always seven.
      </Callout>

      <h2>Exercise Set 14.1</h2>
      <QuestionList qs={ex141} />
    </article>
  )
}
