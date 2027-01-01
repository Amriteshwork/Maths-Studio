import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ex82 } from './questions'
import { PairProof, StairLab, SumLab } from './Widgets'

export default function S5Sums() {
  return (
    <article>
      <span className="pill">Section 8.5</span>
      <h1>Adding without adding</h1>
      <p className="lead">1 + 2 + 3 + … + 100 = ? With one clever idea you need only one multiplication.</p>
      <Objectives items={['find 1 + 2 + … + n with a formula', 'explain why the formula is true', 'find the sum of every AP']} />

      <h2>The trick</h2>
      <Callout kind="first" title="From first principles: make all parts equal">
        Adding different numbers is slow. Adding <b>equal</b> numbers is fast: it is a multiplication. So we look for a way to make all parts equal.
      </Callout>
      <PairProof />
      <StairLab />
      <Callout kind="key" title="Sum of the first n natural numbers">
        <M block tex="S_n = 1 + 2 + 3 + \dots + n = \frac{n(n + 1)}{2}" />
      </Callout>
      <p>So 1 + 2 + … + 100 = 100 × 101 ÷ 2 = <b>5050</b>. This is also the 100th triangular number.</p>

      <h2>A part of the row</h2>
      <p>What is 25 + 26 + … + 58? Take the sum up to 58. Then take away the part that is too much: 1 + … + 24.</p>
      <M block tex="S_{58} - S_{24} = \frac{58 \times 59}{2} - \frac{24 \times 25}{2} = 1711 - 300 = 1411" />
      <Callout kind="warn">Take away S₂₄, and not S₂₅. The number 25 belongs to our sum!</Callout>

      <h2>Every AP (this is missing in the book)</h2>
      <p>Exercise Set 8.2 asks for 12 + 15 + … + 99. The book has no formula for it. But the same trick works: write the sum forwards and backwards. Each pair gives first + last.</p>
      <SumLab />
      <Callout kind="key" title="Sum of an AP">
        With n terms, the first term a and the last term l:
        <M block tex="S_n = \frac{n(a + l)}{2} = \frac{n}{2}\left(2a + (n - 1)d\right)" />
        In words: number of terms × mean of the first and the last term.
      </Callout>
      <p>The great mathematician <b>Āryabhaṭa</b> gave this rule in the year 499, in verse 19 of the second chapter of the Āryabhaṭīya.</p>
      <Callout kind="think">
        Why is n(n + 1) ÷ 2 never a fraction?
        <Reveal>n and n + 1 are neighbours. One of them is always even. So the product is even, and you can halve it.</Reveal>
      </Callout>
      <Callout kind="life">25 guests meet, and each shakes hands with each other guest. The first shakes 24 hands, the next 23 new ones, and so on: 24 + 23 + … + 1 = 300 handshakes.</Callout>
      <Callout kind="teacher">Cut two equal staircases out of squared paper. Each student puts them together to a rectangle. Then the formula is not a mystery: it is the area, halved.</Callout>

      <h2>Exercise Set 8.2</h2>
      <QuestionList qs={ex82} />
    </article>
  )
}
