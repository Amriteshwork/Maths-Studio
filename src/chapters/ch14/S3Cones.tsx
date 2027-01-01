import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { RoundFig } from './figures'
import { ex143 } from './questions'
import { ConeMaker, HalfCup, SaltPour, SliceLab } from './Widgets'

export default function S3Cones() {
  return (
    <article>
      <span className="pill">Section 14.3</span>
      <h1>Cones</h1>
      <p className="lead">A cone starts as a circle and ends in a point. Its volume hides a surprising number: one third.</p>
      <Objectives items={['use l² = h² + r² to find the slant height', 'explain the curved surface area πrl', 'explain why the volume is one third of the cylinder', 'solve problems about tents, caps and cups']} />

      <div className="grid2">
        <RoundFig kind="cone" r={3} h={4} lt="l" />
        <div>
          <p>
            Turn a right triangle about one of its shorter sides. It sweeps out a <b>right circular cone</b>.
          </p>
          <ul>
            <li>
              The side that stays still is the <b>height</b> <M>h</M>.
            </li>
            <li>
              The other short side is the <b>radius</b> <M>r</M>.
            </li>
            <li>
              The hypotenuse is the <b>slant height</b> <M>l</M>.
            </li>
          </ul>
          <M block tex="l^2 = h^2 + r^2" />
        </div>
      </div>
      <Callout kind="warn">
        Use <M>l</M> for the curved surface, but <M>h</M> for the volume. The slant height is always the longest of the three.
      </Callout>

      <h2>The curved surface</h2>
      <p>Cut a paper cone along a straight line from the tip to the edge, and open it. You get a part of a circle: a sector with radius l.</p>
      <ConeMaker />
      <Callout kind="first" title="From first principles: why πrl?">
        The red arc was the edge of the base. So its length is <M tex="2\pi r" />. The full circle with radius <M>l</M> has the circumference <M tex="2\pi l" />. So our sector is the part <M tex="\frac{2\pi r}{2\pi l} = \frac{r}{l}" /> of the full circle:
        <M block tex="\text{CSA} = \frac{r}{l} \times \pi l^2 = \pi rl" />
      </Callout>
      <Callout kind="key" title="Surface area of a cone">
        Curved surface: <M tex="\pi rl" />. With the base: <M tex="\pi rl + \pi r^2 = \pi r(l + r)" />.
      </Callout>

      <h2>The volume</h2>
      <SaltPour />
      <Callout kind="key" title="Volume of a cone">
        <M tex="V = \frac{1}{3} \times \text{area of base} \times \text{height} = \frac{1}{3}\pi r^2h" />
      </Callout>
      <p>The book says that the reason for the one third needs calculus. But the idea is simple: cut the cone into flat slices, and make them thinner and thinner.</p>
      <SliceLab />

      <h2>A cup in the shape of a cone</h2>
      <HalfCup />
      <Callout kind="think">
        Is there more paper in a joker’s cap with r = 7 cm and h = 24 cm, or in one with r = 15 cm and h = 20 cm? Both have the same slant height of 25 cm.
        <Reveal>
          The second one. With equal <M>l</M>, the area <M tex="\pi rl" /> grows with <M>r</M>: <M tex="175\pi" /> and <M tex="375\pi" /> cm².
        </Reveal>
      </Callout>
      <Callout kind="teacher">
        Let each group draw a circle of radius 10 cm, cut out a sector with another angle, and roll it to a cone. Before they roll it, they predict the base radius: r = 10 × angle ÷ 360.
      </Callout>

      <h2>Exercise Set 14.3</h2>
      <p className="muted">You may use 22/7 or 3.14 for π, or type a multiple such as 70π.</p>
      <QuestionList qs={ex143} />
    </article>
  )
}
