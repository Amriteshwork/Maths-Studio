import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ex33 } from './questions'
import { FractionLab, SameAmount } from './Widgets'

export default function S3Rationals() {
  return (
    <article>
      <span className="pill">Section 3.4</span>
      <h1>Fractions and rational numbers</h1>
      <p className="lead">Counting is not enough. To share and to measure, we need numbers between the integers.</p>
      <Objectives items={['say what a rational number is', 'decide whether two fractions are equal', 'add, subtract, multiply and divide rational numbers', 'use the distributive law']} />

      <h2>What is a rational number?</h2>
      <Callout kind="first" title="From first principles: sharing">
        Three children share 2 rotis. Cut each roti into 3 equal parts. Each child gets 2 of these parts. We write <M tex="\frac{2}{3}" />. The denominator 3 tells us the size of the parts. The numerator 2 tells us how many of them we have.
      </Callout>
      <Callout kind="key" title="Rational number">
        A number that can be written as <M tex="\frac{p}{q}" />, where p and q are integers and <M tex="q \neq 0" />. All of them together are called <M tex="\mathbb{Q}" />, from the word quotient.
      </Callout>
      <ul>
        <li>Integers are rational too: <M tex="5 = \frac{5}{1}" /> and <M tex="-10 = \frac{-10}{1}" />.</li>
        <li>The minus sign can stand in three places: <M tex="-\frac{1}{5} = \frac{-1}{5} = \frac{1}{-5}" />.</li>
      </ul>

      <h2>One number, many names</h2>
      <SameAmount />
      <Callout kind="key" title="Equal fractions">
        <M tex="\frac{a}{b} = \frac{c}{d}" /> exactly when <M tex="ad = bc" />. Usually we choose the name in <b>lowest terms</b>: p and q have no common factor other than 1.
      </Callout>

      <h2>Calculating</h2>
      <FractionLab />
      <Callout kind="key" title="The rules">
        <M block tex="\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd} \qquad \frac{a}{b} \times \frac{c}{d} = \frac{ac}{bd} \qquad \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}" />
        The denominators are never 0. For ÷, c must not be 0 either.
      </Callout>
      <Callout kind="think">
        Why do we multiply by the reciprocal when we divide? Think of <M tex="2 \div \frac{1}{4}" />.
        <Reveal>How many quarters are there in 2 rotis? There are 4 in each roti, so 8 in all. Dividing by 1/4 is the same as multiplying by 4. In general, a fraction times its reciprocal is 1.</Reveal>
      </Callout>
      <Callout kind="warn"><M tex="\frac{1}{2} + \frac{1}{3}" /> is not <M tex="\frac{2}{5}" />. This would be less than one half! Halves and thirds are pieces of different sizes. First cut both into sixths: <M tex="\frac{3}{6} + \frac{2}{6} = \frac{5}{6}" />.</Callout>

      <h2>The laws</h2>
      <ul>
        <li><b>Commutative:</b> p + q = q + p and pq = qp</li>
        <li><b>Associative:</b> (p + q) + r = p + (q + r) and (pq)r = p(qr)</li>
        <li><b>Distributive:</b> p(q + r) = pq + pr</li>
      </ul>
      <p>The sum, the difference and the product of two rational numbers are always rational. The quotient is rational too, if we do not divide by 0. So the rational numbers are closed. You find the proofs under “Gaps filled” in the solutions.</p>
      <Callout kind="life">A recipe for 4 people needs <M tex="\frac{3}{4}" /> cup of rice. For 6 people you need <M tex="\frac{3}{4} \times \frac{6}{4} = \frac{9}{8}" /> cups, a little more than one cup.</Callout>
      <Callout kind="teacher">Question 8 of the next set is a surprise: it is true for every x. Let the students first test numbers of their own choice, and collect the results on the board.</Callout>

      <h2>Exercise Set 3.3</h2>
      <QuestionList qs={ex33} />
    </article>
  )
}
