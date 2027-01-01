import { Callout } from '../../components/ui'
import { Algo } from './Algo'
import { DivisionTable } from './figures'
import { ARYABHATA } from './texts'

export default function Summary() {
  return (
    <article>
      <span className="pill">Summary</span>
      <h1>Chapter summary</h1>
      <div className="grid2">
        {[
          ['Algorithm', 'A clear, step-by-step procedure that solves a problem.'],
          ['Basic steps', 'Small actions that we already know how to do, such as adding two digits.'],
          ['Repetition', 'The same step is done many times: “for each j in 1, 2, …, n”.'],
          ['Condition', 'A step is done only in some cases: “if j divides n, add j to the list”.'],
          ['Correctness', 'We must justify that the answer is always right. Examples are not enough.'],
          ['Efficiency', 'We ask how the number of steps grows when the input grows.'],
        ].map(([t, d]) => (
          <div key={t} className="card" style={{ margin: 0 }}>
            <b>{t}</b>
            <div>{d}</div>
          </div>
        ))}
      </div>
      <h2>Ways to find gcd(m, n)</h2>
      <table className="data">
        <thead>
          <tr>
            <th>Method</th>
            <th>Work</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Two lists of divisors', 'm + n checks'],
            ['One scan without lists', 'min(m, n) checks'],
            ['Euclid: gcd(m, n) = gcd(n, m − n)', 'can still grow with the value of m'],
            ['Āryabhaṭa: gcd(m, n) = gcd(n, m mod n)', 'grows only with the number of digits'],
          ].map(([a, b]) => (
            <tr key={a}>
              <td style={{ textAlign: 'left', whiteSpace: 'normal' }}>{a}</td>
              <td style={{ whiteSpace: 'normal' }}>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>The best one, with an example</h2>
      <div className="grid2">
        <Algo algo={ARYABHATA} />
        <DivisionTable m={60} n={16} />
      </div>
      <Callout kind="key" title="Test your own algorithm">
        Is every case covered? Does it always stop? Does it work for the smallest input? Is there a shorter way to the same answer?
      </Callout>
      <p className="no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ Print this summary
        </button>
      </p>
    </article>
  )
}
