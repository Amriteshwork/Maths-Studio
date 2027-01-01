import { ProofStepper } from '../../components/ProofStepper'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { DiagonalSquare } from './figures'
import { MadhavaSeries, SpiralBuilder, SqueezeRoot } from './Widgets'

const r = String.raw
const STEPS = [
  { name: 'Assume', text: r`Suppose $\sqrt{2}$ **is** rational. Then $\sqrt{2} = \frac{p}{q}$ in lowest terms: $p$ and $q$ have no common factor other than 1.` },
  { name: 'Square', text: r`Square both sides and multiply by $q^2$: $2q^2 = p^2$.` },
  { name: 'p is even', text: r`So $p^2$ is even. The square of an odd number is odd. So $p$ must be even. Write $p = 2k$.` },
  { name: 'Substitute', text: r`$2q^2 = (2k)^2 = 4k^2$. Divide by 2: $q^2 = 2k^2$.` },
  { name: 'q is even', text: r`So $q^2$ is even, and then $q$ is even too.` },
  { name: 'Contradiction', text: r`Both $p$ and $q$ are even. So they have the common factor 2. But we said that they have no common factor! Our assumption was wrong: $\sqrt{2}$ is **irrational**.` },
]
const LINES = [r`\sqrt{2} = \frac{p}{q}`, r`2q^2 = p^2`, r`p = 2k`, r`q^2 = 2k^2`, r`q = 2m`, r`\frac{p}{q} = \frac{2k}{2m} \quad \text{✗}`]

export default function S5Irrational() {
  return (
    <article>
      <span className="pill">Section 3.5</span>
      <h1>Irrational numbers</h1>
      <p className="lead">The rational numbers are everywhere on the line. Still, there are points that they never hit.</p>
      <Objectives items={['show that √2 is a length, but not a fraction', 'write a proof by contradiction', 'construct √2, √3, √5, … with ruler and compass', 'tell how Mādhava described π exactly']} />

      <h2>A length that is not a fraction</h2>
      <div className="grid2">
        <DiagonalSquare />
        <Callout kind="first" title="From first principles: a square with the area 2">
          Look at the yellow triangle. Its two short sides are 1 unit long. The blue square stands on the long side. It is made of 4 such triangles, and each has the area one half. So the area of the blue square is 2, and its side is the number with the square 2. We call it <M tex="\sqrt{2}" />.
        </Callout>
      </div>
      <p>This length is real: you can draw it. The Baudhāyana–Pythagoras theorem says the same: <M tex="d^2 = 1^2 + 1^2 = 2" />. But which number is it?</p>
      <SqueezeRoot />

      <h2>The proof</h2>
      <p>To show that something is impossible, we suppose that it is possible. Then we follow the steps until something goes wrong. This is a <b>proof by contradiction</b>.</p>
      <ProofStepper title="√2 is irrational" steps={STEPS} fig={(k) => <M block tex={LINES[k]} />} />
      <Callout kind="think">
        Does the same proof work for <M tex="\sqrt{3}" />? And what goes wrong for <M tex="\sqrt{4}" />?
        <Reveal>For √3 replace “even” by “divisible by 3”. It works. For √4 we get p² = 4q². So p is even, but we learn nothing about q. There is no contradiction, and this is good: √4 = 2 is rational. In general, √n is irrational if n is not a perfect square. The full proofs are in the solutions, under “Think and Reflect”.</Reveal>
      </Callout>
      <Callout kind="key" title="Irrational number">A number on the number line that cannot be written as <M tex="\frac{p}{q}" /> with integers p and q.</Callout>

      <h2>Draw the roots</h2>
      <ol>
        <li>Draw OA = 1 on the number line, and a perpendicular to it at A.</li>
        <li>Mark B on it with AB = 1. Then <M tex="OB = \sqrt{2}" />.</li>
        <li>Put the compass at O, open it to B, and draw an arc down to the line. It meets the line at <M tex="\sqrt{2}" />.</li>
        <li>For the next root, use OB as a side and add a new side of length 1.</li>
      </ol>
      <SpiralBuilder />
      <Callout kind="warn">Not every root is irrational: <M tex="\sqrt{4} = 2" />, <M tex="\sqrt{81} = 9" />. And <M tex="\sqrt{2}" /> is not 1.414. This is only a good rational number near it.</Callout>

      <h2>The story of π</h2>
      <p>π is the circumference of a circle divided by its diameter. Āryabhaṭa (499 CE) used <M tex="\frac{3927}{1250} = 3.1416" /> and said that this is only close. In 1761 Lambert proved that π is irrational. So no fraction can be exact.</p>
      <p>In the 14th century, Mādhava of Sangamagrama found an exact formula. It is a sum that never ends:</p>
      <M block tex={r`\pi = 4 \times \left(1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots\right)`} />
      <MadhavaSeries />
      <Callout kind="life">A sheet of A4 paper hides √2: its long side is √2 times its short side. So if you fold it in half, you get the same shape again.</Callout>
      <Callout kind="teacher">Let the class fold a square of side 10 cm along its diagonal and measure: about 14.1 cm. Then ask for a fraction that gives exactly 2 when you square it. Collect the attempts (7/5, 17/12, 99/70) before you start the proof.</Callout>
    </article>
  )
}
