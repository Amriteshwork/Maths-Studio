import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { DivisionLab, PredictDecimal, RepeatToFraction } from './Widgets'

export default function S6Decimals() {
  return (
    <article>
      <span className="pill">Section 3.6.1</span>
      <h1>Decimals that end or repeat</h1>
      <p className="lead">The decimal of a fraction either ends, or it runs in a loop. And we can know which one before we divide.</p>
      <Objectives items={['explain why each fraction has a decimal that ends or repeats', 'predict which one it is', 'turn every repeating decimal into a fraction']} />

      <h2>Watch the remainders</h2>
      <Callout kind="first" title="From first principles: why must it repeat?">
        <ol style={{ margin: 0 }}>
          <li>When we divide by 7, the remainder is always 0, 1, 2, 3, 4, 5 or 6.</li>
          <li>If it becomes 0, the decimal ends.</li>
          <li>If not, only 6 remainders are possible. So after at most 6 steps one of them must come back.</li>
          <li>The same remainder leads to the same next steps. So all digits repeat.</li>
        </ol>
      </Callout>
      <DivisionLab />
      <p>We draw a bar over the block that repeats: <M tex="\frac{5}{11} = 0.454545\dots = 0.\overline{45}" /> and <M tex="\frac{11}{12} = 0.91666\dots = 0.91\overline{6}" />.</p>
      <Callout kind="think">
        How long can the repeating block of <M tex="\frac{1}{23}" /> be?
        <Reveal>At most 22 digits, because there are only 22 remainders that are not 0. Here it has exactly 22.</Reveal>
      </Callout>

      <h2>Look into the future</h2>
      <p>A decimal that ends has a denominator 10, 100, 1000, … And 10 = 2 × 5. So for example <M tex="\frac{3}{20} = \frac{3}{2^2 \times 5} = \frac{3 \times 5}{2^2 \times 5^2} = \frac{15}{100} = 0.15" />.</p>
      <PredictDecimal />
      <Callout kind="key" title="Ends or repeats?">
        First write the fraction in lowest terms. The decimal <b>ends</b> exactly when the denominator has no prime factor other than 2 and 5. The number of places is the larger one of the exponents of 2 and 5.
      </Callout>
      <Callout kind="warn"><M tex="\frac{6}{15}" /> has a 3 in the denominator, but it ends: <M tex="\frac{6}{15} = \frac{2}{5} = 0.4" />. Always reduce first!</Callout>

      <h2>Back to the fraction</h2>
      <Callout kind="first" title="From first principles: make the endless part vanish">
        We cannot write down an endless number. But if two numbers have the same endless part, then it cancels when we subtract them. So we move the decimal point by one full block, and subtract.
      </Callout>
      <RepeatToFraction />
      <Table
        head={['Decimal', 'Steps']}
        rows={[
          ['ends', 'use 10, 100, 1000, … as the denominator, and reduce'],
          ['block starts at once', 'n digits in the block: use x and 10ⁿx, and subtract'],
          ['some digits before the block', 'm digits before it: use 10ᵐx and 10ᵐ⁺ⁿx, and subtract'],
        ]}
      />
      <Callout kind="think">
        What is <M tex="0.\overline{9}" /> as a fraction? Try the last button above.
        <Reveal>It is exactly 1. So 1 has two decimal forms: 1.000… and 0.999… In the same way 2.47 = 2.46999… All numbers with a decimal that ends have two forms, except 0.</Reveal>
      </Callout>
      <Callout kind="life">Prices end after two places. If three friends share ₹100, each pays ₹33.333… In real life somebody must pay one paisa more.</Callout>
      <Callout kind="teacher">Give each group a denominator from 2 to 13. They find the decimals of 1/n and put them on two posters: “ends” and “repeats”. Let the class find the rule from the posters, before you show it.</Callout>
      <p>The questions of Exercise Set 3.5 come at the end of the next lesson.</p>
    </article>
  )
}
