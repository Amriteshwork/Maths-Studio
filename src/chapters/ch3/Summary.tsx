import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout } from '../../components/ui'
import { Families } from './figures'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <Families />
      <Table
        head={['Family', 'What belongs to it', 'Its decimals']}
        rows={[
          ['Natural numbers ℕ', '1, 2, 3, …', 'whole'],
          ['Integers ℤ', '…, −2, −1, 0, 1, 2, …', 'whole'],
          ['Rational numbers ℚ', <span key="q">p/q with integers p, q and <M tex="q \neq 0" /></span>, 'end or repeat'],
          ['Irrational numbers', '√2, √10, π, …', 'never end and never repeat'],
          ['Real numbers ℝ', 'rational and irrational numbers', 'all decimals'],
        ]}
      />
      <div className="grid2">
        <Callout kind="key" title="Zero and signs">
          <ul style={{ margin: 0 }}>
            <li>a + 0 = a, a − 0 = a, a × 0 = 0</li>
            <li>We never divide by 0.</li>
            <li>a − (−b) = a + b</li>
            <li>× and ÷: equal signs give +, different signs give −.</li>
          </ul>
        </Callout>
        <Callout kind="key" title="Number line">
          <ul style={{ margin: 0 }}>
            <li>|x| is the distance of x from 0.</li>
            <li>|a − b| is the distance between a and b.</li>
            <li><M tex="\frac{a + b}{2}" /> lies between a and b.</li>
            <li>Between two different rational numbers there are infinitely many others.</li>
          </ul>
        </Callout>
      </div>
      <h2>Formulas</h2>
      <Table
        head={['What', 'How']}
        rows={[
          ['Equal fractions', <M key="a" tex="\frac{a}{b} = \frac{c}{d} \text{ exactly when } ad = bc" />],
          ['Sum and difference', <M key="b" tex="\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}" />],
          ['Product', <M key="c" tex="\frac{a}{b} \times \frac{c}{d} = \frac{ac}{bd}" />],
          ['Quotient', <M key="d" tex="\frac{a}{b} \div \frac{c}{d} = \frac{ad}{bc} \quad (c \neq 0)" />],
          ['Distributive law', <M key="e" tex="p(q + r) = pq + pr" />],
          ['Next root', <M key="f" tex="\left(\sqrt{n}\right)^2 + 1^2 = \left(\sqrt{n + 1}\right)^2" />],
        ]}
      />
      <Callout kind="key" title="Decimals">
        <ul style={{ margin: 0 }}>
          <li><b>Ends:</b> in lowest terms, the denominator has no prime factor other than 2 and 5.</li>
          <li><b>Repeats:</b> there is another prime factor. The block of p/q has at most q − 1 digits.</li>
          <li><b>To a fraction:</b> make two equations with the same endless part, and subtract.</li>
          <li><M tex="0.\overline{9} = 1" /></li>
          <li>142857 is cyclic: the multiples by 1 to 6 have the same digits in the same ring.</li>
        </ul>
      </Callout>
      <Callout kind="key" title="Irrational numbers">
        <ul style={{ margin: 0 }}>
          <li><M tex="\sqrt{n}" /> is irrational if n is not a perfect square.</li>
          <li>Proof by contradiction: suppose it is p/q in lowest terms, and find a common factor.</li>
          <li><M tex="\pi = 4\left(1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots\right)" /> (Mādhava)</li>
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
