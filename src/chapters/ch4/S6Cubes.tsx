import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { CubeModel, PowerPattern, ThreeCubesLab } from './Widgets'

export default function S6Cubes() {
  return (
    <article>
      <span className="pill">Section 4.7</span>
      <h1>Cubes and new identities</h1>
      <p className="lead">From area to volume: now we cut a cube.</p>
      <Objectives items={['expand (a + b)³ and (a − b)³', 'factorise x³ + y³ and x³ − y³', 'use the identity for x³ + y³ + z³ − 3xyz']} />

      <h2>The cube of a sum</h2>
      <Callout kind="first" title="From first principles: volume">
        A cube of edge a + b has the volume <M tex="(a + b)^3" />. Cut each of the three edges into a and b. You get 2 × 2 × 2 = 8 pieces.
      </Callout>
      <CubeModel />
      <p>The same with algebra:</p>
      <M block tex="(a + b)(a^2 + 2ab + b^2) = a^3 + 2a^2b + ab^2 + a^2b + 2ab^2 + b^3" />
      <Callout kind="key" title="Cube of a sum and of a difference">
        <M block tex="(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3" />
        <M block tex="(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3" />
        For the second one, put −b in place of b.
      </Callout>
      <p>Read it backwards to factorise: <M tex="p^3 + 6p^2q + 12pq^2 + 8q^3" />. The cubes are <M tex="p^3" /> and <M tex="(2q)^3" />. Test: <M tex="3p^2(2q) = 6p^2q" /> and <M tex="3p(2q)^2 = 12pq^2" />. So it is <M tex="(p + 2q)^3" />.</p>
      <p>And with minus signs: <M tex="8n^3 - 60n^2m + 150nm^2 - 125m^3 = (2n - 5m)^3" />.</p>
      <Callout kind="warn"><M tex="(a + b)^3" /> is not <M tex="a^3 + b^3" />. Test with 1 and 1: <M tex="2^3 = 8" />, but <M tex="1 + 1 = 2" />. The six cuboids are missing.</Callout>

      <h2>Sum and difference of two cubes</h2>
      <p>Multiply <M tex="(x - y)(x^2 + xy + y^2)" />. Almost everything cancels.</p>
      <PowerPattern />
      <Callout kind="key" title="Two cubes">
        <M block tex="x^3 - y^3 = (x - y)(x^2 + xy + y^2)" />
        <M block tex="x^3 + y^3 = (x + y)(x^2 - xy + y^2)" />
      </Callout>
      <Callout kind="think">
        How can you remember the signs?
        <Reveal>The first bracket has the same sign as the cubes. The term xy has the opposite sign. The last term is always positive. And there is no 2 before xy!</Reveal>
      </Callout>

      <h2>Three cubes</h2>
      <ThreeCubesLab />
      <Callout kind="key" title="Three cubes">
        <M block tex="x^3 + y^3 + z^3 - 3xyz" />
        <M block tex="= (x + y + z)(x^2 + y^2 + z^2 - xy - yz - zx)" />
        If <M tex="x + y + z = 0" />, then <M tex="x^3 + y^3 + z^3 = 3xyz" />.
      </Callout>
      <h3>An example</h3>
      <p>Three numbers have the sum 10, and their squares add up to 38. Their product is 30. Find the sum of their cubes.</p>
      <ol>
        <li><M tex="10^2 = 38 + 2(xy + yz + zx)" />. So <M tex="xy + yz + zx = 31" />.</li>
        <li><M tex="x^3 + y^3 + z^3 = 10 \times (38 - 31) + 3 \times 30 = 160" />.</li>
      </ol>
      <p>The numbers are 2, 3 and 5. Check: 8 + 27 + 125 = 160. The book uses the product 25 and gets 145. The calculation is the same, but no real numbers fit. You find the reason under “Gaps filled” in the solutions.</p>
      <Callout kind="life">A box for sweets is a cube with the edge 10 cm. A new one has the edge 11 cm. How much more fits in? <M tex="(10 + 1)^3 - 10^3 = 300 + 30 + 1 = 331" /> cm³. This is one third more!</Callout>
      <Callout kind="teacher">If you can, make the eight pieces from clay or soap. The students should first guess which pieces they will get, and how many of each kind.</Callout>
      <p>Exercises with cubes are in the next set and in the <b>End-of-chapter exercises</b>. For more, choose “Cubes” in <b>Unlimited practice</b>.</p>
    </article>
  )
}
