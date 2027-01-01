import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { CyclicAbcd, TwoCirclesTriangle } from './figures'
import { HeronLab, RhombusLab } from './Widgets'

export default function S5Heron() {
  return (
    <article>
      <span className="pill">Section 6.8.1</span>
      <h1>Heron and Brahmagupta</h1>
      <p className="lead">How large is a triangle if you only know its three sides? No height, no angle. Heron of Alexandria knew a formula.</p>
      <Objectives items={['use Heron’s formula', 'explain why the sides of a 4-gon are not enough', 'use Brahmagupta’s formula for cyclic 4-gons', 'see Heron’s formula as a special case']} />

      <h2>Heron’s formula</h2>
      <Callout kind="first" title="From first principles: why can this work at all?">
        Three sides fix a triangle completely (SSS). So they also fix its area. There must be a way to calculate it!
      </Callout>
      <Callout kind="key" title="Heron’s formula">
        First find <b>s</b>, half of the perimeter. Then
        <M block tex="\text{area} = \sqrt{s(s - a)(s - b)(s - c)}, \quad s = \frac{a + b + c}{2}" />
      </Callout>
      <HeronLab />
      <p><b>Example:</b> sides 3, 4, 5. Then s = 6, and the area is <M tex="\sqrt{6 \times 3 \times 2 \times 1} = \sqrt{36} = 6" />. Check: there is a right angle between 3 and 4. So the area is ½ × 3 × 4 = 6.</p>
      <h3>Two more tests, with letters</h3>
      <ul>
        <li>Equilateral triangle with the side a: <M tex="s = \frac{3a}{2}" /> and the area is <M tex="\frac{\sqrt{3}}{4}a^2" />.</li>
        <li>Isosceles triangle with the sides a, a and 2b: s = a + b, and the area is <M tex="b\sqrt{a^2 - b^2}" />. This is ½ × base × height.</li>
      </ul>
      <Callout kind="warn">s is <b>half</b> of the perimeter. And check: (s − a) + (s − b) + (s − c) = s. This finds most mistakes.</Callout>
      <p>Tests are not a proof. The book keeps the proof for Class 10. But you already know everything that you need. The full proof is under “Gaps filled” in the solutions.</p>

      <h2>Two formulas with circles</h2>
      <div className="grid2">
        <TwoCirclesTriangle />
        <div>
          <p>The green <b>circumcircle</b> with the radius R goes through the three corners. The orange <b>incircle</b> with the radius r touches the three sides.</p>
          <M block tex="\text{area} = \frac{abc}{4R} \qquad \text{area} = \frac{r(a + b + c)}{2}" />
          <p>The second one is easy to see: the dashed lines cut the triangle into three triangles with the height r.</p>
        </div>
      </div>

      <h2>And 4-gons?</h2>
      <p>Build a 4-gon from four sticks. You can push it! The sides do not fix the shape, and so they do not fix the area.</p>
      <RhombusLab />
      <p>We need something more: an angle, a diagonal, or a special property. Brahmagupta found a wonderful one in 628 CE: the 4-gon is <b>cyclic</b>. All four corners lie on one circle.</p>
      <CyclicAbcd />
      <Callout kind="key" title="Brahmagupta’s formula">
        For a cyclic 4-gon with the sides a, b, c, d:
        <M block tex="\text{area} = \sqrt{(s-a)(s-b)(s-c)(s-d)}, \quad s = \frac{a + b + c + d}{2}" />
      </Callout>
      <p><b>Test with a rectangle:</b> the sides are a, b, a, b. So s = a + b, and the area is <M tex="\sqrt{b \times a \times b \times a} = ab" />. Correct!</p>

      <h2>Special case and generalisation</h2>
      <p>Let the side d become shorter and shorter, until two corners meet. The 4-gon becomes a triangle. Put d = 0 into Brahmagupta’s formula:</p>
      <M block tex="\sqrt{(s-a)(s-b)(s-c)(s-0)} = \sqrt{s(s-a)(s-b)(s-c)}" />
      <p>This is Heron’s formula! We say: Heron’s formula is a <b>special case</b> of Brahmagupta’s formula. And Brahmagupta’s formula is a <b>generalisation</b> of Heron’s formula.</p>
      <Callout kind="think">
        Find the special case: (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca, with c = 0.
        <Reveal>(a + b)² = a² + b² + 2ab. This is the identity that you know from Chapter 4.</Reveal>
      </Callout>
      <Callout kind="life">Surveyors cut a field into triangles, and measure only the sides with a tape. No right angles are needed. Heron’s formula gives the area of each triangle.</Callout>
      <Callout kind="teacher">First let the class guess: which triangle is larger, the one with the sides 5, 5, 6 or the one with 5, 5, 8? Heron gives 12 both times. Then look for the reason: two right-angled triangles 3, 4, 5.</Callout>
      <p>The questions for this lesson are in Exercise Set 6.2, after lesson 6.9.</p>
    </article>
  )
}
